"use client";
import { useEffect, useRef, useState } from "react";
import { createClient, type RealtimeChannel, type SupabaseClient } from "@supabase/supabase-js";

/** Messages exchanged between the projector (deck) and the phone (remote). */
export type Msg =
  | { t: "state"; i: number; total: number }
  | { t: "goto"; i: number }
  | { t: "hello" };

export type SyncStatus = "off" | "connecting" | "live" | "local" | "error";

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
export const syncConfigured = () => Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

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

  useEffect(() => {
    if (!code) { setStatus("off"); return; }
    const name = `jthour-${code}`;
    try {
      bc.current = new BroadcastChannel(name);
      bc.current.onmessage = (e) => handler.current(e.data as Msg);
    } catch { /* not supported */ }

    const s = supa();
    if (!s) { setStatus("local"); }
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
      bc.current?.close(); bc.current = null;
      if (chan.current && s) { s.removeChannel(chan.current); chan.current = null; }
    };
  }, [code]);

  const send = (m: Msg) => {
    try { bc.current?.postMessage(m); } catch { /* ignore */ }
    chan.current?.send({ type: "broadcast", event: "msg", payload: m });
  };
  return { send, status };
}
