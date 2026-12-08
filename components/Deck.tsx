"use client";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { sections, slides } from "@/content/slides";
import { registry } from "./registry";
import { cleanCode, useSync, type Msg } from "@/lib/sync";

const W = 1600, H = 900;
const pad = (n: number) => String(n).padStart(2, "0");
const ROOT = "M20 0 V900";

export default function Deck() {
  const [i, setI] = useState(0);
  const [step, setStep] = useState(0);
  const pos = useRef({ i: 0, step: 0 });
  pos.current = { i, step };
  // Next plays the slide's next animation; after the last one it moves to the next slide.
  const next = useCallback(() => {
    const { i, step } = pos.current;
    if (step < (slides[i].steps ?? 0)) setStep(step + 1);
    else if (i < slides.length - 1) { setI(i + 1); setStep(0); }
  }, []);
  const prev = useCallback(() => {
    const { i, step } = pos.current;
    if (step > 0) setStep(step - 1);
    else if (i > 0) { setI(i - 1); setStep(0); }
  }, []);
  const [scale, setScale] = useState(1);
  const [overview, setOverview] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [showQr, setShowQr] = useState(false);
  const [hud, setHud] = useState(true);
  const [portrait, setPortrait] = useState(false);
  const hudT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const poke = useCallback(() => { setHud(true); if (hudT.current) clearTimeout(hudT.current); hudT.current = setTimeout(() => setHud(false), 2800); }, []);
  useEffect(() => { poke(); addEventListener("pointermove", poke); addEventListener("keydown", poke); return () => { removeEventListener("pointermove", poke); removeEventListener("keydown", poke); }; }, [poke]);
  const iRef = useRef(0);
  iRef.current = i;

  // read ?session=CODE&qr=1 and #slide
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const c = p.get("session");
    if (c) {
      const cc = cleanCode(c); setCode(cc);
      if (p.get("qr") === "1") {
        setShowQr(true);
        QRCode.toDataURL(`${location.origin}/presenter?join=${cc}`, { margin: 1, width: 520, color: { dark: "#1E1A16", light: "#FBF4E6" } }).then(setQr).catch(() => {});
      }
    }
    const h = parseInt(location.hash.slice(1), 10);
    if (h >= 1 && h <= slides.length) setI(h - 1);
  }, []);

  const onMsg = useCallback((m: Msg) => {
    if (m.t === "goto") { setI(Math.max(0, Math.min(slides.length - 1, m.i))); setStep(0); }
    if (m.t === "next") next();
    if (m.t === "prev") prev();
    if (m.t === "hello") { setShowQr(false); sendRef.current?.({ t: "state", i: pos.current.i, step: pos.current.step, total: slides.length }); }
  }, [next, prev]);
  const { send, status } = useSync(code, onMsg);
  const sendRef = useRef(send);
  sendRef.current = send;

  useEffect(() => {
    history.replaceState(null, "", `${location.pathname}${location.search}#${i + 1}`);
    if (code) send({ t: "state", i, step, total: slides.length });
  }, [i, step, code]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const fit = () => { setScale(Math.min(innerWidth / W, innerHeight / H)); setPortrait(innerHeight > innerWidth * 1.1); };
    fit(); addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  const go = useCallback((n: number) => { setI(Math.max(0, Math.min(slides.length - 1, n))); setStep(0); }, []);
  const fs = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); } catch { /* ignore */ } };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input,textarea,select")) return;
      if ((e.key === " " || e.key === "Enter") && t.closest("button,[role=button]")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " " || e.key === "Enter") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
      else if (e.key === "f" || e.key === "F") fs();
      else if (e.key === "o" || e.key === "O") setOverview((o) => !o);
      else if (e.key === "Escape") { setOverview(false); setShowQr(false); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(slides.length - 1);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [go, next, prev]);

  // swipe on touch screens (ignored on interactive elements)
  const sx = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { const t = e.target as HTMLElement; sx.current = t.closest("input,button,canvas,[role=button],li") ? null : e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => { if (sx.current === null) return; const d = e.changedTouches[0].clientX - sx.current; if (Math.abs(d) > 60) { if (d < 0) next(); else prev(); } sx.current = null; };

  const slide = slides[i];
  const Comp = registry[slide.kind];
  const total = slides.length;
  const sec = sections.find((s) => s.n === slide.section);

  return (
    <MotionConfig reducedMotion="user">
      <main onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} style={{ position: "fixed", inset: 0, background: "#120E0B" }}>
        <div role="region" aria-roledescription="slide" onClick={(e) => { if (!(e.target as HTMLElement).closest("a,button,input,canvas")) next(); }} aria-label={`Slide ${i + 1} of ${total}: ${slide.title}`}
          style={{ position: "absolute", left: "50%", top: "50%", width: W, height: H, transform: `translate(-50%,-50%) scale(${scale})`, transformOrigin: "center", overflow: "hidden", background: "var(--color-soil)" }}>
          <AnimatePresence mode="wait">
            <motion.div key={slide.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} style={{ position: "absolute", inset: 0 }}>
              {Comp ? <Comp slide={slide} step={step} /> : <div style={{ color: "#fff", padding: 100 }}>Unknown slide kind: {slide.kind}</div>}
            </motion.div>
          </AnimatePresence>
          {/* growing root = progress bar */}
          <svg viewBox="0 0 40 900" style={{ position: "absolute", left: 30, top: 0, width: 40, height: 900, pointerEvents: "none", zIndex: 5 }} aria-hidden>
            <path d={ROOT} fill="none" stroke="rgba(160,140,110,.3)" strokeWidth={3} />
            <motion.path d={ROOT} fill="none" stroke="#F0B13A" strokeWidth={5} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 6px #F0B13A)" }} animate={{ pathLength: (i + 1) / total }} transition={{ duration: 0.9 }} />
          </svg>
          {sec && (
            <div style={{ position: "absolute", right: 40, top: 30, font: "600 16px var(--font-sans)", color: "rgba(160,140,110,.9)", zIndex: 5, pointerEvents: "none" }}>
              {pad(sec.n)} {sec.title}
            </div>
          )}
        </div>

        {portrait && (
          <p style={{ position: "fixed", top: 16, left: 16, right: 16, textAlign: "center", color: "#A99A82", font: "500 14px var(--font-sans)", margin: 0 }}>
            Turn your phone sideways for a bigger view · or open <a href="/presenter" style={{ color: "#F0B13A" }}>the remote</a>
          </p>
        )}
        {/* HUD */}
        <nav aria-label="Slide controls" onFocus={poke} style={{ opacity: hud || overview ? 1 : 0, transition: "opacity .4s", position: "fixed", left: "50%", bottom: 16, transform: "translateX(-50%)", display: "flex", gap: 4, alignItems: "center", zIndex: 30, padding: 6, borderRadius: 999, background: "rgba(30,26,22,.78)", backdropFilter: "blur(12px)", border: "1px solid rgba(242,230,208,.15)" }}>
          <HudBtn label="Previous (←)" onClick={prev}>←</HudBtn>
          <span style={{ color: "#F2E6D0", font: "600 15px var(--font-sans)", minWidth: 78, textAlign: "center", fontVariantNumeric: "tabular-nums" }} aria-live="polite">{pad(i + 1)} / {pad(total)}</span>
          <HudBtn label="Next (→)" onClick={next}>→</HudBtn>
          <span style={{ width: 1, height: 22, background: "rgba(242,230,208,.25)", margin: "0 4px" }} />
          <HudBtn label="Overview (O)" onClick={() => setOverview(true)}>O</HudBtn>
          <HudBtn label="Fullscreen (F)" onClick={fs}>F</HudBtn>
          {code ? (
            <button onClick={() => setShowQr(true)} title="Show the join code" style={{ height: 44, borderRadius: 999, border: 0, background: "transparent", color: "#F2E6D0", font: "600 14px var(--font-sans)", padding: "0 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
              <i style={{ width: 9, height: 9, borderRadius: 99, background: status === "live" ? "#9DB05A" : status === "local" ? "#F0B13A" : status === "error" ? "#C75B30" : "#A99A82" }} />{code}
            </button>
          ) : (
            <a href="/presenter" title="Presenter space" style={{ height: 44, display: "flex", alignItems: "center", padding: "0 14px", color: "#F2E6D0", font: "600 14px var(--font-sans)", textDecoration: "none", borderRadius: 999 }}>Presenter</a>
          )}
        </nav>

        {/* Overview */}
        <AnimatePresence>
          {overview && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, background: "rgba(18,14,11,.96)", zIndex: 40, overflow: "auto", padding: "5vw" }} role="dialog" aria-label="All slides">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <p style={{ color: "#F2E6D0", font: "600 18px var(--font-sans)", margin: 0 }}>All slides · press O or Esc to close</p>
                <button className="btn btn-ghost" style={{ color: "#F2E6D0" }} onClick={() => setOverview(false)}>Close</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 16 }}>
                {slides.map((s, k) => {
                  const se = sections.find((x) => x.n === s.section);
                  return (
                    <motion.button key={s.id} onClick={() => { setI(k); setOverview(false); }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.015 }} whileHover={{ y: -6 }}
                      style={{ aspectRatio: "16/9", border: 0, borderRadius: 18, padding: 18, cursor: "pointer", textAlign: "left", display: "flex", flexDirection: "column", justifyContent: "space-between", background: k === i ? "#F2E6D0" : ({ Firas: "#3A2219", Aziz: "#3A2E14", Youssef: "#2E3A1E" } as Record<string, string>)[s.speaker] ?? "#2E241D", color: k === i ? "#1E1A16" : "#F2E6D0", boxShadow: k === i ? "0 0 0 4px #F0B13A" : "none" }}>
                      <small style={{ font: "600 13px var(--font-sans)", opacity: 0.8 }}>{pad(k + 1)} · {se ? se.title : s.section === 0 ? "Opening" : "Closing"}</small>
                      <span style={{ font: "900 22px/1.05 var(--font-display)" }}>{s.title}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Join QR overlay */}
        <AnimatePresence>
          {showQr && code && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(18,14,11,.92)", display: "grid", placeItems: "center" }} role="dialog" aria-label="Join from your phone">
              <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} style={{ background: "var(--color-cream)", borderRadius: 32, padding: 40, display: "flex", gap: 40, alignItems: "center", maxWidth: "92vw", flexWrap: "wrap", justifyContent: "center" }}>
                {qr ? <img src={qr} alt="QR code to join from your phone" width={260} height={260} style={{ borderRadius: 16 }} /> : <div style={{ width: 260, height: 260 }} />}
                <div style={{ maxWidth: 380 }}>
                  <div style={{ font: "700 16px var(--font-sans)", color: "var(--color-terra)", letterSpacing: ".08em" }}>CONTROL FROM YOUR PHONE</div>
                  <div className="h-display" style={{ fontSize: 34, marginTop: 8 }}>Scan the code, or open /presenter and type:</div>
                  <div style={{ font: "800 54px var(--font-sans)", letterSpacing: ".18em", marginTop: 14 }}>{code}</div>
                  <div style={{ font: "500 15px var(--font-sans)", color: "var(--color-muted)", marginTop: 10 }}>
                    {status === "live" ? "Online. Both devices need internet." : status === "limited" ? "The free relay's daily limit is reached. Put the phone on mobile data, or try again later." : status === "error" ? "Sync couldn't connect. Try another Wi‑Fi or a phone hotspot." : "Connecting…"}
                  </div>
                  <button className="btn btn-dark" style={{ marginTop: 20 }} onClick={() => setShowQr(false)}>Start the presentation</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}

function HudBtn({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button aria-label={label} title={label} onClick={onClick}
      style={{ minWidth: 44, height: 44, borderRadius: 999, border: 0, background: "transparent", color: "#F2E6D0", font: "600 16px var(--font-sans)", cursor: "pointer" }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "#C75B30")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
      {children}
    </button>
  );
}
