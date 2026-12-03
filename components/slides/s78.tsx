"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Abs, Bg, Head, Restart, Rise, RootPath, Text, useAutoplay, type SlideProps } from "./common";

/* ---------------- Kiva vs Jthour: global → local ---------------- */
export function KivaSlide({ slide }: SlideProps) {
  const [local, setLocal] = useState(false);
  const [run, setRun] = useState(0);
  const stopAuto = useAutoplay([[4500, () => setLocal(true)]], run);
  const pts = Array.from({ length: 14 }).map((_, k) => { const a = k * 2.399; const r = 60 + ((k * 37) % 160); return { x: 1110 + Math.cos(a) * r, y: 450 + Math.sin(a) * r * 0.9 }; });
  return (
    <Bg dark>
      <Head slide={slide} dark size={78} w={760} />
      <Abs x={150} y={290} w={620}>
        <AnimatePresence mode="wait">
          <motion.div key={String(local)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {!local ? (
              <>
                <div className="h-display" style={{ fontSize: 56, color: "var(--color-cream)" }}>Kiva: global.</div>
                <Text dark d={0} size={28} style={{ marginTop: 16 }}>Proved the model: ~2 million people lend at 0%, about 96% repaid. But you lend to a stranger far away.</Text>
              </>
            ) : (
              <>
                <div className="h-display" style={{ fontSize: 56, color: "var(--color-saffron)" }}>Jthour: local.</div>
                <Text dark d={0} size={28} style={{ marginTop: 16 }}>You fund your own town, in Arabic and French, with people from your region. Attachment is our advantage.</Text>
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <Rise d={0.4} style={{ display: "flex", gap: 14, marginTop: 40 }}>
          <button className="btn" onClick={() => { stopAuto(); setLocal((l) => !l); }} style={{ background: local ? "var(--color-cream)" : "var(--color-saffron)", color: "var(--color-ink)" }}>{local ? "← Back to global" : "Zoom into Kasserine →"}</button>
        </Rise>
        <Rise d={0.6} style={{ font: "500 18px var(--font-sans)", color: "var(--color-dust)", marginTop: 20 }}>Kiva figures: kiva.org</Rise>
      </Abs>
      <motion.svg viewBox="0 0 1600 900" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <motion.g animate={{ scale: local ? 3.2 : 1, opacity: local ? 0 : 1 }} transition={{ duration: 1.1, ease: [0.6, 0, 0.3, 1] }} style={{ transformOrigin: "1110px 450px" }}>
          <circle cx={1110} cy={450} r={300} fill="#2E241D" stroke="#5A4A3C" strokeWidth={2} />
          {[-200, -100, 0, 100, 200].map((o) => <ellipse key={o} cx={1110} cy={450} rx={300 - Math.abs(o)} ry={300} fill="none" stroke="#4A3B2F" />)}
          {[-180, -60, 60, 180].map((o) => <line key={o} x1={1110 - Math.sqrt(300 ** 2 - o ** 2)} x2={1110 + Math.sqrt(300 ** 2 - o ** 2)} y1={450 + o} y2={450 + o} stroke="#4A3B2F" />)}
          {pts.map((p, k) => <g key={k}><line x1={1110} y1={150} x2={p.x} y2={p.y} stroke="#A99A82" strokeWidth={1} strokeDasharray="4 6" /><circle cx={p.x} cy={p.y} r={7} fill="#E8D3A8" /></g>)}
          <text x={1110} y={130} textAnchor="middle" fill="#E8D3A8" fontFamily="Inter" fontSize={20}>a lender somewhere</text>
        </motion.g>
        <AnimatePresence>
          {local && (
            <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }} transition={{ duration: 0.9, delay: 0.3 }} style={{ transformOrigin: "1110px 450px" }}>
              <circle cx={1110} cy={450} r={300} fill="#3A2E25" />
              {[[980, 200, "Lyon"], [1240, 190, "Paris"], [880, 420, "Tunis"], [1340, 400, "Montréal"]].map(([x, y, n], k) => (
                <g key={String(n)}>
                  <RootPath d={`M${x} ${y} C ${x} ${Number(y) + 150}, 1110 380, 1110 560`} color={k % 2 ? "#9DB05A" : "#F0B13A"} w={4} delay={0.6 + k * 0.15} glow />
                  <circle cx={Number(x)} cy={Number(y)} r={10} fill="#FBF4E6" />
                  <text x={Number(x)} y={Number(y) - 18} textAnchor="middle" fill="#FBF4E6" fontFamily="Inter" fontWeight={600} fontSize={20}>{n}</text>
                </g>
              ))}
              <circle cx={1110} cy={570} r={22} fill="#C75B30" style={{ filter: "drop-shadow(0 0 14px #C75B30)" }} />
              <text x={1110} y={630} textAnchor="middle" fill="#F0B13A" fontFamily="Fraunces" fontWeight={900} fontSize={40}>Kasserine</text>
            </motion.g>
          )}
        </AnimatePresence>
      </motion.svg>
      {local && <Restart dark onClick={() => { setLocal(false); setRun((r) => r + 1); }} style={{ bottom: 30 }} />}
    </Bg>
  );
}

/* ---------------- 30-second challenge ---------------- */
export function ChallengeSlide({ slide }: SlideProps) {
  const TOTAL = 30;
  const [left, setLeft] = useState(TOTAL);
  const [run, setRun] = useState(false);
  const [answers, setAnswers] = useState(0);
  const [play, setPlay] = useState(0);
  const stopAuto = useAutoplay([[1500, () => setRun(true)]], play);
  const t = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (!run) return;
    t.current = setInterval(() => setLeft((l) => { if (l <= 1) { setRun(false); return 0; } return l - 1; }), 1000);
    return () => { if (t.current) clearInterval(t.current); };
  }, [run]);
  const frac = left / TOTAL;
  const C = 2 * Math.PI * 200;
  return (
    <Bg>
      <Head slide={slide} size={72} w={760} chip="07 · Your turn" />
      <Abs x={150} y={290} w={640}>
        <Text size={40} style={{ fontWeight: 700 }}>{slide.text}</Text>
        <Rise d={0.4} style={{ display: "flex", gap: 14, marginTop: 44, flexWrap: "wrap" }}>
          {!run && left > 0 && <button className="btn btn-terra" onClick={() => { stopAuto(); setRun(true); }}>{left === TOTAL ? "Start 30 s" : "Resume"}</button>}
          {run && <button className="btn btn-dark" onClick={() => { stopAuto(); setRun(false); }}>Pause</button>}
          <button className="btn" style={{ background: "var(--color-olive)", color: "#fff" }} onClick={() => setAnswers((a) => a + 1)}>+1 answer ({answers})</button>
        </Rise>
      </Abs>
      <Rise d={0.2} style={{ position: "absolute", left: 920, top: 160, width: 520, height: 520 }}>
        <svg viewBox="0 0 520 520" width={520} height={520} role="timer" aria-label={`${left} seconds left`}>
          <circle cx={260} cy={260} r={200} fill="#fff" stroke="var(--color-sand2)" strokeWidth={34} />
          <circle cx={260} cy={260} r={200} fill="none" stroke={left <= 5 ? "#C75B30" : "#4E5D2F"} strokeWidth={34} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - frac)} transform="rotate(-90 260 260)" style={{ transition: "stroke-dashoffset 1s linear, stroke .3s" }} />
          <text x={260} y={300} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={150} fill={left <= 5 ? "#C75B30" : "#1E1A16"}>{left}</text>
        </svg>
        <AnimatePresence>{left === 0 && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ position: "absolute", left: 90, right: 90, top: 400, textAlign: "center", background: "var(--color-saffron)", borderRadius: 22, padding: 18, font: "900 38px var(--font-display)" }}>Time&apos;s up!</motion.div>}</AnimatePresence>
      </Rise>
      {(left < TOTAL || answers > 0) && <Restart onClick={() => { setRun(false); setLeft(TOTAL); setAnswers(0); setPlay((x) => x + 1); }} style={{ bottom: 30 }} />}
    </Bg>
  );
}

/* ---------------- Impact cards (open) ---------------- */
export function ImpactSlide({ slide }: SlideProps) {
  const d = slide.data as { items: { k: string; v: string }[] };
  const [open, setOpen] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const stopAuto = useAutoplay(d.items.map((_, k) => [1500 + k * 2300, () => setOpen(k)] as [number, () => void]), run);
  const icons = ["M3 12h18M12 3v18", "M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0M4 21a8 8 0 0 1 16 0", "M12 3a5 5 0 0 1 0 10a5 5 0 0 1 0-10zM12 13v8M9 18h6", "M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H7"];
  return (
    <Bg dark>
      <Head slide={slide} dark size={84} w={1300} />
      <Abs x={150} y={310} w={1300} style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
        {d.items.map((it, k) => (
          <motion.button key={it.k} layout onClick={() => { stopAuto(); setOpen(open === k ? null : k); }} aria-expanded={open === k}
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.12 }} whileHover={{ y: -8 }}
            style={{ border: 0, cursor: "pointer", textAlign: "left", borderRadius: 32, padding: 32, minHeight: 400, background: open === k ? "var(--color-saffron)" : "var(--color-soil2)", color: open === k ? "var(--color-ink)" : "var(--color-cream)", display: "flex", flexDirection: "column", transition: "background .3s,color .3s" }}>
            <svg width={70} height={70} viewBox="0 0 24 24" fill="none" stroke={open === k ? "#1E1A16" : "#F0B13A"} strokeWidth={1.6} strokeLinecap="round" aria-hidden><path d={icons[k]} /></svg>
            <div className="h-display" style={{ fontSize: 40, marginTop: 26, lineHeight: 1.05 }}>{it.k}</div>
            <AnimatePresence>{open === k && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ font: "600 26px/1.35 var(--font-sans)", marginTop: 18 }}>{it.v}</motion.p>}</AnimatePresence>
            <span style={{ marginTop: "auto", font: "600 18px var(--font-sans)", opacity: 0.7 }}>{open === k ? "Close" : "Open"}</span>
          </motion.button>
        ))}
      </Abs>
      <Rise d={1} style={{ position: "absolute", left: 150, top: 760, font: "600 28px var(--font-sans)", color: "var(--color-saffron)" }}>Every machine bought is a young person who doesn&apos;t have to leave.</Rise>
      {open !== null && <Restart dark onClick={() => { setOpen(null); setRun((r) => r + 1); }} style={{ bottom: 40 }} />}
    </Bg>
  );
}

/* ---------------- Roadmap timeline ---------------- */
export function RoadmapSlide({ slide }: SlideProps) {
  const d = slide.data as { phases: { k: string; v: string }[] };
  const [p, setP] = useState(0);
  const [run, setRun] = useState(0);
  const stopAuto = useAutoplay([[2800, () => setP(1)], [5600, () => setP(2)]], run);
  const xs = [300, 800, 1300];
  return (
    <Bg>
      <Head slide={slide} size={92} />
      <svg viewBox="0 0 1600 900" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        <path d="M150 470 C 400 430, 600 510, 800 470 S 1200 430, 1450 470" fill="none" stroke="#E2D0AE" strokeWidth={14} strokeLinecap="round" />
        <motion.path d="M150 470 C 400 430, 600 510, 800 470 S 1200 430, 1450 470" fill="none" stroke="#C75B30" strokeWidth={14} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: (p + 1) / 3 }} transition={{ type: "spring", stiffness: 40 }} />
        {xs.map((x, k) => k <= p && <RootPath key={k} d={`M${x} 470 C ${x - 20} 540, ${x + 30} 600, ${x} 660`} color="#4E5D2F" w={5} dur={0.8} />)}
      </svg>
      {d.phases.map((ph, k) => (
        <motion.button key={ph.k} onClick={() => { stopAuto(); setP(k); }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.2 }}
          style={{ position: "absolute", left: xs[k] - 210, top: 340, width: 420, border: 0, background: "none", cursor: "pointer", textAlign: "center" }} aria-pressed={k <= p}>
          <div style={{ font: "700 20px var(--font-sans)", color: k <= p ? "var(--color-terra)" : "var(--color-muted)" }}>Phase {k + 1}</div>
          <div className="h-display" style={{ fontSize: 48, color: "var(--color-ink)", marginTop: 4 }}>{ph.k}</div>
          <motion.span animate={{ scale: k === p ? 1.3 : 1, background: k <= p ? "#C75B30" : "#E2D0AE" }} style={{ display: "block", width: 44, height: 44, borderRadius: 99, margin: "18px auto 0", border: "6px solid var(--color-sand)" }} />
        </motion.button>
      ))}
      <Abs x={150} y={680} w={1300}>
        <AnimatePresence mode="wait">
          <motion.div key={p} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            style={{ marginLeft: xs[p] - 150 - 260, width: 520, background: "var(--color-ink)", color: "var(--color-cream)", borderRadius: 26, padding: "24px 30px", font: "600 26px/1.4 var(--font-sans)", textAlign: "center" }}>
            {d.phases[p].v}
          </motion.div>
        </AnimatePresence>
      </Abs>
      <Rise d={0.8} style={{ position: "absolute", right: 70, top: 110, display: "flex", gap: 12 }}>
        {p < 2 ? <button className="btn btn-terra" onClick={() => { stopAuto(); setP((x) => x + 1); }}>Next phase →</button> : null}
      </Rise>
      {p > 0 && <Restart onClick={() => { setP(0); setRun((r) => r + 1); }} style={{ bottom: 30 }} />}
    </Bg>
  );
}

/* ---------------- Region poll ---------------- */
export function RegionPollSlide({ slide }: SlideProps) {
  const d = slide.data as { options: string[] };
  const [v, setV] = useState<number[]>(d.options.map(() => 0));
  const total = v.reduce((a, b) => a + b, 0);
  const max = Math.max(1, ...v);
  const lead = total ? v.indexOf(Math.max(...v)) : -1;
  return (
    <Bg dark>
      <Head slide={slide} dark size={76} w={1300} />
      <Rise d={0.2} style={{ position: "absolute", left: 150, top: 280, font: "500 24px var(--font-sans)", color: "var(--color-dust)" }}>Raise your hand. Click a region once per hand · {total} votes</Rise>
      <Abs x={150} y={360} w={1300} style={{ display: "grid", gap: 20 }}>
        {d.options.map((o, k) => (
          <motion.button key={o} onClick={() => setV((a) => a.map((x, j) => (j === k ? x + 1 : x)))} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + k * 0.1 }} whileTap={{ scale: 0.98 }}
            style={{ position: "relative", height: 92, borderRadius: 26, border: 0, cursor: "pointer", background: "var(--color-soil2)", overflow: "hidden", textAlign: "left", padding: 0 }} aria-label={`Vote for ${o}, ${v[k]} votes`}>
            <motion.div animate={{ width: `${(v[k] / max) * 100}%` }} transition={{ type: "spring", stiffness: 120 }} style={{ position: "absolute", inset: 0, right: "auto", background: k === lead ? "var(--color-saffron)" : "var(--color-terra)", borderRadius: 26 }} />
            <span style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 30px", height: "100%", font: "800 34px var(--font-sans)", color: k === lead ? "var(--color-ink)" : "var(--color-cream)" }}>
              <span>{o}</span><span className="h-display" style={{ fontSize: 46 }}>{v[k]}</span>
            </span>
          </motion.button>
        ))}
      </Abs>
      {total > 0 && <Restart dark onClick={() => setV(d.options.map(() => 0))} style={{ bottom: 30 }} />}
    </Bg>
  );
}
