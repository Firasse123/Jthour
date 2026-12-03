"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Abs, Bg, Head, Rise, Text, fmt, useAutoplay, useCount, type SlideProps } from "./common";
import { TN_CITIES, TN_H, TN_W, TUNISIA_PATH } from "@/lib/tunisia";

const COAST = ["Bizerte", "Tunis", "Nabeul", "Sousse", "Monastir", "Sfax"];
const INTERIOR = ["Jendouba", "Le Kef", "Siliana", "Kasserine", "Sidi Bouzid", "Kairouan", "Gafsa", "Tataouine"];

export function MapSlide({ slide }: SlideProps) {
  const [hover, setHover] = useState<string | null>(null);
  const stopAuto = useAutoplay([...INTERIOR.map((n, k) => [4200 + k * 900, () => setHover(n)] as [number, () => void]), [4200 + INTERIOR.length * 900, () => setHover(null)]]);
  return (
    <Bg dark>
      <Head slide={slide} dark size={88} w={720} />
      <Abs x={150} y={420} w={640}><Text dark size={34}>{slide.text}</Text></Abs>
      <Rise d={0.6} style={{ position: "absolute", left: 150, top: 640, display: "flex", gap: 30, color: "#E8DCC4", font: "600 22px var(--font-sans)" }}>
        <span style={{ display: "flex", gap: 10, alignItems: "center" }}><i style={{ width: 18, height: 18, borderRadius: 4, background: "#E8D3A8" }} />Banks concentrated on the coast</span>
        <span style={{ display: "flex", gap: 10, alignItems: "center" }}><i style={{ width: 18, height: 18, borderRadius: 99, background: "var(--color-terra)", boxShadow: "0 0 14px var(--color-terra)" }} />Interior regions</span>
      </Rise>
      <Rise d={0.2} style={{ position: "absolute", left: 960, top: 30, width: 504, height: 840 }}>
        <svg viewBox={`-10 -10 ${TN_W + 20} ${TN_H + 20}`} width={504} height={840} role="img" aria-label="Map of Tunisia: banks on the coast, interior regions highlighted">
          <motion.path d={TUNISIA_PATH} fill="#2E241D" stroke="#E8D3A8" strokeWidth={1.6} strokeLinejoin="round" initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }} transition={{ duration: 2.2 }} />
          {COAST.map((n, k) => { const [x, y] = TN_CITIES[n]; return (
            <motion.g key={n} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 + k * 0.12 }}>
              {[0, 1, 2].map((j) => <rect key={j} x={x - 9 + j * 7} y={y - 6 - j * 2} width={6} height={12 + j * 4} fill="#E8D3A8" rx={1} />)}
            </motion.g>
          ); })}
          {INTERIOR.map((n, k) => { const [x, y] = TN_CITIES[n]; const on = hover === n; return (
            <motion.g key={n} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.6 + k * 0.18, type: "spring" }}
              style={{ cursor: "pointer", transformOrigin: `${x}px ${y}px` }} onPointerEnter={() => { stopAuto(); setHover(n); }} onPointerLeave={() => setHover(null)}>
              <circle cx={x} cy={y} r={on ? 20 : 12} fill="rgba(199,91,48,.28)" style={{ transition: "r .25s" }} />
              <circle cx={x} cy={y} r={on ? 8 : 6} fill="#C75B30" style={{ transition: "r .25s" }} />
              <text x={n === "Sidi Bouzid" || n === "Kairouan" ? x + 10 : x - 10} y={y + 4} textAnchor={n === "Sidi Bouzid" || n === "Kairouan" ? "start" : "end"} fill={on ? "#F0B13A" : "#FBF4E6"} fontSize={on ? 16 : 12} fontFamily="Inter" fontWeight={600} style={{ transition: "all .25s" }}>{n}</text>
            </motion.g>
          ); })}
        </svg>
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

/* Two problems: gauge ~25% (cost) then limited capital */
export function GaugeSlide({ slide, step }: SlideProps) {
  const d = slide.data as { value: number };
  const v = useCount(d.value, 2, 0.6);
  const a = Math.PI * (1 - v / 50);
  const nx = 360 + Math.cos(a) * 230, ny = 330 - Math.sin(a) * 230;
  return (
    <Bg dark>
      <Head slide={slide} dark size={92} w={800} />
      <Rise d={0.2} style={{ position: "absolute", left: 110, top: 300, width: 720, height: 360 }}>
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
      <Abs x={950} y={150} w={520} style={{ display: "grid", gap: 26 }}>
        <Rise d={0.6}>
          <div style={{ background: "var(--color-terra)", color: "var(--color-cream)", borderRadius: 32, padding: 36 }}>
            <div style={{ font: "700 18px var(--font-sans)", opacity: 0.85 }}>PROBLEM 1</div>
            <div className="h-display" style={{ fontSize: 48, marginTop: 8 }}>It&apos;s expensive.</div>
            <div style={{ font: "500 24px/1.4 var(--font-sans)", marginTop: 10 }}>Average effective rate on a microloan: around 25%.</div>
          </div>
        </Rise>
        <motion.div initial={false} animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 40 }} transition={{ type: "spring", stiffness: 110, damping: 16 }}
          style={{ background: "var(--color-cream)", color: "var(--color-ink)", borderRadius: 32, padding: 36 }}>
          <div style={{ font: "700 18px var(--font-sans)", color: "var(--color-terra)" }}>PROBLEM 2</div>
          <div className="h-display" style={{ fontSize: 48, marginTop: 8 }}>Capital is limited.</div>
          <div style={{ font: "500 24px/1.4 var(--font-sans)", marginTop: 10 }}>Institutions borrow at high cost, and that cost ends up with the borrower.</div>
        </motion.div>
      </Abs>
      <Abs x={150} y={700} w={700}><Text dark d={1.2} size={22} style={{ color: "var(--color-dust)" }}>Source: Autorité de Contrôle de la Microfinance (ACM), end of 2024</Text></Abs>
    </Bg>
  );
}
