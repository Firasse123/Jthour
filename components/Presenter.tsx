"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { meta, sections, slides } from "@/content/slides";
import { cleanCode, makeCode, syncConfigured, useSync, type Msg } from "@/lib/sync";

type Mode = "home" | "remote" | "rehearse";
const pad = (n: number) => String(n).padStart(2, "0");
const firstSentence = (s: string) => (s.match(/^.*?[.!?](\s|$)/)?.[0] ?? s).trim();

export default function Presenter() {
  const [mode, setMode] = useState<Mode>("home");
  const [code, setCode] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(location.search);
    if (p.has("repeter") || p.has("rehearse")) setMode("rehearse");
    const j = p.get("join");
    if (j && cleanCode(j).length === 6) { setCode(cleanCode(j)); setMode("remote"); }
  }, []);

  const launch = () => { const c = makeCode(); location.href = `/?session=${c}&qr=1`; };
  const join = () => {
    const c = cleanCode(input);
    if (c.length !== 6) { setErr("Enter the 6-character code shown on the computer."); return; }
    history.replaceState(null, "", `/presenter?join=${c}`);
    setCode(c); setMode("remote");
  };

  if (mode !== "home") return <Remote code={mode === "remote" ? code : null} rehearse={mode === "rehearse"} onLeave={() => { history.replaceState(null, "", "/presenter"); setMode("home"); setCode(null); }} />;

  return (
    <main style={{ minHeight: "100dvh", overflowY: "auto", background: "var(--color-soil)", color: "var(--color-cream)", padding: "max(5vw,20px)", position: "fixed", inset: 0 }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <a href="/" style={{ color: "var(--color-dust)", font: "600 15px var(--font-sans)", textDecoration: "none" }}>← Back to the slides</a>
        <h1 className="h-display" style={{ fontSize: "clamp(44px,8vw,84px)", marginTop: 20 }}>Presenter space</h1>
        <p style={{ font: "500 18px/1.5 var(--font-sans)", color: "#E8DCC4", maxWidth: 640 }}>
          Run the slides on the computer and control them from your phone: next and previous, the slide list, your notes (“say now” and “next”) and a timer. No account needed.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 20, marginTop: 34 }}>
          <Card n="1" title="On the computer">
            <p style={pStyle}>Opens the slides with a QR code and a 6-character code.</p>
            <button className="btn btn-terra" style={{ width: "100%" }} onClick={launch}>Launch the projection</button>
            <a href="/presenter?repeter" className="btn btn-ghost" style={{ display: "block", textAlign: "center", marginTop: 12, color: "var(--color-cream)", textDecoration: "none" }}>Rehearse with notes here</a>
          </Card>
          <Card n="2" title="On the phone">
            <p style={pStyle}>Scan the QR code, or type the code shown on the computer.</p>
            <label htmlFor="code" style={{ font: "600 14px var(--font-sans)", color: "var(--color-dust)" }}>Session code</label>
            <input id="code" value={input} onChange={(e) => { setInput(cleanCode(e.target.value)); setErr(""); }} onKeyDown={(e) => e.key === "Enter" && join()} placeholder="ABC234" autoCapitalize="characters" autoComplete="off" inputMode="text"
              style={{ width: "100%", height: 60, borderRadius: 16, border: "2px solid #5A4A3C", background: "#1A1410", color: "var(--color-cream)", font: "800 28px var(--font-sans)", letterSpacing: ".3em", textAlign: "center", marginTop: 6 }} />
            {err && <p role="alert" style={{ color: "#F0997B", font: "500 14px var(--font-sans)", margin: "8px 0 0" }}>{err}</p>}
            <button className="btn" style={{ width: "100%", marginTop: 12, background: "var(--color-saffron)", color: "var(--color-ink)" }} onClick={join}>Connect</button>
          </Card>
        </div>
        <p style={{ font: "500 14px/1.5 var(--font-sans)", color: "var(--color-dust)", marginTop: 26 }}>
          Both devices need internet. If a network blocks the connection, use the same Wi‑Fi or a phone hotspot.
          {!syncConfigured() && ""}
        </p>
      </div>
    </main>
  );
}

const pStyle = { font: "500 16px/1.5 var(--font-sans)", color: "#E8DCC4", marginTop: 0 } as const;
function Card({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section style={{ background: "var(--color-soil2)", borderRadius: 28, padding: 28, border: "1px solid #4A3B2F" }}>
      <div style={{ font: "700 14px var(--font-sans)", color: "var(--color-saffron)" }}>STEP {n}</div>
      <h2 className="h-display" style={{ fontSize: 34, margin: "6px 0 12px" }}>{title}</h2>
      {children}
    </section>
  );
}

function Remote({ code, rehearse, onLeave }: { code: string | null; rehearse: boolean; onLeave: () => void }) {
  const [i, setI] = useState(0);
  const [step, setStep] = useState(0);
  const [got, setGot] = useState(false);
  const [list, setList] = useState(false);
  const [t0, setT0] = useState<number | null>(null);
  const [acc, setAcc] = useState(0);
  const [now, setNow] = useState(Date.now());

  const onMsg = useCallback((m: Msg) => { if (m.t === "state") { setI(m.i); setStep(m.step ?? 0); setGot(true); } }, []);
  const { send, status } = useSync(code, onMsg);
  const sendRef = useRef(send); sendRef.current = send;

  useEffect(() => {
    if (!code || got) return;
    sendRef.current({ t: "hello" });
    // ntfy.sh allows ~250 messages a day: say hello a few times only, not in a fast loop
    let n = 0;
    const h = setInterval(() => { if (++n <= 6) sendRef.current({ t: "hello" }); }, 10000);
    return () => clearInterval(h);
  }, [code, got, status]);

  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t); }, []);
  useEffect(() => { if (got && t0 === null && acc === 0) setT0(Date.now()); }, [got]); // eslint-disable-line react-hooks/exhaustive-deps

  const elapsed = Math.floor((acc + (t0 ? now - t0 : 0)) / 1000);
  const running = t0 !== null;
  const toggleTimer = () => { if (running) { setAcc(acc + (Date.now() - (t0 ?? Date.now()))); setT0(null); } else setT0(Date.now()); };
  const resetTimer = () => { setAcc(0); setT0(running ? Date.now() : null); };

  const go = (n: number) => {
    const k = Math.max(0, Math.min(slides.length - 1, n));
    setI(k); setStep(0);
    if (code) send({ t: "goto", i: k });
  };
  // same logic as the projector: Next plays the slide's animations first
  const next = () => {
    if (code && got) { send({ t: "next" }); }
    if (step < (slides[i].steps ?? 0)) setStep(step + 1); else if (i < slides.length - 1) { setI(i + 1); setStep(0); }
    if (code && !got) send({ t: "next" });
  };
  const prev = () => {
    if (code) send({ t: "prev" });
    if (step > 0) setStep(step - 1); else if (i > 0) { setI(i - 1); setStep(0); }
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.target as HTMLElement).closest("input")) return; if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  });

  const s = slides[i], nx = slides[i + 1];
  const builds = s.steps ?? 0;
  const moreBuilds = step < builds;
  const sec = sections.find((x) => x.n === s.section);
  const statusText = rehearse ? "Rehearsal mode · notes only" : got ? "Connected to the projection" : status === "live" ? "Online · waiting for the projection…" : status === "limited" ? "Free relay's daily limit reached: try tomorrow or use mobile data" : status === "error" ? "Connection problem: try another Wi‑Fi or a hotspot" : "Connecting…";
  const dot = rehearse ? "#A99A82" : status === "live" && got ? "#9DB05A" : status === "error" ? "#C75B30" : "#F0B13A";

  return (
    <main style={{ position: "fixed", inset: 0, background: "var(--color-soil)", color: "var(--color-cream)", display: "flex", flexDirection: "column", maxWidth: 720, margin: "0 auto", padding: "max(env(safe-area-inset-top),14px) 16px max(env(safe-area-inset-bottom),14px)" }}>
      <header style={{ display: "flex", alignItems: "center", gap: 10, font: "600 14px var(--font-sans)", color: "#E8DCC4" }}>
        <i style={{ width: 10, height: 10, borderRadius: 99, background: dot, flex: "none" }} />
        <span style={{ flex: 1, minWidth: 0 }}>{statusText}{code ? ` · ${code}` : ""}</span>
        <button onClick={onLeave} style={{ background: "none", border: 0, color: "var(--color-dust)", font: "600 14px var(--font-sans)", cursor: "pointer", minHeight: 44 }}>Leave</button>
      </header>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 6 }}>
        <button onClick={toggleTimer} aria-label={running ? "Pause timer" : "Start timer"} style={{ flex: 1, background: "var(--color-soil2)", border: "1px solid #4A3B2F", borderRadius: 18, padding: "10px 16px", color: elapsed > 15 * 60 ? "#F0997B" : "var(--color-cream)", font: "800 34px var(--font-sans)", fontVariantNumeric: "tabular-nums", textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {pad(Math.floor(elapsed / 60))}:{pad(elapsed % 60)}
          <span style={{ font: "600 13px var(--font-sans)", color: "var(--color-dust)" }}>{running ? "❚❚ pause" : "▶ start"} · 15:00 goal</span>
        </button>
        <button onClick={resetTimer} className="btn btn-ghost" style={{ color: "var(--color-cream)", padding: "10px 14px", fontSize: 15 }}>Reset</button>
      </div>

      <div style={{ marginTop: 12, font: "600 14px var(--font-sans)", color: "var(--color-saffron)" }}>
        {pad(i + 1)} / {pad(slides.length)} · {sec ? sec.title : s.section === 0 ? "Opening" : "Closing"} · <span style={{ color: ({ Firas: "#F0997B", Aziz: "#F6C46A", Youssef: "#C0DD97" } as Record<string, string>)[s.speaker] }}>{s.speaker}</span>
      </div>
      <div className="h-display" style={{ fontSize: 30, marginTop: 4 }}>{s.title}</div>
      {builds > 0 && (
        <div style={{ display: "flex", gap: 6, alignItems: "center", marginTop: 8, font: "600 13px var(--font-sans)", color: "var(--color-dust)" }}>
          {Array.from({ length: builds }).map((_, k) => <i key={k} style={{ width: 22, height: 6, borderRadius: 99, background: k < step ? "#F0B13A" : "#4A3B2F" }} />)}
          <span style={{ marginLeft: 6 }}>{moreBuilds ? `${builds - step} animation${builds - step > 1 ? "s" : ""} left on this slide` : "All animations played"}</span>
        </div>
      )}

      <section style={{ flex: 1, minHeight: 0, overflowY: "auto", marginTop: 12, display: "grid", gap: 12, alignContent: "start" }}>
        <div style={{ background: "var(--color-cream)", color: "var(--color-ink)", borderRadius: 22, padding: 18 }}>
          <div style={{ font: "800 12px var(--font-sans)", letterSpacing: ".12em", color: "var(--color-terra)" }}>SAY NOW</div>
          <AnimatePresence mode="wait">
            <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ font: "500 20px/1.5 var(--font-sans)", margin: "8px 0 0" }}>{s.notes}</motion.p>
          </AnimatePresence>
        </div>
        <div style={{ background: "var(--color-soil2)", border: "1px solid #4A3B2F", borderRadius: 22, padding: 16 }}>
          <div style={{ font: "800 12px var(--font-sans)", letterSpacing: ".12em", color: "var(--color-dust)" }}>NEXT</div>
          <p style={{ font: "500 16px/1.45 var(--font-sans)", margin: "6px 0 0", color: "#E8DCC4" }}>{moreBuilds ? <><b>Next press:</b> plays the next animation on this slide.</> : nx ? <><b>{nx.title}</b>{nx.speaker !== s.speaker ? ` · handover to ${nx.speaker}` : ""} · {firstSentence(nx.notes)}</> : "End of the presentation."}</p>
        </div>
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1.4fr", gap: 10, marginTop: 12 }}>
        <button className="btn" onClick={prev} disabled={i === 0 && step === 0} style={{ background: "var(--color-soil2)", color: "var(--color-cream)", border: "1px solid #5A4A3C", height: 72, fontSize: 18, opacity: i === 0 && step === 0 ? 0.4 : 1 }}>← Prev</button>
        <button className="btn" onClick={() => setList(true)} style={{ background: "var(--color-soil2)", color: "var(--color-cream)", border: "1px solid #5A4A3C", height: 72, fontSize: 16 }} aria-label="Slide list">Slides</button>
        <button className="btn btn-terra" onClick={next} disabled={i === slides.length - 1 && !moreBuilds} style={{ height: 72, fontSize: 22, opacity: i === slides.length - 1 && !moreBuilds ? 0.4 : 1 }}>{moreBuilds ? "Play ▶" : "Next →"}</button>
      </div>

      <AnimatePresence>
        {list && (
          <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 26, stiffness: 260 }}
            style={{ position: "fixed", inset: 0, top: "12dvh", background: "var(--color-cream)", color: "var(--color-ink)", borderRadius: "28px 28px 0 0", zIndex: 10, display: "flex", flexDirection: "column", maxWidth: 720, margin: "0 auto" }} role="dialog" aria-label="Go to slide">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid #E2D0AE" }}>
              <b style={{ font: "800 18px var(--font-sans)" }}>Go to slide</b>
              <button onClick={() => setList(false)} className="btn btn-ghost" style={{ padding: "8px 16px", fontSize: 15 }}>Close</button>
            </div>
            <ol style={{ listStyle: "none", margin: 0, padding: 10, overflowY: "auto" }}>
              {slides.map((sl, k) => (
                <li key={sl.id}>
                  <button onClick={() => { go(k); setList(false); }} style={{ width: "100%", textAlign: "left", border: 0, borderRadius: 14, padding: "12px 14px", minHeight: 48, cursor: "pointer", display: "flex", gap: 12, alignItems: "center", background: k === i ? "var(--color-terra)" : "transparent", color: k === i ? "#fff" : "var(--color-ink)", font: "600 16px var(--font-sans)" }}>
                    <span style={{ fontVariantNumeric: "tabular-nums", opacity: 0.7, width: 28 }}>{pad(k + 1)}</span>
                    <span style={{ flex: 1 }}>{sl.title}</span>
                    <span style={{ font: "500 13px var(--font-sans)", opacity: 0.7 }}>{sl.speaker}</span>
                  </button>
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
      <span hidden>{meta.name}</span>
    </main>
  );
}
