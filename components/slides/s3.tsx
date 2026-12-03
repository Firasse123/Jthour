"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Abs, Bg, Head, Rise, RootPath, Text, fmt, useAutoplay, useCount, useTween, type SlideProps } from "./common";

export function RemittancesSlide({ slide }: SlideProps) {
  const d = slide.data as { value: number; unit: string; label: string; gdp: number };
  const v = useCount(d.value, 2.4, 0.4);
  const g = useCount(d.gdp, 2, 1.8);
  return (
    <Bg dark>
      <Head slide={slide} dark size={80} />
      <Abs x={150} y={290}>
        <div className="h-display" style={{ fontSize: 330, color: "var(--color-saffron)", lineHeight: 0.9 }}>~{Math.round(v)}</div>
        <div className="h-display" style={{ fontSize: 70, color: "var(--color-cream)", marginTop: 6 }}>{d.unit}</div>
        <Text dark d={1} size={30} style={{ marginTop: 14 }}>{d.label}</Text>
      </Abs>
      <Rise d={1.6} style={{ position: "absolute", left: 1040, top: 200, width: 400 }}>
        <div style={{ font: "600 22px var(--font-sans)", color: "#E8DCC4" }}>Share of Tunisia&apos;s GDP</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 6, marginTop: 16 }} aria-label={`About ${d.gdp} percent of GDP`}>
          {Array.from({ length: 100 }).map((_, k) => (
            <motion.i key={k} initial={{ scale: 0 }} animate={{ scale: 1, background: k < d.gdp ? "#F0B13A" : "#3A2E25" }} transition={{ delay: 1.8 + k * 0.012 }}
              style={{ aspectRatio: "1", borderRadius: 6, boxShadow: k < d.gdp ? "0 0 14px rgba(240,177,58,.6)" : "none" }} />
          ))}
        </div>
        <div className="h-display" style={{ fontSize: 60, color: "var(--color-saffron)", marginTop: 14 }}>&gt;{Math.round(g)}%</div>
        <div style={{ font: "500 20px var(--font-sans)", color: "var(--color-dust)" }}>Source: Central Bank of Tunisia, 2025</div>
      </Rise>
    </Bg>
  );
}

const ICON: Record<string, string> = { "Family support": "M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z", "Building a house": "M3 11l9-7 9 7v9H3z", "Summer holidays": "M12 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM12 18v3", Workshops: "M3 20h18M5 20V9l7-5 7 5v11", Machines: "M4 18h16M6 18V9h9v4h3v5", "Local jobs": "M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0M4 21a8 8 0 0 1 16 0" };

export function WhereSlide({ slide, step }: SlideProps) {
  const d = slide.data as { today: string[]; missing: string[] };
  const view: "today" | "missing" = step >= 1 ? "missing" : "today";
  const list = view === "today" ? d.today : d.missing;
  return (
    <Bg>
      <Head slide={slide} size={84} w={760} />
      <Abs x={150} y={300} w={620}>
        <AnimatePresence mode="wait">
          <motion.div key={view} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <Text d={0} size={32}>{view === "today" ? "Mostly consumption. It's love, but it's not investment." : "What it rarely builds: the things that create jobs."}</Text>
          </motion.div>
        </AnimatePresence>
        <Rise d={0.5} style={{ display: "inline-flex", marginTop: 40, background: "var(--color-sand2)", borderRadius: 999, padding: 6 }}>
          {(["today", "missing"] as const).map((v) => (
            <span key={v} className="btn" style={{ position: "relative", background: "transparent", color: view === v ? "var(--color-cream)" : "var(--color-ink)", fontSize: 24, cursor: "default" }}>
              {view === v && <motion.span layoutId="pill" style={{ position: "absolute", inset: 0, borderRadius: 999, background: v === "today" ? "var(--color-terra)" : "var(--color-olive)", zIndex: 0 }} />}
              <span style={{ position: "relative" }}>{v === "today" ? "Where it goes today" : "What's missing"}</span>
            </span>
          ))}
        </Rise>
      </Abs>
      <Abs x={880} y={110} w={600} h={700}>
        <AnimatePresence mode="wait">
          <motion.div key={view} initial={{ opacity: 0, rotateY: -60 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: 60 }} transition={{ duration: 0.5 }} style={{ display: "grid", gap: 22, perspective: 1000 }}>
            {list.map((it, k) => (
              <motion.div key={it} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 + k * 0.15 }}
                style={{ display: "flex", alignItems: "center", gap: 26, background: view === "today" ? "#fff" : "var(--color-olive)", color: view === "today" ? "var(--color-ink)" : "var(--color-cream)", borderRadius: 28, padding: "30px 34px", boxShadow: "0 20px 40px rgba(80,50,20,.15)", font: "700 36px var(--font-sans)" }}>
                <svg width={64} height={64} viewBox="0 0 24 24" fill="none" stroke={view === "today" ? "#C75B30" : "#F0B13A"} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={ICON[it] ?? "M4 12h16"} /></svg>
                {it}
                {view === "missing" && <span style={{ marginLeft: "auto", font: "600 18px var(--font-sans)", background: "rgba(0,0,0,.2)", borderRadius: 99, padding: "6px 14px" }}>rarely funded</span>}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </Abs>
    </Bg>
  );
}

export function OnePercentSlide({ slide, step }: SlideProps) {
  const d = slide.data as { total: number; avgLoan: number };
  const p = useTween(step >= 1 ? 1 : 0, 1.6);
  const amount = (d.total * p) / 100;
  const biz = amount / d.avgLoan;
  const dots = Math.min(300, Math.round(biz / 200));
  return (
    <Bg dark>
      <Head slide={slide} dark size={96} w={900} />
      <Rise d={0.3} style={{ position: "absolute", left: 150, top: 330, width: 640 }}>
        <div style={{ font: "600 24px var(--font-sans)", color: "#E8DCC4" }}>Share of remittances lent to entrepreneurs</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 18 }}>
          <div style={{ flex: 1, height: 12, borderRadius: 99, background: "#3A2E25", position: "relative" }} aria-hidden>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(p / 5) * 100}%`, background: "#F0B13A", borderRadius: 99 }} />
            <div style={{ position: "absolute", top: -12, left: `calc(${(p / 5) * 100}% - 18px)`, width: 36, height: 36, borderRadius: 99, background: "#F0B13A", boxShadow: "0 0 0 8px rgba(240,177,58,.25)" }} />
          </div>
          <span className="h-display" style={{ fontSize: 72, color: "var(--color-saffron)", minWidth: 170, textAlign: "right" }}>{p.toFixed(1).replace(".0", "")}%</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 40 }}>
          <div style={{ background: "var(--color-soil2)", borderRadius: 24, padding: 26 }}>
            <small style={{ font: "600 18px var(--font-sans)", color: "var(--color-dust)" }}>Per year</small>
            <div className="h-display" style={{ fontSize: 52, color: "var(--color-cream)", marginTop: 6 }}>{fmt(amount / 1e6)}M TND</div>
          </div>
          <div style={{ background: "var(--color-terra)", borderRadius: 24, padding: 26 }}>
            <small style={{ font: "600 18px var(--font-sans)", color: "#FBE3DA" }}>Small businesses funded</small>
            <div className="h-display" style={{ fontSize: 52, color: "var(--color-cream)", marginTop: 6 }}>~{fmt(biz)}</div>
          </div>
        </div>
        <p style={{ font: "500 18px var(--font-sans)", color: "var(--color-dust)", marginTop: 16 }}>Based on ~9 billion TND a year and an average loan of 3,000 TND.</p>
      </Rise>
      <Abs x={880} y={150} w={600} h={660}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignContent: "flex-start", height: "100%" }} aria-hidden>
          {Array.from({ length: dots }).map((_, k) => (
            <motion.span key={k} initial={{ scale: 0, y: -20 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 400, damping: 18 }}
              style={{ width: 26, height: 26, borderRadius: 8, background: k % 7 === 0 ? "#F0B13A" : "#C75B30" }} />
          ))}
        </div>
        {dots > 0 && <div style={{ position: "absolute", bottom: 0, font: "500 18px var(--font-sans)", color: "var(--color-dust)" }}>Each square ≈ 200 businesses</div>}
      </Abs>
    </Bg>
  );
}

const CITIES = [{ n: "Paris", x: 1040, y: 150 }, { n: "Lyon", x: 1000, y: 260 }, { n: "Milan", x: 1180, y: 230 }, { n: "Bonn", x: 1170, y: 110 }, { n: "Montréal", x: 870, y: 120 }];
const REGIONS = [{ n: "Siliana", x: 1060, y: 640 }, { n: "Gafsa", x: 960, y: 760 }, { n: "Béja", x: 1180, y: 600 }, { n: "Kasserine", x: 1120, y: 740 }, { n: "Sidi Bouzid", x: 1300, y: 720 }];

export function AttachmentSlide({ slide }: SlideProps) {
  const [hot, setHot] = useState<number | null>(null);
  const stopAuto = useAutoplay([...CITIES.map((_, k) => [3200 + k * 1300, () => setHot(k)] as [number, () => void]), [3200 + CITIES.length * 1300, () => setHot(null)]]);
  return (
    <Bg dark>
      <Head slide={slide} dark size={96} w={720} />
      <Abs x={150} y={390} w={620}><Text dark size={34}>{slide.text}</Text></Abs>
      <Rise d={0.6} style={{ position: "absolute", left: 150, top: 640, width: 600, font: "500 22px var(--font-sans)", color: "var(--color-dust)" }}>Every Tunisian abroad is rooted somewhere.</Rise>
      <svg viewBox="0 0 1600 900" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <line x1={820} y1={470} x2={1520} y2={470} stroke="#4A3B2F" strokeWidth={2} strokeDasharray="8 10" />
        <text x={1520} y={455} textAnchor="end" fill="#A99A82" fontFamily="Inter" fontSize={16}>abroad ↑ · home ↓</text>
        {CITIES.map((c, k) => {
          const r = REGIONS[k];
          const on = hot === null || hot === k;
          return (
            <g key={c.n} style={{ opacity: on ? 1 : 0.2, transition: "opacity .3s", cursor: "pointer" }} onPointerEnter={() => { stopAuto(); setHot(k); }} onPointerLeave={() => setHot(null)}>
              <RootPath d={`M${c.x} ${c.y} C ${c.x} ${c.y + 220}, ${r.x} ${r.y - 260}, ${r.x} ${r.y}`} color={k % 2 ? "#9DB05A" : "#F0B13A"} w={hot === k ? 6 : 3.5} delay={0.6 + k * 0.25} dur={1.6} glow />
              <circle cx={c.x} cy={c.y} r={30} fill="transparent" />
              <circle cx={c.x} cy={c.y} r={9} fill="#FBF4E6" />
              <text x={c.x} y={c.y - 18} textAnchor="middle" fill="#FBF4E6" fontFamily="Inter" fontWeight={600} fontSize={20}>{c.n}</text>
              <motion.circle cx={r.x} cy={r.y} r={11} fill="#C75B30" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2 + k * 0.25 }} />
              <text x={r.x} y={r.y + 36} textAnchor="middle" fill="#F0B13A" fontFamily="Inter" fontWeight={700} fontSize={hot === k ? 24 : 19}>{r.n}</text>
            </g>
          );
        })}
      </svg>
    </Bg>
  );
}
