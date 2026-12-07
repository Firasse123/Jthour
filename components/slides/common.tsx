"use client";
import { motion, animate, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { sections, type Slide } from "@/content/slides";

export type SlideProps = { slide: Slide; step: number };

/** One colour per presenter, used on the title, plan, team slide and overview. */
export const SPEAKER_COLOR: Record<string, string> = { Firas: "#C75B30", Aziz: "#F0B13A", Youssef: "#9DB05A" };
export const SPEAKER_TINT: Record<string, string> = { Firas: "#F0997B", Aziz: "#F6C46A", Youssef: "#C0D27E" };

/** Fade + rise + unblur on slide entry. */
export function Rise({ children, d = 0, style, className }: { children: ReactNode; d?: number; style?: CSSProperties; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.9, delay: d, ease: [0.2, 0.8, 0.2, 1] }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Abs({ x, y, w, h, children, style }: { x: number; y: number; w?: number; h?: number; children: ReactNode; style?: CSSProperties }) {
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>{children}</div>;
}

/** Section chip + big title. */
export function Head({ slide, dark = false, x = 150, y = 90, size = 96, w = 1000, chip }: { slide: Slide; dark?: boolean; x?: number; y?: number; size?: number; w?: number; chip?: string }) {
  const sec = sections.find((s) => s.n === slide.section);
  const label = chip ?? (sec ? `${String(sec.n).padStart(2, "0")} · ${sec.title}` : "");
  return (
    <Abs x={x} y={y} w={w}>
      {label && (
        <Rise>
          <span className="chip" style={{ background: dark ? "var(--color-saffron)" : "var(--color-terra)", color: dark ? "var(--color-ink)" : "var(--color-cream)" }}>{label}</span>
        </Rise>
      )}
      <Rise d={0.1}>
        <h2 className="h-display" style={{ fontSize: size, marginTop: 22, color: dark ? "var(--color-cream)" : "var(--color-ink)" }}>{slide.title}</h2>
      </Rise>
    </Abs>
  );
}

export function Text({ children, dark = false, d = 0.3, size = 32, style }: { children: ReactNode; dark?: boolean; d?: number; size?: number; style?: CSSProperties }) {
  return (
    <Rise d={d}>
      <p style={{ fontSize: size, lineHeight: 1.4, fontWeight: 500, color: dark ? "#E8DCC4" : "var(--color-ink)", margin: 0, ...style }}>{children}</p>
    </Rise>
  );
}

export function Restart({ onClick, dark = false, style }: { onClick: () => void; dark?: boolean; style?: CSSProperties }) {
  return (
    <button className="btn btn-ghost restart" onClick={onClick} style={{ color: dark ? "var(--color-sand)" : "var(--color-ink)", ...style }} aria-label="Restart this interaction">
      ↺ Restart
    </button>
  );
}

/** Smoothly animates a number toward `to` whenever it changes. */
export function useTween(to: number, duration = 1.2) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(to);
  const cur = useRef(to);
  useEffect(() => {
    if (reduce) { cur.current = to; setV(to); return; }
    const c = animate(cur.current, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => { cur.current = x; setV(x); } });
    return () => c.stop();
  }, [to, duration, reduce]);
  return v;
}

/** Animated count-up that starts when the slide mounts. */
export function useCount(to: number, duration = 1.8, delay = 0.3) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (reduce) { setV(to); return; }
    const c = animate(0, to, { duration, delay, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [to, duration, delay, reduce]);
  return v;
}
export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export function Bg({ dark, children }: { dark?: boolean; children?: ReactNode }) {
  return <div style={{ position: "absolute", inset: 0, background: dark ? "var(--color-soil)" : "var(--color-sand)" }}>{children}</div>;
}

/** Hand-drawn root path that draws itself. */
export function RootPath({ d, color = "var(--color-terra)", w = 5, delay = 0, dur = 1.4, glow = false }: { d: string; color?: string; w?: number; delay?: number; dur?: number; glow?: boolean }) {
  return (
    <motion.path
      d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round"
      style={glow ? { filter: `drop-shadow(0 0 6px ${color})` } : undefined}
      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
      transition={{ duration: dur, delay, ease: [0.6, 0, 0.3, 1] }}
    />
  );
}

export function ImageSlot({ label, style }: { label: string; style?: CSSProperties }) {
  return (
    <div style={{ borderRadius: 28, background: "repeating-linear-gradient(135deg,#E6D3B0 0 18px,#EBDBBD 18px 36px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "var(--color-muted)", font: "600 20px var(--font-sans)", textAlign: "center", padding: 20, ...style }}>
      <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-8 8" /></svg>
      <span style={{ marginTop: 10 }}>Image to add</span>
      <span style={{ font: "500 16px var(--font-sans)", marginTop: 4 }}>{label}</span>
    </div>
  );
}

/**
 * Auto-play timeline: runs each [delayMs, action] when the slide appears,
 * so the presenter only has to press Next. Changing `run` (e.g. on Restart) replays it.
 * Call the returned function to stop the remaining steps (when the presenter takes over).
 */
export function useAutoplay(steps: [number, () => void][], run = 0) {
  const on = useRef(true);
  const ref = useRef(steps);
  ref.current = steps;
  useEffect(() => {
    on.current = true;
    const ts = ref.current.map(([t], k) => setTimeout(() => { if (on.current) ref.current[k][1](); }, t));
    return () => ts.forEach(clearTimeout);
  }, [run]);
  return () => { on.current = false; };
}
