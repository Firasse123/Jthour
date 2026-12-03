"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Abs, Bg, Head, Restart, Rise, Text, fmt, useCount, type SlideProps } from "./common";

/* Stylised Tunisia outline (schematic, not to scale). x=(lon-7.5)*80, y=(37.5-lat)*80 */
const TUNISIA = "M100 44 L190 18 L284 34 L248 88 L251 134 L266 138 L285 160 L261 221 L208 290 L280 296 L290 320 L320 344 L300 420 L224 520 L128 584 L120 480 L64 400 L20 336 L24 280 L64 200 L64 120 L88 48 Z";
const COAST = [{ n: "Tunis", x: 214, y: 56 }, { n: "Sousse", x: 251, y: 134 }, { n: "Sfax", x: 261, y: 221 }, { n: "Monastir", x: 266, y: 146 }, { n: "Bizerte", x: 190, y: 22 }, { n: "Nabeul", x: 244, y: 80 }];
const INTERIOR = [{ n: "Kasserine", x: 107, y: 186 }, { n: "Siliana", x: 150, y: 114 }, { n: "Sidi Bouzid", x: 158, y: 197 }, { n: "Kairouan", x: 208, y: 146 }, { n: "Gafsa", x: 102, y: 246 }, { n: "Tataouine", x: 236, y: 366 }];

export function MapSlide({ slide }: SlideProps) {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <Bg dark>
      <Head slide={slide} dark size={88} w={720} />
      <Abs x={150} y={420} w={640}><Text dark size={34}>{slide.text}</Text></Abs>
      <Rise d={0.6} style={{ position: "absolute", left: 150, top: 640, display: "flex", gap: 30, color: "#E8DCC4", font: "600 22px var(--font-sans)" }}>
        <span style={{ display: "flex", gap: 10, alignItems: "center" }}><i style={{ width: 18, height: 18, borderRadius: 4, background: "#E8D3A8" }} />Banks concentrated on the coast</span>
        <span style={{ display: "flex", gap: 10, alignItems: "center" }}><i style={{ width: 18, height: 18, borderRadius: 99, background: "var(--color-terra)", boxShadow: "0 0 14px var(--color-terra)" }} />Interior regions</span>
      </Rise>
      <Rise d={0.2} style={{ position: "absolute", left: 960, top: 40, width: 520, height: 820 }}>
        <svg viewBox="-20 -10 360 620" width={520} height={820} role="img" aria-label="Schematic map of Tunisia: banks on the coast, interior regions highlighted">
          <motion.path d={TUNISIA} fill="#2E241D" stroke="#E8D3A8" strokeWidth={2.5} strokeLinejoin="round" initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }} transition={{ duration: 2 }} />
          {COAST.map((c, k) => (
            <motion.g key={c.n} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 + k * 0.12 }}>
              {[0, 1, 2].map((j) => <rect key={j} x={c.x - 9 + j * 7} y={c.y - 6 - j * 2} width={6} height={12 + j * 4} fill="#E8D3A8" rx={1} />)}
            </motion.g>
          ))}
          {INTERIOR.map((c, k) => (
            <motion.g key={c.n} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.6 + k * 0.25, type: "spring" }}
              style={{ cursor: "pointer", transformOrigin: `${c.x}px ${c.y}px` }} onPointerEnter={() => setHover(c.n)} onPointerLeave={() => setHover(null)}>
              <circle cx={c.x} cy={c.y} r={hover === c.n ? 22 : 14} fill="rgba(199,91,48,.25)" style={{ transition: "r .2s" }}><animate attributeName="r" values="10;22;10" dur="2.4s" repeatCount="indefinite" /></circle>
              <circle cx={c.x} cy={c.y} r={7} fill="#C75B30" />
              <text x={c.x + 12} y={c.y + 5} fill="#FBF4E6" fontSize={hover === c.n ? 17 : 13} fontFamily="Inter" fontWeight={600}>{c.n}</text>
            </motion.g>
          ))}
        </svg>
        <span style={{ position: "absolute", right: 0, bottom: 0, font: "500 14px var(--font-sans)", color: "var(--color-dust)" }}>Schematic map</span>
      </Rise>
    </Bg>
  );
}

export function BigNumberSlide({ slide }: SlideProps) {
  const d = slide.data as { value: number; suffix: string; label: string; source: string };
  const v = useCount(d.value, 2.2, 0.5);
  return (
    <Bg>
      <Head slide={slide} size={84} w={1300} />
      <Abs x={150} y={320}>
        <div className="h-display" style={{ fontSize: 250, color: "var(--color-terra)", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{fmt(v)}{d.suffix}</div>
        <Text d={1.5} size={40} style={{ marginTop: 20 }}>{d.label}</Text>
        <Text d={1.8} size={20} style={{ marginTop: 14, color: "var(--color-muted)" }}>Source: {d.source}</Text>
      </Abs>
      <svg viewBox="0 0 1600 900" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        {Array.from({ length: 80 }).map((_, k) => (
          <motion.circle key={k} cx={1120 + (k % 10) * 32} cy={600 + Math.floor(k / 10) * 30} r={9} fill={k < 76 ? "#4E5D2F" : "#C75B30"} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 + k * 0.02 }} />
        ))}
        <motion.text x={1104} y={850} fill="#6B5F52" fontFamily="Inter" fontSize={18} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }}>1 dot ≈ 10,000 clients</motion.text>
      </svg>
    </Bg>
  );
}

/* Gauge ~25% + hand-raise poll */
export function GaugeSlide({ slide }: SlideProps) {
  const d = slide.data as { value: number; poll: string };
  const v = useCount(d.value, 2, 0.6);
  const [hands, setHands] = useState(0);
  const a = Math.PI * (1 - v / 50); // 0..50% scale
  const nx = 360 + Math.cos(a) * 230, ny = 330 - Math.sin(a) * 230;
  return (
    <Bg dark>
      <Head slide={slide} dark size={84} w={800} />
      <Abs x={150} y={270} w={640}>
        <Text dark size={30}>Average effective rate on a microloan. And institutions borrow at high cost too: that cost ends up with the borrower.</Text>
      </Abs>
      <Rise d={0.2} style={{ position: "absolute", left: 110, top: 430, width: 720, height: 360 }}>
        <svg viewBox="0 0 720 360" width={720} height={360} role="img" aria-label={`Gauge showing about ${d.value} percent`}>
          <path d="M100 330 A260 260 0 0 1 620 330" fill="none" stroke="#3A2E25" strokeWidth={40} strokeLinecap="round" />
          <motion.path d="M100 330 A260 260 0 0 1 620 330" fill="none" stroke="url(#g)" strokeWidth={40} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: d.value / 50 }} transition={{ duration: 2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }} />
          <defs><linearGradient id="g"><stop offset="0" stopColor="#9DB05A" /><stop offset=".5" stopColor="#F0B13A" /><stop offset="1" stopColor="#C75B30" /></linearGradient></defs>
          <line x1={360} y1={330} x2={nx} y2={ny} stroke="#FBF4E6" strokeWidth={8} strokeLinecap="round" />
          <circle cx={360} cy={330} r={16} fill="#FBF4E6" />
          <text x={360} y={250} textAnchor="middle" fill="#F0B13A" fontFamily="Fraunces" fontWeight={900} fontSize={110}>~{Math.round(v)}%</text>
          <text x={100} y={358} textAnchor="middle" fill="#A99A82" fontFamily="Inter" fontSize={18}>0%</text>
          <text x={620} y={358} textAnchor="middle" fill="#A99A82" fontFamily="Inter" fontSize={18}>50%</text>
        </svg>
      </Rise>
      <Rise d={0.8} style={{ position: "absolute", left: 960, top: 150, width: 520, background: "var(--color-cream)", borderRadius: 32, padding: 40, boxShadow: "0 30px 60px rgba(0,0,0,.35)" }}>
        <div style={{ font: "700 18px var(--font-sans)", color: "var(--color-terra)", letterSpacing: ".06em" }}>HAND POLL</div>
        <div className="h-display" style={{ fontSize: 38, marginTop: 10, lineHeight: 1.1 }}>{d.poll}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 34 }}>
          <motion.button className="btn btn-terra" whileTap={{ scale: 0.9 }} onClick={() => setHands((h) => h + 1)} style={{ fontSize: 30, padding: "22px 34px" }} aria-label="Add one raised hand">✋ +1</motion.button>
          <AnimatePresence mode="popLayout">
            <motion.span key={hands} className="h-display" initial={{ y: -30, opacity: 0, scale: 1.4 }} animate={{ y: 0, opacity: 1, scale: 1 }} style={{ fontSize: 110, color: "var(--color-ink)", fontVariantNumeric: "tabular-nums" }}>{hands}</motion.span>
          </AnimatePresence>
          <button className="btn btn-ghost" onClick={() => setHands((h) => Math.max(0, h - 1))} aria-label="Remove one hand" style={{ color: "var(--color-ink)" }}>−1</button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 22, minHeight: 40 }} aria-hidden>
          {Array.from({ length: Math.min(hands, 40) }).map((_, k) => <motion.i key={k} initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ width: 22, height: 22, borderRadius: 99, background: "var(--color-terra)" }} />)}
        </div>
      </Rise>
      {hands > 0 && <Restart dark onClick={() => setHands(0)} />}
    </Bg>
  );
}
