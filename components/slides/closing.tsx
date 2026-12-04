"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { meta } from "@/content/slides";
import { Abs, Bg, Head, Rise, Text, type SlideProps } from "./common";
import { RootsCanvas } from "./opening";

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

/* ---------------- Closing: Next → 50 lenders say yes ---------------- */
export function ClosingSlide({ slide, step }: SlideProps) {
  const [yes, setYes] = useState(0);
  useEffect(() => {
    if (step < 1) { setYes(0); return; }
    const ts = Array.from({ length: 50 }).map((_, k) => setTimeout(() => setYes(k + 1), 200 + k * 60));
    return () => ts.forEach(clearTimeout);
  }, [step]);
  return (
    <Bg dark>
      <Head slide={slide} dark size={84} w={700} chip="Back to Latifa" />
      <Abs x={150} y={380} w={680}><Text dark size={34}>{slide.text}</Text></Abs>
      <Rise d={0.5} style={{ position: "absolute", left: 150, top: 620 }}>
        <span className="h-display" style={{ fontSize: 96, color: yes ? "var(--color-saffron)" : "var(--color-cream)" }}>{yes}/50</span>
      </Rise>
      <Abs x={920} y={130} w={560} h={600} style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 12, alignContent: "start" }}>
        {Array.from({ length: 50 }).map((_, k) => (
          <motion.span key={k} initial={{ scale: 0 }} animate={{ scale: 1, background: k < yes ? "#F0B13A" : "#3A2E25" }} transition={{ delay: yes ? 0 : 0.4 + k * 0.015 }}
            style={{ aspectRatio: "1", borderRadius: 99, boxShadow: k < yes ? "0 0 14px rgba(240,177,58,.6)" : "none" }} />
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
