"use client";
import { motion } from "framer-motion";
import type { CSSProperties } from "react";

/**
 * "Roots" wordmark: Fraunces letters, with both O's drawn as rings that hold a small root system.
 * The first O carries a sprout on top. Sizes follow the font-size of the parent (em units).
 */
const ROOTS_A = [
  "M50 18 C 45 30 55 38 49 50 C 44 60 51 69 45 84",
  "M49 31 C 42 35 36 37 29 46", "M36 39 C 32 44 31 50 32 57",
  "M52 43 C 59 46 65 49 71 57", "M64 49 C 67 55 69 60 67 67",
  "M47 60 C 41 63 37 69 35 76", "M49 66 C 55 69 58 74 61 79",
];
const ROOTS_B = [
  "M50 18 C 55 31 45 39 51 51 C 56 61 48 70 54 84",
  "M51 30 C 58 34 64 37 70 45", "M64 38 C 68 43 69 49 68 56",
  "M48 42 C 41 45 35 49 30 56", "M37 48 C 34 54 33 59 35 66",
  "M53 60 C 59 63 63 68 65 75", "M51 67 C 45 70 42 75 40 80",
];
const COLORS = ["#C75B30", "#4E5D2F", "#9DB05A", "#4E5D2F", "#9DB05A", "#F0B13A", "#C75B30"];

function RootO({ variant, delay, ink, animate }: { variant: 0 | 1; delay: number; ink: string; animate: boolean }) {
  const paths = variant === 0 ? ROOTS_A : ROOTS_B;
  return (
    <svg viewBox="0 0 100 100" aria-hidden style={{ display: "inline-block", width: "0.54em", height: "0.54em", margin: "0 0.01em", verticalAlign: "-0.015em", overflow: "visible" }}>
      {/* soil inside the O */}
      <circle cx="50" cy="51" r="36" fill="#F2E6D0" />
      {paths.map((d, k) => (
        <motion.path key={k} d={d} fill="none" stroke={COLORS[k]} strokeWidth={k === 0 ? 5.5 : 3.2} strokeLinecap="round"
          initial={animate ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ delay: delay + k * 0.12, duration: 0.9, ease: [0.6, 0, 0.3, 1] }} />
      ))}
      {/* the ring of the letter */}
      <ellipse cx="50" cy="51" rx="41" ry="43" fill="none" stroke={ink} strokeWidth="18" />
      {variant === 0 && (
        <motion.g initial={animate ? { scale: 0, opacity: 0 } : false} animate={{ scale: 1, opacity: 1 }} transition={{ delay: delay + 0.6, type: "spring", stiffness: 220, damping: 12 }} style={{ transformOrigin: "50px 9px" }}>
          <path d="M50 9 C 50 2 50 -4 50 -9" stroke="#4E5D2F" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M50 -6 C 40 -16 28 -14 24 -8 C 34 -3 44 -3 50 -6 Z" fill="#4E5D2F" />
          <path d="M50 -9 C 58 -22 72 -22 77 -15 C 67 -8 57 -7 50 -9 Z" fill="#9DB05A" />
        </motion.g>
      )}
    </svg>
  );
}

export function RootsWordmark({ size = 200, ink = "var(--color-ink)", animate = true, delay = 0.2, style, label = "Roots" }: { size?: number; ink?: string; animate?: boolean; delay?: number; style?: CSSProperties; label?: string }) {
  const piece = (k: number, content: React.ReactNode) => (
    <motion.span key={k} style={{ display: "inline-block" }}
      initial={animate ? { opacity: 0, y: size * 0.35, rotate: 8 } : false} animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay: delay + k * 0.08 }}>
      {content}
    </motion.span>
  );
  return (
    <span role="img" aria-label={label} className="h-display" style={{ display: "inline-flex", alignItems: "baseline", fontSize: size, lineHeight: 0.9, letterSpacing: "-0.03em", color: ink, whiteSpace: "nowrap", ...style }}>
      {piece(0, "R")}
      {piece(1, <RootO variant={0} delay={delay + 0.5} ink={ink} animate={animate} />)}
      {piece(2, <RootO variant={1} delay={delay + 0.7} ink={ink} animate={animate} />)}
      {piece(3, "t")}
      {piece(4, "s")}
    </span>
  );
}
