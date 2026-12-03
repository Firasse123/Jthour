"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Abs, Bg, Head, ImageSlot, Restart, Rise, Text, fmt, useAutoplay, useCount, type SlideProps } from "./common";

/* ---------------- Sewing machine: hold to sew, it breaks, upgrade it ---------------- */
export function AmiraSlide({ slide }: SlideProps) {
  const needle = useRef<SVGGElement>(null), wheel = useRef<SVGGElement>(null), fabric = useRef<SVGRectElement>(null), stitch = useRef<SVGLineElement>(null), machRef = useRef<SVGSVGElement>(null);
  const st = useRef({ sewing: false, dist: 0, phase: 0, health: 100, last: 0, raf: 0, made: 0 });
  const [made, setMade] = useState(0);
  const [health, setHealth] = useState(100);
  const [broken, setBroken] = useState(false);
  const [upgraded, setUpgraded] = useState(false);
  const [sewing, setSewing] = useState(false);
  const [pops, setPops] = useState<number[]>([]);
  const [puffs, setPuffs] = useState(0);
  const flags = useRef({ broken: false, upgraded: false });
  flags.current = { broken, upgraded };

  const paint = () => {
    const s = st.current;
    needle.current?.setAttribute("transform", flags.current.broken ? "translate(0 10) rotate(14 262 300)" : `translate(0 ${Math.sin(s.phase) * 28})`);
    if (wheel.current) wheel.current.style.transform = `rotate(${s.phase * 40}deg)`;
    fabric.current?.setAttribute("transform", `translate(${-(s.dist % 400)} 0)`);
    stitch.current?.setAttribute("x1", String(Math.max(40, 262 - s.dist)));
  };
  const shake = () => { const m = machRef.current; if (!m) return; m.classList.remove("shake"); void m.getBoundingClientRect(); m.classList.add("shake"); };

  const tick = useCallback((t: number) => {
    const s = st.current; const f = flags.current;
    const dt = Math.min(50, t - (s.last || t)); s.last = t;
    if (s.sewing && !f.broken) {
      const sp = f.upgraded ? 2.2 : 1;
      s.phase += dt * 0.025 * sp; s.dist += dt * 0.12 * sp;
      if (!f.upgraded) { s.health -= dt * 0.018; if (Math.random() < 0.004 * dt / 16) s.health -= 6; }
      const items = Math.floor(s.dist / 160);
      if (items > s.made) { s.made = items; setMade(items); setPops((p) => [...p.slice(-4), Date.now()]); }
      setHealth(Math.max(0, s.health));
      if (!f.upgraded && s.health <= 0) {
        s.sewing = false; setSewing(false); setBroken(true); flags.current.broken = true; setPuffs((n) => n + 1); shake(); paint(); s.raf = 0; return;
      }
      paint();
    }
    s.raf = s.sewing ? requestAnimationFrame(tick) : 0;
  }, []);

  const start = () => {
    if (flags.current.broken) { shake(); return; }
    const s = st.current; s.sewing = true; s.last = 0; setSewing(true);
    if (!s.raf) s.raf = requestAnimationFrame(tick);
  };
  const stop = () => { st.current.sewing = false; setSewing(false); };
  useEffect(() => () => cancelAnimationFrame(st.current.raf), []);

  const upgrade = () => { st.current.health = 100; setHealth(100); setBroken(false); setUpgraded(true); flags.current = { broken: false, upgraded: true }; paint(); };
  // auto-play: sew → it breaks → upgrade → sew fast
  const [run, setRun] = useState(0);
  const autoOn = useRef(true);
  const stopAuto = useAutoplay([[1500, () => start()]], run);
  const manual = () => { autoOn.current = false; stopAuto(); };
  useEffect(() => { if (broken && autoOn.current) { const t = setTimeout(() => upgrade(), 2200); return () => clearTimeout(t); } }, [broken]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (upgraded && autoOn.current) { const t0 = setTimeout(() => start(), 600); const t = setTimeout(() => stop(), 5000); return () => { clearTimeout(t0); clearTimeout(t); }; } }, [upgraded]); // eslint-disable-line react-hooks/exhaustive-deps

  const reset = () => { autoOn.current = true; setRun((r) => r + 1); stop(); Object.assign(st.current, { dist: 0, phase: 0, health: 100, made: 0 }); setMade(0); setHealth(100); setBroken(false); setUpgraded(false); flags.current = { broken: false, upgraded: false }; setPops([]); paint(); };

  const hb = upgraded ? 100 : Math.round(health);
  const col = upgraded || hb > 50 ? "#4E5D2F" : hb > 20 ? "#F0B13A" : "#C75B30";
  const body = upgraded ? "#4E5D2F" : "#C75B30";
  const holdProps = (el: "btn" | "svg") => ({
    onPointerDown: (e: React.PointerEvent) => { e.preventDefault(); manual(); (e.currentTarget as Element).setPointerCapture?.(e.pointerId); start(); },
    onPointerUp: () => { if (!autoOn.current) stop(); }, onPointerCancel: () => { if (!autoOn.current) stop(); }, onLostPointerCapture: () => { if (!autoOn.current) stop(); },
    onKeyDown: (e: React.KeyboardEvent) => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); e.stopPropagation(); manual(); start(); } },
    onKeyUp: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); stop(); } },
    "data-el": el,
  });

  return (
    <Bg>
      <Head slide={slide} size={104} w={520} y={80} />
      <Abs x={150} y={350} w={500}><Text size={29}>{slide.text}</Text></Abs>
      <Rise d={0.5} style={{ position: "absolute", left: 150, top: 520, display: "flex", gap: 14 }}>
        <div style={{ background: "var(--color-cream)", borderRadius: 22, padding: "18px 22px", minWidth: 200 }}>
          <small style={{ font: "600 16px var(--font-sans)", color: "var(--color-muted)" }}>Garments sewn</small>
          <b className="h-display" style={{ display: "block", fontSize: 54, marginTop: 6, fontVariantNumeric: "tabular-nums" }}>{made}</b>
        </div>
        <div style={{ background: "var(--color-cream)", borderRadius: 22, padding: "18px 22px", minWidth: 250 }}>
          <small style={{ font: "600 16px var(--font-sans)", color: broken ? "var(--color-terra)" : "var(--color-muted)" }}>{broken ? "Broken. 2 weeks lost" : upgraded ? "New machine: no breakdowns" : "Machine health"}</small>
          <b className="h-display" style={{ display: "block", fontSize: 54, marginTop: 6, fontVariantNumeric: "tabular-nums" }}>{hb}%</b>
          <div style={{ height: 14, borderRadius: 99, background: "#E2D0AE", overflow: "hidden", marginTop: 12 }}><i style={{ display: "block", height: "100%", width: `${hb}%`, background: col, borderRadius: 99, transition: "width .2s, background .3s" }} /></div>
        </div>
      </Rise>
      <Rise d={0.7} style={{ position: "absolute", left: 150, top: 720, display: "flex", gap: 12, flexWrap: "wrap", width: 600 }}>
        <button className={`btn ${sewing ? "btn-terra" : "btn-dark"}`} style={{ touchAction: "none", userSelect: "none" }} {...holdProps("btn")}>
          {broken ? "It's broken" : sewing ? (upgraded ? "Sewing fast…" : "Sewing…") : "Hold to sew"}
        </button>
        <AnimatePresence>
          {broken && (
            <motion.button className="btn" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} onClick={() => { manual(); upgrade(); }}
              style={{ background: "var(--color-saffron)", color: "var(--color-ink)", boxShadow: "0 0 0 8px rgba(240,177,58,.3)" }}>
              Give her 3,000 TND →
            </motion.button>
          )}
        </AnimatePresence>
      </Rise>
      <Restart onClick={reset} style={{ right: 70, bottom: 40 }} />
      <Rise d={0.2} style={{ position: "absolute", right: 90, top: 60, width: 300, height: 210 }}>
        <ImageSlot label="Amira in her workshop" style={{ width: "100%", height: "100%", boxShadow: "0 24px 50px rgba(80,50,20,.22)" }} />
      </Rise>

      <Rise d={0.3} style={{ position: "absolute", left: 640, top: 250, width: 900, height: 560 }}>
        <svg ref={machRef} viewBox="0 0 900 560" width={900} height={560} tabIndex={0} role="button" aria-label="Amira's sewing machine. Press and hold to sew." style={{ cursor: "pointer", touchAction: "none" }} {...holdProps("svg")}>
          <defs>
            <pattern id="fab" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#E9B7A3" /><path d="M0 20H40M20 0V40" stroke="#D99A82" strokeWidth="2" /></pattern>
            <clipPath id="fabClip"><rect x="40" y="430" width="820" height="70" rx="6" /></clipPath>
          </defs>
          <ellipse cx="450" cy="540" rx="400" ry="16" fill="#1E1A16" opacity=".12" />
          <rect x="30" y="470" width="840" height="50" rx="14" fill="#1E1A16" />
          <g clipPath="url(#fabClip)">
            <rect ref={fabric} x="-400" y="430" width="1700" height="70" fill="url(#fab)" />
            <line ref={stitch} x1="262" y1="465" x2="262" y2="465" stroke="#1E1A16" strokeWidth="5" strokeDasharray="14 10" strokeLinecap="round" />
          </g>
          <rect x="110" y="400" width="680" height="40" rx="12" fill="#FBF4E6" stroke="#1E1A16" strokeWidth="6" />
          <path d="M620 400 V140 Q620 70 550 70 H250 Q190 70 190 130 V190 H300 Q330 190 330 160 V150 H560 V400 Z" fill={body} stroke="#1E1A16" strokeWidth="6" strokeLinejoin="round" style={{ transition: "fill .6s" }} />
          <rect x="230" y="96" width="300" height="18" rx="9" fill="#F0B13A" stroke="#1E1A16" strokeWidth="4" />
          <text x="380" y="138" textAnchor="middle" fontFamily="Fraunces" fontWeight="900" fontSize="30" fill={upgraded ? "#F0B13A" : "#FBF4E6"}>{upgraded ? "New · Pro" : "Old 1998"}</text>
          <rect x="440" y="36" width="34" height="40" rx="6" fill="#4E5D2F" stroke="#1E1A16" strokeWidth="4" />
          <path d="M457 36 C 457 10 300 10 268 190" fill="none" stroke="#4E5D2F" strokeWidth="3" />
          <rect x="210" y="190" width="100" height="60" rx="10" fill={body} stroke="#1E1A16" strokeWidth="6" style={{ transition: "fill .6s" }} />
          <g ref={needle}>
            <rect x="256" y="246" width="12" height="110" rx="4" fill="#BDB3A3" stroke="#1E1A16" strokeWidth="4" />
            <path d="M262 356 L262 400" stroke="#1E1A16" strokeWidth="5" strokeLinecap="round" />
          </g>
          <rect x="236" y="380" width="52" height="22" rx="6" fill="#BDB3A3" stroke="#1E1A16" strokeWidth="4" />
          <g ref={wheel} style={{ transformOrigin: "665px 220px", transformBox: "view-box" }}>
            <circle cx="665" cy="220" r="66" fill="#FBF4E6" stroke="#1E1A16" strokeWidth="6" />
            <path d="M665 160 V280 M605 220 H725 M623 178 L707 262 M707 178 L623 262" stroke="#1E1A16" strokeWidth="5" />
            <circle cx="665" cy="220" r="14" fill="#1E1A16" />
          </g>
          <circle cx="590" cy="350" r="12" stroke="#1E1A16" strokeWidth="4" style={{ fill: broken ? "#C75B30" : "#7C8F45", animation: broken ? "blink .4s infinite" : "none" }} />
          {upgraded && Array.from({ length: 14 }).map((_, k) => {
            const a = (k / 14) * Math.PI * 2, x = 400 + Math.cos(a) * 330, y = 250 + Math.sin(a) * 190;
            return <motion.path key={k} d={`M${x} ${y - 14}L${x + 4} ${y - 4}L${x + 14} ${y}L${x + 4} ${y + 4}L${x} ${y + 14}L${x - 4} ${y + 4}L${x - 14} ${y}L${x - 4} ${y - 4}Z`} fill="#F0B13A" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0.8] }} transition={{ duration: 1.2, delay: k * 0.05 }} />;
          })}
        </svg>
        <AnimatePresence>
          {pops.map((p) => (
            <motion.span key={p} className="h-display" initial={{ opacity: 0, y: 0, scale: 0.6 }} animate={{ opacity: [0, 1, 0], y: -110, scale: 1.1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }}
              onAnimationComplete={() => setPops((ps) => ps.filter((x) => x !== p))}
              style={{ position: "absolute", left: 260 + (p % 80), top: 300, fontSize: 34, color: "var(--color-terra)", pointerEvents: "none" }}>
              {upgraded ? "+1 dress" : "+1"}
            </motion.span>
          ))}
        </AnimatePresence>
        {puffs > 0 && broken && Array.from({ length: 7 }).map((_, k) => (
          <motion.span key={`${puffs}-${k}`} initial={{ opacity: 0.85, x: 0, y: 0, scale: 0.5 }} animate={{ opacity: 0, x: (k - 3) * 24, y: -160, scale: 3 }} transition={{ duration: 1.4, delay: k * 0.09 }}
            style={{ position: "absolute", left: 380 + k * 14, top: 170, width: 40, height: 40, borderRadius: 99, background: "#8C7F6C", pointerEvents: "none" }} />
        ))}
      </Rise>
    </Bg>
  );
}

/* ---------------- 3,000 TND ---------------- */
export function NeedSlide({ slide }: SlideProps) {
  const d = slide.data as { amount: number; items: string[] };
  const v = useCount(d.amount, 2, 0.4);
  return (
    <Bg dark>
      <Head slide={slide} dark size={80} />
      <Abs x={150} y={330}>
        <div className="h-display" style={{ fontSize: 280, color: "var(--color-saffron)", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{fmt(v)}<span style={{ fontSize: 90, color: "var(--color-sand)", marginLeft: 20 }}>TND</span></div>
      </Abs>
      <Abs x={150} y={660} w={1300} style={{ display: "flex", gap: 24 }}>
        {d.items.map((it, k) => (
          <motion.div key={it} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2 + k * 0.25 }}
            whileHover={{ y: -8 }}
            style={{ flex: 1, background: "var(--color-soil2)", border: "2px solid #4A3B2F", borderRadius: 24, padding: "26px 28px", color: "var(--color-cream)", font: "600 27px var(--font-sans)", display: "flex", gap: 18, alignItems: "center" }}>
            <span className="h-display" style={{ fontSize: 46, color: "var(--color-terra)" }}>{k + 1}</span>{it}
          </motion.div>
        ))}
      </Abs>
    </Bg>
  );
}

/* ---------------- The bank: checklist + Yes/No choice ---------------- */
export function BankSlide({ slide }: SlideProps) {
  const d = slide.data as { checks: string[] };
  const [pick, setPick] = useState<null | "yes" | "no">(null);
  const [run, setRun] = useState(0);
  const stopAuto = useAutoplay([[5500, () => setPick("no")]], run);
  return (
    <Bg>
      <Head slide={slide} size={92} w={760} />
      <Rise d={0.3} style={{ position: "absolute", left: 980, top: 90, width: 470, background: "#fff", borderRadius: 26, padding: "34px 36px", boxShadow: "0 30px 60px rgba(80,50,20,.18)" }}>
        <div style={{ font: "700 18px var(--font-sans)", color: "var(--color-muted)", letterSpacing: ".08em" }}>LOAN APPLICATION · BANK</div>
        <div className="h-display" style={{ fontSize: 34, margin: "10px 0 22px" }}>Required documents</div>
        {d.checks.map((c, k) => (
          <div key={c} style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 0", borderTop: "1.5px dashed #E0D2B8", font: "600 26px var(--font-sans)" }}>
            <motion.span initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.9 + k * 0.5, type: "spring", stiffness: 300 }}
              style={{ width: 44, height: 44, borderRadius: 12, background: "#FBE3DA", color: "var(--color-terra)", display: "grid", placeItems: "center", fontSize: 30, fontWeight: 900 }}>✗</motion.span>
            {c}
          </div>
        ))}
        <motion.div initial={{ opacity: 0, scale: 2, rotate: -20 }} animate={{ opacity: pick ? 1 : 0, scale: pick ? 1 : 2, rotate: -12 }} transition={{ type: "spring", stiffness: 200 }}
          style={{ position: "absolute", right: 30, bottom: 26, border: "5px solid var(--color-terra)", color: "var(--color-terra)", borderRadius: 14, padding: "6px 20px", font: "900 44px var(--font-display)" }}>REJECTED</motion.div>
      </Rise>
      <Abs x={150} y={420} w={760}>
        <Text d={0.5} size={34}>She has none of them. Would the bank say yes?</Text>
        <Rise d={0.7} style={{ display: "flex", gap: 18, marginTop: 34 }}>
          {(["yes", "no"] as const).map((o) => (
            <motion.button key={o} className="btn" whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} onClick={() => { stopAuto(); setPick(o); }}
              style={{ fontSize: 34, padding: "22px 54px", background: pick === o ? (o === "no" ? "var(--color-olive)" : "var(--color-terra)") : "var(--color-ink)", color: "var(--color-cream)" }}>
              {o === "yes" ? "Yes" : "No"}
            </motion.button>
          ))}
        </Rise>
        <AnimatePresence>
          {pick && (
            <motion.p key={pick} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ font: "600 30px var(--font-sans)", marginTop: 34, color: pick === "no" ? "var(--color-olive)" : "var(--color-terra)" }}>
              {pick === "no" ? "Right. 0 of 3 boxes ticked. The answer is no." : "Not this time: 0 of 3 boxes ticked. The answer is no."}
            </motion.p>
          )}
        </AnimatePresence>
      </Abs>
      {pick && <Restart onClick={() => { setPick(null); setRun((r) => r + 1); }} />}
    </Bg>
  );
}
