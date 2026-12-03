"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { meta } from "@/content/slides";
import { Abs, Bg, Head, Restart, Rise, Text, useAutoplay, type SlideProps } from "./common";
import { RootsCanvas } from "./opening";

/* ---------------- Quiz (4 questions) ---------------- */
export function QuizSlide({ slide }: SlideProps) {
  const d = slide.data as { questions: { q: string; a: string[]; c: number }[] };
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState(false);
  const [manual, setManual] = useState(0);
  const q = d.questions[i];
  const choose = (k: number) => { if (pick !== null) return; setPick(k); setManual((m) => m + 1); if (k === q.c) setScore((s) => s + 1); };
  const next = () => { if (i < d.questions.length - 1) { setI(i + 1); setPick(null); } else setResults(true); };
  const reset = () => { setI(0); setPick(null); setScore(0); setResults(false); setManual(0); };
  // auto-play: reveal the right answer after a pause, then move on
  useEffect(() => {
    if (results) return;
    const t = pick === null ? setTimeout(() => setPick(q.c), 7000) : setTimeout(() => next(), 3500);
    return () => clearTimeout(t);
  }, [i, pick, results]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Bg dark>
      <Head slide={slide} dark size={80} w={700} chip="Quiz" />
      <Rise d={0.2} style={{ position: "absolute", right: 150, top: 110, display: "flex", gap: 10 }}>
        {d.questions.map((_, k) => <span key={k} style={{ width: 60, height: 10, borderRadius: 99, background: k < i || results ? "var(--color-saffron)" : k === i ? "var(--color-cream)" : "#4A3B2F" }} />)}
      </Rise>
      <Abs x={150} y={270} w={1300} h={560}>
        <AnimatePresence mode="wait">
          {!results ? (
            <motion.div key={i} initial={{ opacity: 0, x: 80 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -80 }}>
              <div style={{ font: "700 22px var(--font-sans)", color: "var(--color-saffron)" }}>Question {i + 1} of {d.questions.length}</div>
              <div className="h-display" style={{ fontSize: 60, color: "var(--color-cream)", marginTop: 12, lineHeight: 1.05 }}>{q.q}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 36 }}>
                {q.a.map((a, k) => {
                  const st = pick === null ? "idle" : k === q.c ? "right" : k === pick ? "wrong" : "dim";
                  return (
                    <motion.button key={a} onClick={() => choose(k)} whileHover={pick === null ? { scale: 1.02 } : {}} animate={st === "wrong" ? { x: [0, -10, 10, -6, 6, 0] } : {}}
                      style={{ border: 0, cursor: pick === null ? "pointer" : "default", borderRadius: 24, padding: "26px 30px", textAlign: "left", font: "700 30px var(--font-sans)", display: "flex", gap: 18, alignItems: "center",
                        background: st === "right" ? "var(--color-olive)" : st === "wrong" ? "var(--color-terra)" : "var(--color-soil2)", color: "var(--color-cream)", opacity: st === "dim" ? 0.45 : 1 }}>
                      <span style={{ width: 46, height: 46, borderRadius: 12, background: "rgba(255,255,255,.12)", display: "grid", placeItems: "center", fontSize: 22 }}>{"ABCD"[k]}</span>{a}
                      {st === "right" && <span style={{ marginLeft: "auto" }}>✓</span>}
                    </motion.button>
                  );
                })}
              </div>
              {pick !== null && <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="btn" onClick={next} style={{ marginTop: 30, background: "var(--color-saffron)", color: "var(--color-ink)" }}>{i < d.questions.length - 1 ? "Next question →" : "See the results"}</motion.button>}
            </motion.div>
          ) : (
            <motion.div key="res" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: "center", paddingTop: 40 }}>
              <div className="h-display" style={{ fontSize: 220, color: "var(--color-saffron)" }}>{manual ? `${score}/${manual}` : "4/4"}</div>
              <div className="h-display" style={{ fontSize: 56, color: "var(--color-cream)" }}>{!manual ? "Four answers, one idea: invest in your roots." : score === manual ? "Deep roots. Perfect score!" : score >= manual / 2 ? "Good roots. Almost there." : "The roots need watering."}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </Abs>
      {(i > 0 || pick !== null || results) && <Restart dark onClick={reset} style={{ bottom: 30 }} />}
    </Bg>
  );
}

/* ---------------- Key takeaways ---------------- */
export function TakeawaysSlide({ slide }: SlideProps) {
  const d = slide.data as { items: string[] };
  return (
    <Bg>
      <Head slide={slide} size={96} chip="Remember" />
      <Abs x={150} y={300} w={1300} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
        {d.items.map((it, k) => (
          <motion.div key={it} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + k * 0.3, type: "spring" }} whileHover={{ scale: 1.02 }}
            style={{ background: k === 0 ? "var(--color-terra)" : "#fff", color: k === 0 ? "var(--color-cream)" : "var(--color-ink)", borderRadius: 32, padding: "34px 36px", display: "flex", gap: 24, alignItems: "flex-start", minHeight: 220, boxShadow: "0 24px 50px rgba(80,50,20,.14)" }}>
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8 + k * 0.3, type: "spring", stiffness: 300 }}
              style={{ flex: "none", width: 60, height: 60, borderRadius: 99, background: k === 0 ? "var(--color-cream)" : "var(--color-olive)", color: k === 0 ? "var(--color-terra)" : "#fff", display: "grid", placeItems: "center", font: "900 30px var(--font-sans)" }}>✓</motion.span>
            <span style={{ font: "700 34px/1.3 var(--font-sans)" }}>{it}</span>
          </motion.div>
        ))}
      </Abs>
    </Bg>
  );
}

/* ---------------- Closing: 50 people said yes ---------------- */
export function ClosingSlide({ slide }: SlideProps) {
  const [yes, setYes] = useState(0);
  const [run, setRun] = useState(0);
  const stopAuto = useAutoplay(Array.from({ length: 50 }).map((_, k) => [2200 + k * 70, () => setYes((y) => Math.max(y, k + 1))] as [number, () => void]), run);
  return (
    <Bg dark>
      <Head slide={slide} dark size={84} w={700} chip="Back to Amira" />
      <Abs x={150} y={380} w={680}><Text dark size={34}>{slide.text}</Text></Abs>
      <Rise d={0.5} style={{ position: "absolute", left: 150, top: 620, display: "flex", gap: 16, alignItems: "center" }}>
        <button className="btn" style={{ background: "var(--color-saffron)", color: "var(--color-ink)" }} onClick={() => { stopAuto(); setYes(50); }}>Fill all 50 “yes”</button>
        <span className="h-display" style={{ fontSize: 64, color: "var(--color-cream)" }}>{yes}/50</span>
      </Rise>
      <Abs x={920} y={130} w={560} h={600} style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 12, alignContent: "start" }}>
        {Array.from({ length: 50 }).map((_, k) => (
          <motion.button key={k} onClick={() => setYes((y) => Math.max(y, k + 1))} initial={{ scale: 0 }} animate={{ scale: 1, background: k < yes ? "#F0B13A" : "#3A2E25" }} transition={{ delay: yes ? 0 : 0.4 + k * 0.015 }}
            aria-label={`Lender ${k + 1}`} style={{ aspectRatio: "1", borderRadius: 99, border: 0, cursor: "pointer", boxShadow: k < yes ? "0 0 14px rgba(240,177,58,.6)" : "none" }} />
        ))}
      </Abs>
      <AnimatePresence>
        {yes >= 50 && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={{ position: "absolute", left: 920, top: 520, width: 560 }}>
            <div className="h-display" style={{ fontSize: 58, color: "var(--color-saffron)", lineHeight: 1.05 }}>{meta.tagline}</div>
            <div style={{ font: "500 24px var(--font-sans)", color: "#E8DCC4", marginTop: 12 }}>We&apos;re not asking people to donate.</div>
          </motion.div>
        )}
      </AnimatePresence>
      {yes > 0 && <Restart dark onClick={() => { setYes(0); setRun((r) => r + 1); }} style={{ bottom: 30 }} />}
    </Bg>
  );
}

/* ---------------- Thanks ---------------- */
export function ThanksSlide({ slide }: SlideProps) {
  return (
    <Bg dark>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 520, background: "var(--color-sand)" }} />
      <RootsCanvas ground={520} seeds={THANKS_SEEDS} />
      <Abs x={0} y={110} w={1600} style={{ textAlign: "center", pointerEvents: "none" }}>
        <motion.div className="h-display" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 120 }} style={{ fontSize: 200 }}>{slide.title}</motion.div>
        <Rise d={0.5}><div className="h-display" style={{ fontSize: 80, color: "var(--color-terra)", marginTop: 10 }}>{slide.text}</div></Rise>
        <Rise d={0.8}><div style={{ font: "600 24px var(--font-sans)", color: "var(--color-muted)", marginTop: 20 }}>{meta.presenters.join(" · ")} · {meta.name} <span style={{ fontFamily: "var(--font-arabic)" }}>{meta.arabic}</span></div></Rise>
      </Abs>
    </Bg>
  );
}
const THANKS_SEEDS = [[400, 3, 7], [800, 5, 10], [1200, 3, 7]];
