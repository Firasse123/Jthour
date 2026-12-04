"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { meta, sections } from "@/content/slides";
import { Abs, Bg, Head, Rise, RootPath, useAutoplay, type SlideProps } from "./common";

const COLS = ["#C75B30", "#F0B13A", "#E8D3A8", "#9DB05A"];
const DEFAULT_SEEDS = [[800, 5, 10], [300, 2, 6], [1300, 2, 6]];
type Tip = { x: number; y: number; a: number; w: number; c: string; g: number };

/** Generative roots that grow toward the pointer. Click to plant a seed. */
export function RootsCanvas({ ground = 440, height = 900, seeds = DEFAULT_SEEDS }: { ground?: number; height?: number; seeds?: number[][] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const cv = ref.current!; const cx = cv.getContext("2d")!;
    let tips: Tip[] = []; let mouse: { x: number; y: number } | null = null; let raf = 0;
    const seed = (x: number, y: number, n: number, w: number) => { for (let k = 0; k < n; k++) tips.push({ x, y, a: Math.PI / 2 + (Math.random() - 0.5) * 1.6, w: w + Math.random() * 3, c: COLS[(Math.random() * COLS.length) | 0], g: 0 }); };
    cx.fillStyle = "#211915"; cx.fillRect(0, ground, 1600, height - ground);
    for (let k = 0; k < 160; k++) { cx.fillStyle = `rgba(242,230,208,${Math.random() * 0.08})`; cx.beginPath(); cx.arc(Math.random() * 1600, ground + Math.random() * (height - ground), Math.random() * 3, 0, 7); cx.fill(); }
    seeds.forEach(([x, n, w]) => seed(x, ground, n, w));
    const step = () => {
      const next: Tip[] = [];
      for (const t of tips) {
        if (mouse && mouse.y > ground) { const ta = Math.atan2(mouse.y - t.y, mouse.x - t.x); let d = ta - t.a; d = Math.atan2(Math.sin(d), Math.cos(d)); t.a += d * 0.06; }
        t.a += (Math.random() - 0.5) * 0.35; t.a = Math.min(Math.PI - 0.15, Math.max(0.15, t.a));
        const nx = t.x + Math.cos(t.a) * 3, ny = t.y + Math.sin(t.a) * 3;
        cx.strokeStyle = t.c; cx.lineWidth = t.w; cx.lineCap = "round"; cx.shadowColor = t.c; cx.shadowBlur = t.w > 3 ? 8 : 0;
        cx.beginPath(); cx.moveTo(t.x, t.y); cx.lineTo(nx, ny); cx.stroke();
        t.x = nx; t.y = ny; t.w *= 0.994;
        if (Math.random() < 0.018 && t.g < 5 && t.w > 1.4) { next.push({ x: t.x, y: t.y, a: t.a + (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.5), w: t.w * 0.72, c: Math.random() < 0.3 ? COLS[(Math.random() * 4) | 0] : t.c, g: t.g + 1 }); t.w *= 0.85; }
        if (t.w > 0.6 && t.y < height + 5 && t.x > -5 && t.x < 1605) next.push(t);
        else if (t.w <= 0.6) { cx.shadowBlur = 14; cx.fillStyle = "#F0B13A"; cx.beginPath(); cx.arc(t.x, t.y, 2.2, 0, 7); cx.fill(); }
      }
      tips = next.length > 500 ? next.slice(-500) : next;
    };
    const loop = () => { step(); step(); raf = tips.length ? requestAnimationFrame(loop) : 0; };
    const kick = () => { if (reduce) { for (let k = 0; k < 700 && tips.length; k++) step(); } else if (!raf) raf = requestAnimationFrame(loop); };
    const t0 = setTimeout(kick, 600);
    const local = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (1600 / r.width), y: (e.clientY - r.top) * (height / r.height) }; };
    const mv = (e: PointerEvent) => { mouse = local(e); };
    const lv = () => { mouse = null; };
    const dn = (e: PointerEvent) => { const p = local(e); const y = Math.max(p.y, ground); seed(p.x, y, 4, 4); cx.shadowBlur = 20; cx.shadowColor = "#F0B13A"; cx.fillStyle = "#F0B13A"; cx.beginPath(); cx.arc(p.x, y, 7, 0, 7); cx.fill(); kick(); };
    cv.addEventListener("pointermove", mv); cv.addEventListener("pointerleave", lv); cv.addEventListener("pointerdown", dn);
    return () => { clearTimeout(t0); cancelAnimationFrame(raf); cv.removeEventListener("pointermove", mv); cv.removeEventListener("pointerleave", lv); cv.removeEventListener("pointerdown", dn); };
  }, [ground, height, reduce, seeds]);
  return <canvas ref={ref} width={1600} height={height} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-label="Interactive roots: move the pointer in the soil, click to plant a seed" />;
}

export function TitleSlide({ slide }: SlideProps) {
  const letters = meta.name.split("");
  return (
    <Bg dark>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 440, background: "var(--color-sand)" }} />
      <RootsCanvas />
      <Abs x={150} y={96} style={{ pointerEvents: "none" }}>
        <Rise><span className="chip" style={{ background: "var(--color-ink)", color: "var(--color-sand)" }}>{meta.kicker}</span></Rise>
        <h1 className="h-display" aria-label={slide.title} style={{ fontSize: 220, lineHeight: 0.85, marginTop: 28, letterSpacing: "-0.04em" }}>
          {letters.map((l, k) => (
            <motion.span key={k} style={{ display: "inline-block" }} initial={{ opacity: 0, y: 80, rotate: 8 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.2 + k * 0.08 }}>{l}</motion.span>
          ))}
        </h1>
      </Abs>
      <Abs x={1000} y={120} w={450} style={{ textAlign: "right", pointerEvents: "none" }}>
        <Rise d={0.9}>
          <div style={{ fontFamily: "var(--font-arabic)", fontSize: 96, color: "var(--color-terra)", lineHeight: 1 }}>{meta.arabic}</div>
          <div style={{ font: "600 30px var(--font-sans)", marginTop: 18 }}>{meta.tagline}</div>
        </Rise>
      </Abs>
      {/* Presenters: each name hangs from its own root, growing out of the soil */}
      {meta.presenters.map((n, k) => {
        const x = k === 0 ? 300 : 1300;
        const [first, ...rest] = n.split(" ");
        return (
          <div key={n} style={{ position: "absolute", left: x - 190, top: 440, width: 380, pointerEvents: "none" }}>
            <svg width={380} height={120} viewBox="0 0 380 120" style={{ display: "block" }} aria-hidden>
              <motion.path d={`M190 0 C 190 40 ${k ? 220 : 160} 60 190 110`} fill="none" stroke="#F0B13A" strokeWidth={3} strokeDasharray="2 8" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2 + k * 0.4, duration: 0.9 }} />
              <motion.circle cx={190} cy={0} r={9} fill="#F0B13A" initial={{ scale: 0 }} animate={{ scale: [0, 1.6, 1] }} transition={{ delay: 1 + k * 0.4, duration: 0.6 }}
                style={{ filter: "drop-shadow(0 0 10px #F0B13A)" }} />
            </svg>
            <motion.div initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 1.9 + k * 0.4, type: "spring", stiffness: 140, damping: 14 }}
              style={{ margin: "0 auto", width: 360, textAlign: "center", background: "rgba(33,25,21,.82)", backdropFilter: "blur(6px)", border: `2px solid ${k ? "#9DB05A" : "#C75B30"}`, borderRadius: 28, padding: "22px 20px 20px", boxShadow: `0 0 40px ${k ? "rgba(157,176,90,.35)" : "rgba(199,91,48,.35)"}` }}>
              <div style={{ font: "700 14px var(--font-sans)", letterSpacing: ".18em", color: k ? "#C0D27E" : "#F0997B" }}>PRESENTER {k + 1}</div>
              <div className="h-display" style={{ fontSize: 54, color: "var(--color-cream)", marginTop: 8, lineHeight: 0.95 }}>{first}</div>
              <div className="h-display" style={{ fontSize: 30, color: k ? "#C0D27E" : "#F0B13A", marginTop: 4 }}>{rest.join(" ")}</div>
              <div style={{ font: "500 17px var(--font-sans)", color: "#E8DCC4", marginTop: 12 }}>{meta.roles[k]}</div>
            </motion.div>
          </div>
        );
      })}
    </Bg>
  );
}

export function PlanSlide({ slide }: SlideProps) {
  const [hot, setHot] = useState<number | null>(null);
  const stopAuto = useAutoplay([...sections.map((_, k) => [2600 + k * 1100, () => setHot(k)] as [number, () => void]), [2600 + sections.length * 1100, () => setHot(null)]]);
  const pos = sections.map((_, k) => ({ x: 210 + k * 125, y: k % 2 ? 720 : 620 }));
  const s = hot === null ? null : sections[hot];
  return (
    <Bg dark>
      <Head slide={slide} dark chip="The plan" size={92} w={700} />
      <svg viewBox="0 0 1600 900" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden>
        <RootPath d="M820 0 C 815 120 830 260 820 380" w={10} delay={0.3} dur={1} glow />
        {pos.map((p, k) => (
          <g key={k} style={{ opacity: hot === null || hot === k ? 1 : 0.25, transition: "opacity .3s" }}>
            <RootPath d={`M820 380 C 820 470 ${p.x + 60} ${p.y - 140} ${p.x} ${p.y}`} color={k < 4 ? "#C75B30" : "#9DB05A"} w={hot === k ? 9 : 5} delay={0.9 + k * 0.12} dur={1.3} glow />
          </g>
        ))}
      </svg>
      {pos.map((p, k) => (
        <motion.button key={k}
          onPointerEnter={() => { stopAuto(); setHot(k); }} onPointerLeave={() => setHot(null)} onFocus={() => { stopAuto(); setHot(k); }} onBlur={() => setHot(null)} onClick={() => { stopAuto(); setHot(k); }}
          initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.8 + k * 0.1, type: "spring" }}
          style={{ position: "absolute", left: p.x - 75, top: p.y - 17, width: 150, background: "none", border: 0, color: "var(--color-cream)", font: "600 19px var(--font-sans)", cursor: "pointer", textAlign: "center" }}>
          <b style={{ display: "block", margin: "0 auto 14px", width: 34, height: 34, borderRadius: 99, background: k < 4 ? "#C75B30" : "#9DB05A", transform: hot === k ? "scale(1.35)" : "none", boxShadow: hot === k ? `0 0 0 14px ${k < 4 ? "rgba(199,91,48,.3)" : "rgba(157,176,90,.3)"}, 0 0 40px ${k < 4 ? "#C75B30" : "#9DB05A"}` : "none", transition: "all .3s" }} />
          <small style={{ display: "block", font: "500 15px var(--font-sans)", color: "var(--color-dust)", marginBottom: 4 }}>{String(k + 1).padStart(2, "0")}</small>
          {sections[k].title}
        </motion.button>
      ))}
      <Rise d={0.4} style={{ position: "absolute", right: 120, top: 120, width: 480 }}>
        <motion.div style={{ background: "var(--color-cream)", borderRadius: 28, padding: 34, boxShadow: "0 30px 60px rgba(0,0,0,.35)", minHeight: 220 }} aria-live="polite">
          <div style={{ font: "700 18px var(--font-sans)", color: "var(--color-terra)" }}>{s ? `Section ${String(s.n).padStart(2, "0")} · ${s.speaker}` : "8 sections"}</div>
          <div className="h-display" style={{ fontSize: 44, marginTop: 10, lineHeight: 1.05 }}>{s ? s.title : "Every section grows from Latifa's story."}</div>
          <div style={{ font: "500 19px var(--font-sans)", color: "var(--color-muted)", marginTop: 14 }}>{s ? s.summary : "Firas: sections 1–4 · Youssef: sections 5–8"}</div>
        </motion.div>
      </Rise>
    </Bg>
  );
}
