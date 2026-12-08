"use client";
import { useEffect, useRef, useState } from "react";
import { createClient, type RealtimeChannel, type SupabaseClient } from "@supabase/supabase-js";

/** Messages exchanged between the projector (deck) and the phone (remote). */
export type Msg =
  | { t: "state"; i: number; step: number; total: number }
  | { t: "goto"; i: number }
  | { t: "next" }
  | { t: "prev" }
  | { t: "hello" };

export type SyncStatus = "off" | "connecting" | "live" | "local" | "error" | "limited";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function makeCode(): string {
  let s = "";
  const a = new Uint32Array(6);
  crypto.getRandomValues(a);
  for (const n of a) s += ALPHABET[n % ALPHABET.length];
  return s;
}
export const cleanCode = (c: string) => c.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);

let client: SupabaseClient | null = null;
function supa(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key, { realtime: { params: { eventsPerSecond: 20 } } });
  return client;
}
export const syncConfigured = () => true; // Supabase if keys are set, otherwise the keyless ntfy.sh relay

const ME = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Math.random());
const NTFY = "https://ntfy.sh";

/**
 * Realtime sync over Supabase Realtime "broadcast" (no database table needed),
 * plus a BroadcastChannel so tabs on the same computer always stay in sync.
 */
export function useSync(code: string | null, onMsg: (m: Msg) => void) {
  const [status, setStatus] = useState<SyncStatus>("off");
  const handler = useRef(onMsg);
  handler.current = onMsg;
  const chan = useRef<RealtimeChannel | null>(null);
  const bc = useRef<BroadcastChannel | null>(null);
  const topic = useRef<string | null>(null);

  useEffect(() => {
    if (!code) { setStatus("off"); return; }
    const name = `jthour-${code}`;
    try {
      bc.current = new BroadcastChannel(name);
      bc.current.onmessage = (e) => handler.current(e.data as Msg);
    } catch { /* not supported */ }

    const s = supa();
    let es: EventSource | null = null;
    if (!s) {
      // Keyless fallback: ntfy.sh public pub/sub (Server-Sent Events). The random session code keeps the topic private enough for slides.
      setStatus("connecting");
      try {
        es = new EventSource(`${NTFY}/${name}/sse`);
        es.onopen = () => setStatus("live");
        es.onerror = () => setStatus(es && es.readyState === EventSource.CLOSED ? "error" : "connecting");
        es.onmessage = (e) => {
          try {
            const ev = JSON.parse(e.data);
            if (ev.event !== "message" || !ev.message) return;
            const env = JSON.parse(ev.message) as { from: string; m: Msg };
            if (env.from !== ME) handler.current(env.m);
          } catch { /* ignore */ }
        };
        topic.current = name;
      } catch { setStatus("local"); }
    }
    else {
      setStatus("connecting");
      const ch = s.channel(name, { config: { broadcast: { self: false } } });
      ch.on("broadcast", { event: "msg" }, ({ payload }) => handler.current(payload as Msg));
      ch.subscribe((st) => {
        if (st === "SUBSCRIBED") setStatus("live");
        else if (st === "CHANNEL_ERROR" || st === "TIMED_OUT") setStatus("error");
        else if (st === "CLOSED") setStatus("connecting");
      });
      chan.current = ch;
    }
    return () => {
      es?.close(); topic.current = null;
      bc.current?.close(); bc.current = null;
      if (chan.current && s) { s.removeChannel(chan.current); chan.current = null; }
    };
  }, [code]);

  const send = (m: Msg) => {
    try { bc.current?.postMessage(m); } catch { /* ignore */ }
    chan.current?.send({ type: "broadcast", event: "msg", payload: m });
    if (topic.current) fetch(`${NTFY}/${topic.current}`, { method: "POST", body: JSON.stringify({ from: ME, m }) })
      .then((r) => { if (r.status === 429) setStatus("limited"); })
      .catch(() => setStatus("error"));
  };
  return { send, status };
}
