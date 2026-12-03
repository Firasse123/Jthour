"use client";
import { AnimatePresence, Reorder, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { meta } from "@/content/slides";
import { Abs, Bg, Head, Restart, Rise, RootPath, Text, fmt, useAutoplay, type SlideProps } from "./common";

/* ---------------- Logo: roots converge ---------------- */
export function LogoSlide({ slide }: SlideProps) {
  const from = [[60, 900], [330, 900], [620, 900], [980, 900], [1270, 900], [1540, 900], [800, 900]];
  return (
    <Bg dark>
      <svg viewBox="0 0 1600 900" style={{ position: "absolute", inset: 0 }} aria-hidden>
        {from.map(([x, y], k) => (
          <RootPath key={k} d={`M${x} ${y} C ${x} ${y - 120}, ${800 + (x - 800) * 0.25} 700, 800 640`} color={["#C75B30", "#F0B13A", "#9DB05A", "#E8D3A8"][k % 4]} w={5} delay={k * 0.12} dur={1.6} glow />
        ))}
        <motion.circle cx={800} cy={640} r={18} fill="#F0B13A" initial={{ scale: 0 }} animate={{ scale: [0, 1.6, 1] }} transition={{ delay: 1.7, duration: 0.8 }} style={{ transformOrigin: "800px 640px", filter: "drop-shadow(0 0 16px #F0B13A)" }} />
        <motion.line x1={800} y1={640} x2={800} y2={560} stroke="#9DB05A" strokeWidth={6} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.9, duration: 0.6 }} />
        <motion.path d="M800 580 C 780 560 760 556 742 560 M800 572 C 822 552 842 548 862 552" fill="none" stroke="#9DB05A" strokeWidth={6} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.3, duration: 0.6 }} />
      </svg>
      <motion.div initial={{ scale: 0.6, opacity: 0, filter: "blur(12px)" }} animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.4, duration: 0.9, type: "spring" }}
        style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center" }}>
        <div className="h-display" style={{ fontSize: 190, color: "var(--color-cream)" }}>{slide.title}</div>
        <div style={{ marginTop: 6, display: "flex", justifyContent: "center", gap: 18, alignItems: "baseline" }}>
          <span style={{ fontFamily: "var(--font-arabic)", fontSize: 54, color: "var(--color-saffron)" }}>{meta.arabic}</span>
          <span style={{ font: "600 30px var(--font-sans)", color: "var(--color-dust)" }}>means “roots”</span>
        </div>
      </motion.div>
      <Rise d={1} style={{ position: "absolute", left: 280, right: 280, top: 390, textAlign: "center" }}>
        <p style={{ font: "500 29px/1.45 var(--font-sans)", color: "#E8DCC4", margin: 0 }}>{slide.text}</p>
      </Rise>
    </Bg>
  );
}

/* ---------------- Flip cards ---------------- */
export function FlipCardsSlide({ slide }: SlideProps) {
  const d = slide.data as { cards: { front: string; who: string; back: string }[] };
  const [open, setOpen] = useState<boolean[]>(d.cards.map(() => false));
  const [run, setRun] = useState(0);
  const flip = (k: number) => setOpen((o) => o.map((v, j) => (j === k ? !v : v)));
  const stopAuto = useAutoplay(d.cards.map((_, k) => [1600 + k * 2200, () => setOpen((o) => o.map((v, j) => (j === k ? true : v)))] as [number, () => void]), run);
  const colors = ["#C75B30", "#F0B13A", "#4E5D2F"];
  return (
    <Bg>
      <Head slide={slide} size={92} />
      <Rise d={0.2} style={{ position: "absolute", left: 150, top: 290, font: "500 24px var(--font-sans)", color: "var(--color-muted)" }}>Three roles, one loan.</Rise>
      <Abs x={150} y={350} w={1300} h={480} style={{ display: "flex", gap: 34, perspective: 1600 }}>
        {d.cards.map((c, k) => (
          <motion.button key={c.front} onClick={() => { stopAuto(); flip(k); }}
            initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0, rotateY: open[k] ? 180 : 0 }} transition={{ opacity: { delay: 0.3 + k * 0.15 }, y: { delay: 0.3 + k * 0.15 }, rotateY: { duration: 0.7, type: "spring", stiffness: 120, damping: 14 } }}
            whileHover={{ y: -10 }} aria-pressed={open[k]} aria-label={`${c.front}: ${open[k] ? c.back : "flip"}`}
            style={{ flex: 1, position: "relative", transformStyle: "preserve-3d", border: 0, background: "none", cursor: "pointer", padding: 0 }}>
            <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", background: colors[k], borderRadius: 36, padding: 40, display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "left", color: k === 1 ? "var(--color-ink)" : "var(--color-cream)", boxShadow: "0 30px 60px rgba(80,50,20,.25)" }}>
              <span style={{ font: "700 20px var(--font-sans)", opacity: 0.85 }}>0{k + 1}</span>
              <div>
                <div className="h-display" style={{ fontSize: 46 }}>{c.front}</div>
                <div style={{ font: "600 26px var(--font-sans)", marginTop: 12, opacity: 0.85 }}>{c.who}</div>
              </div>
              <span style={{ font: "600 18px var(--font-sans)", opacity: 0.8 }}>↻ Flip</span>
            </div>
            <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)", background: "var(--color-cream)", border: `4px solid ${colors[k]}`, borderRadius: 36, padding: 40, display: "flex", alignItems: "center", textAlign: "left", font: "600 32px/1.35 var(--font-sans)", color: "var(--color-ink)" }}>
              {c.back}
            </div>
          </motion.button>
        ))}
      </Abs>
      {open.some(Boolean) && <Restart onClick={() => { setOpen(d.cards.map(() => false)); setRun((r) => r + 1); }} style={{ bottom: 30 }} />}
    </Bg>
  );
}

/* ---------------- Phone mockup: lend until funded ---------------- */
export function PhoneSlide({ slide }: SlideProps) {
  const d = slide.data as { region: string; name: string; job: string; goal: number; step: number };
  const [raised, setRaised] = useState(1650);
  const [lenders, setLenders] = useState(11);
  const done = raised >= d.goal;
  const [run, setRun] = useState(0);
  useAutoplay(Array.from({ length: Math.ceil((d.goal - 1650) / d.step) }).map((_, k) => [1600 + k * 420, () => { setRaised((r) => Math.min(d.goal, r + d.step)); setLenders((l) => l + 1); }] as [number, () => void]), run);
  const lend = () => { if (done) return; setRaised((r) => Math.min(d.goal, r + d.step)); setLenders((l) => l + 1); };
  return (
    <Bg dark>
      <Head slide={slide} dark size={88} w={720} />
      <Abs x={150} y={340} w={620}>
        <Text dark size={30}>See your region: who was funded, how many jobs were created, who is waiting right now. Join a community like “Kasserine diaspora in France”.</Text>
        <Rise d={0.6} style={{ display: "flex", gap: 18, marginTop: 40 }}>
          {[["34", "funded in Kasserine"], ["52", "jobs created"], ["7", "waiting now"]].map(([n, l]) => (
            <div key={l} style={{ background: "var(--color-soil2)", borderRadius: 22, padding: "18px 22px" }}>
              <div className="h-display" style={{ fontSize: 46, color: "var(--color-saffron)" }}>{n}</div>
              <div style={{ font: "500 17px var(--font-sans)", color: "var(--color-dust)" }}>{l}</div>
            </div>
          ))}
        </Rise>
        <Rise d={0.8} style={{ font: "500 16px var(--font-sans)", color: "var(--color-dust)", marginTop: 14 }}>Illustrative app mock-up.</Rise>
      </Abs>
      <motion.div initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 80, delay: 0.3 }}
        style={{ position: "absolute", left: 980, top: 60, width: 400, height: 800, background: "#111", borderRadius: 56, padding: 16, boxShadow: "0 50px 100px rgba(0,0,0,.5)" }}>
        <div style={{ background: "var(--color-cream)", borderRadius: 42, height: "100%", padding: 26, display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
          <div style={{ width: 110, height: 26, background: "#111", borderRadius: 99, margin: "-10px auto 18px" }} />
          <div style={{ font: "600 15px var(--font-sans)", color: "var(--color-muted)" }}>📍 {d.region} · your region</div>
          <div className="h-display" style={{ fontSize: 36, marginTop: 6 }}>{d.name}</div>
          <div style={{ font: "500 17px var(--font-sans)", color: "var(--color-muted)" }}>{d.job} · professional machine</div>
          <div style={{ height: 190, borderRadius: 22, marginTop: 16, background: "repeating-linear-gradient(135deg,#E6D3B0 0 14px,#EBDBBD 14px 28px)", display: "grid", placeItems: "center", font: "600 15px var(--font-sans)", color: "var(--color-muted)" }}>Image to add</div>
          <div style={{ display: "flex", justifyContent: "space-between", font: "700 20px var(--font-sans)", marginTop: 20 }}><span>{fmt(raised)} TND</span><span style={{ color: "var(--color-muted)" }}>/ {fmt(d.goal)}</span></div>
          <div style={{ height: 16, background: "#E2D0AE", borderRadius: 99, marginTop: 10, overflow: "hidden" }}>
            <motion.div animate={{ width: `${(raised / d.goal) * 100}%` }} transition={{ type: "spring", stiffness: 120 }} style={{ height: "100%", background: done ? "var(--color-olive)" : "var(--color-terra)", borderRadius: 99 }} />
          </div>
          <div style={{ font: "500 16px var(--font-sans)", color: "var(--color-muted)", marginTop: 10 }}>{lenders} lenders from Kasserine</div>
          <div style={{ display: "flex", marginTop: 12 }} aria-hidden>
            {Array.from({ length: Math.min(lenders, 14) }).map((_, k) => <motion.i key={k} initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ width: 26, height: 26, borderRadius: 99, marginLeft: k ? -8 : 0, border: "2px solid #FBF4E6", background: ["#C75B30", "#F0B13A", "#4E5D2F", "#9DB05A"][k % 4] }} />)}
          </div>
          <motion.button whileTap={{ scale: 0.94 }} onClick={lend} className="btn" style={{ marginTop: "auto", background: done ? "var(--color-olive)" : "var(--color-ink)", color: "#fff", fontSize: 22 }}>
            {done ? "Funded ✓ Machine on its way" : "Lend 50 €"}
          </motion.button>
          <AnimatePresence>
            {done && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} style={{ position: "absolute", top: 250, left: 60, right: 60, textAlign: "center", background: "var(--color-saffron)", borderRadius: 20, padding: 16, font: "900 30px var(--font-display)" }}>Amira is funded!</motion.div>}
          </AnimatePresence>
        </div>
      </motion.div>
      <Restart dark onClick={() => { setRaised(1650); setLenders(11); setRun((r) => r + 1); }} style={{ right: 60, bottom: 30 }} />
    </Bg>
  );
}

/* ---------------- Money flow loop ---------------- */
export function FlowSlide({ slide }: SlideProps) {
  const d = slide.data as { steps: string[] };
  const [s, setS] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setS((v) => (v + 1) % d.steps.length), 1800);
    return () => clearInterval(t);
  }, [auto, d.steps.length]);
  const cx = 1080, cy = 470, R = 300;
  const pts = d.steps.map((_, k) => { const a = -Math.PI / 2 + (k / d.steps.length) * Math.PI * 2; return { x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R }; });
  return (
    <Bg>
      <Head slide={slide} size={72} w={600} />
      <Abs x={150} y={330} w={520}>
        <AnimatePresence mode="wait">
          <motion.div key={s} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
            <div className="h-display" style={{ fontSize: 120, color: "var(--color-terra)" }}>{s + 1}</div>
            <div style={{ font: "700 40px/1.2 var(--font-sans)" }}>{d.steps[s]}</div>
          </motion.div>
        </AnimatePresence>
        <Rise d={0.4} style={{ marginTop: 40, display: "flex", gap: 12 }}>
          <button className="btn btn-dark" onClick={() => { setAuto(false); setS((v) => (v + 1) % d.steps.length); }}>Next step →</button>
          <button className="btn btn-ghost" onClick={() => setAuto((a) => !a)}>{auto ? "Pause" : "Play"}</button>
        </Rise>
        <Text d={0.6} size={26} style={{ marginTop: 34, color: "var(--color-olive)", fontWeight: 700 }}>Sami doesn&apos;t donate. He lends.</Text>
      </Abs>
      <svg viewBox="0 0 1600 900" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        <motion.circle cx={cx} cy={cy} r={R} fill="none" stroke="#C75B30" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }} />
        <motion.circle r={20} fill="#F0B13A" style={{ filter: "drop-shadow(0 0 10px #F0B13A)" }} animate={{ cx: pts[s].x, cy: pts[s].y }} transition={{ type: "spring", stiffness: 60 }} />
        <text x={cx} y={cy - 10} textAnchor="middle" fontFamily="Fraunces" fontWeight={900} fontSize={54} fill="#1E1A16">50 €</text>
        <text x={cx} y={cy + 30} textAnchor="middle" fontFamily="Inter" fontSize={20} fill="#6B5F52">keeps circulating</text>
      </svg>
      {pts.map((p, k) => (
        <motion.button key={k} onClick={() => { setAuto(false); setS(k); }} initial={{ scale: 0 }} animate={{ scale: s === k ? 1.15 : 1 }} transition={{ type: "spring", delay: k === 0 ? 0.3 : 0 }}
          style={{ position: "absolute", left: p.x - 110, top: p.y - 50, width: 220, minHeight: 100, borderRadius: 24, border: 0, cursor: "pointer", padding: 14, background: s === k ? "var(--color-ink)" : "#fff", color: s === k ? "var(--color-sand)" : "var(--color-ink)", font: "600 19px/1.25 var(--font-sans)", boxShadow: "0 16px 30px rgba(80,50,20,.18)" }}>
          <b style={{ display: "block", color: "var(--color-terra)", fontSize: 22 }}>{k + 1}</b>{d.steps[k]}
        </motion.button>
      ))}
    </Bg>
  );
}

/* ---------------- Drag & drop ordering ---------------- */
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export function DragOrderSlide({ slide }: SlideProps) {
  const d = slide.data as { steps: string[] };
  const fresh = () => { let s = shuffle(d.steps); while (s.every((x, i) => x === d.steps[i])) s = shuffle(d.steps); return s; };
  const [items, setItems] = useState<string[]>(() => [...d.steps].reverse());
  const [checked, setChecked] = useState(false);
  const [run, setRun] = useState(0);
  useEffect(() => { setItems(fresh()); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const fixOne = () => setItems((cur) => { const i = cur.findIndex((x, k) => x !== d.steps[k]); if (i < 0) return cur; const j = cur.indexOf(d.steps[i]); const b = [...cur]; [b[i], b[j]] = [b[j], b[i]]; return b; });
  const stopAuto = useAutoplay([...d.steps.map((_, k) => [4500 + k * 1000, fixOne] as [number, () => void]), [4500 + d.steps.length * 1000 + 300, () => setChecked(true)]], run);
  const score = items.filter((x, i) => x === d.steps[i]).length;
  const move = (i: number, dir: -1 | 1) => { stopAuto(); const j = i + dir; if (j < 0 || j >= items.length) return; const b = [...items]; [b[i], b[j]] = [b[j], b[i]]; setItems(b); setChecked(false); };
  return (
    <Bg dark>
      <Head slide={slide} dark size={72} w={640} />
      <Abs x={150} y={340} w={560}>
        <Text dark size={30}>Can the room rebuild the money&apos;s journey? The answer builds itself in a few seconds.</Text>
        <Rise d={0.4} style={{ display: "flex", gap: 14, marginTop: 36 }}>
          <button className="btn" style={{ background: "var(--color-saffron)", color: "var(--color-ink)" }} onClick={() => { stopAuto(); setChecked(true); }}>Check</button>
        </Rise>
        <AnimatePresence>
          {checked && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ marginTop: 30 }}>
              <div className="h-display" style={{ fontSize: 90, color: score === 5 ? "var(--color-leaf)" : "var(--color-saffron)" }}>{score}/5</div>
              <div style={{ font: "600 26px var(--font-sans)", color: "#E8DCC4" }}>{score === 5 ? "Perfect. The money comes back, and lends again." : "Almost. Green cards are in the right place."}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </Abs>
      <Rise d={0.3} style={{ position: "absolute", left: 860, top: 110, width: 620 }}>
        <Reorder.Group axis="y" values={items} onReorder={(v) => { stopAuto(); setItems(v); setChecked(false); }} style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 16 }}>
          {items.map((it, i) => {
            const ok = checked && it === d.steps[i];
            const bad = checked && !ok;
            return (
              <Reorder.Item key={it} value={it} whileDrag={{ scale: 1.05, boxShadow: "0 30px 60px rgba(0,0,0,.5)" }}
                style={{ display: "flex", alignItems: "center", gap: 18, background: ok ? "var(--color-olive)" : bad ? "#5A2A1A" : "var(--color-cream)", color: ok || bad ? "var(--color-cream)" : "var(--color-ink)", borderRadius: 24, padding: "22px 24px", cursor: "grab", font: "700 28px var(--font-sans)", touchAction: "none" }}>
                <span style={{ width: 44, height: 44, borderRadius: 12, display: "grid", placeItems: "center", background: "rgba(0,0,0,.08)", font: "800 20px var(--font-sans)" }}>{i + 1}</span>
                <span style={{ flex: 1 }}>{it}</span>
                <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <button aria-label={`Move ${it} up`} onClick={() => move(i, -1)} onPointerDown={(e) => e.stopPropagation()} style={{ border: 0, background: "rgba(0,0,0,.1)", borderRadius: 8, width: 36, height: 26, cursor: "pointer", color: "inherit" }}>▲</button>
                  <button aria-label={`Move ${it} down`} onClick={() => move(i, 1)} onPointerDown={(e) => e.stopPropagation()} style={{ border: 0, background: "rgba(0,0,0,.1)", borderRadius: 8, width: 36, height: 26, cursor: "pointer", color: "inherit" }}>▼</button>
                </span>
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
      </Rise>
      <Restart dark onClick={() => { setItems(fresh()); setChecked(false); setRun((r) => r + 1); }} style={{ left: 150, right: "auto", bottom: 50 }} />
    </Bg>
  );
}

/* ---------------- Rate switch: bank capital vs Jthour capital ---------------- */
export function RateSwitchSlide({ slide }: SlideProps) {
  const [j, setJ] = useState(false);
  const [run, setRun] = useState(0);
  const stopAuto = useAutoplay([[3000, () => setJ(true)]], run);
  const rows = [
    { k: "Cost of money for the partner", a: 80, b: 6, la: "High: borrowed from banks", lb: "≈ 0: lent by Sami at 0%" },
    { k: "Rate paid by Amira", a: 90, b: 62, la: "~25%", lb: "Lower, committed by partners" },
  ];
  return (
    <Bg>
      <Head slide={slide} size={84} w={1300} />
      <Rise d={0.3} style={{ position: "absolute", left: 150, top: 300, display: "inline-flex", background: "var(--color-sand2)", borderRadius: 999, padding: 6 }}>
        {[false, true].map((v) => (
          <button key={String(v)} className="btn" onClick={() => { stopAuto(); setJ(v); }} style={{ position: "relative", background: "transparent", color: j === v ? "var(--color-cream)" : "var(--color-ink)", fontSize: 24 }}>
            {j === v && <motion.span layoutId="ratepill" style={{ position: "absolute", inset: 0, borderRadius: 999, background: v ? "var(--color-olive)" : "var(--color-terra)" }} />}
            <span style={{ position: "relative" }}>{v ? "With Jthour capital" : "Today"}</span>
          </button>
        ))}
      </Rise>
      <Abs x={150} y={420} w={1300} style={{ display: "grid", gap: 44 }}>
        {rows.map((r, k) => (
          <Rise key={r.k} d={0.5 + k * 0.2}>
            <div style={{ font: "700 28px var(--font-sans)", marginBottom: 14 }}>{r.k}</div>
            <div style={{ height: 84, background: "var(--color-sand2)", borderRadius: 24, overflow: "hidden", position: "relative" }}>
              <motion.div animate={{ width: `${j ? r.b : r.a}%`, background: j ? "#4E5D2F" : "#C75B30" }} transition={{ type: "spring", stiffness: 70, damping: 15 }} style={{ height: "100%", borderRadius: 24 }} />
              <AnimatePresence mode="wait">
                <motion.span key={String(j)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ position: "absolute", top: 22, left: j && k === 0 ? 140 : 28, font: "800 30px var(--font-sans)", color: j && k === 0 ? "var(--color-ink)" : "var(--color-cream)" }}>{j ? r.lb : r.la}</motion.span>
              </AnimatePresence>
            </div>
          </Rise>
        ))}
      </Abs>
      <Rise d={0.9} style={{ position: "absolute", left: 150, top: 780, font: "600 26px var(--font-sans)", color: "var(--color-olive)" }}>Amira doesn&apos;t just get the loan. She gets a cheaper one.</Rise>
      {j && <Restart onClick={() => { setJ(false); setRun((r) => r + 1); }} style={{ bottom: 40 }} />}
    </Bg>
  );
}
