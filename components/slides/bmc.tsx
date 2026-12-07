"use client";
import { motion } from "framer-motion";
import { meta } from "@/content/slides";
import { Bg, Head, SPEAKER_COLOR, SPEAKER_TINT, type SlideProps } from "./common";

type BMC = Record<"partners" | "activities" | "resources" | "value" | "relationships" | "channels" | "segments" | "costs" | "revenue", string[]>;

/* Business Model Canvas. Next #1: customers & value · Next #2: how we deliver · Next #3: the money */
const BLOCKS: { key: keyof BMC; title: string; col: string; row: string; group: number; accent?: boolean }[] = [
  { key: "partners", title: "Key partners", col: "1", row: "1 / 3", group: 2 },
  { key: "activities", title: "Key activities", col: "2", row: "1", group: 2 },
  { key: "resources", title: "Key resources", col: "2", row: "2", group: 2 },
  { key: "value", title: "Value propositions", col: "3", row: "1 / 3", group: 1, accent: true },
  { key: "relationships", title: "Customer relationships", col: "4", row: "1", group: 1 },
  { key: "channels", title: "Channels", col: "4", row: "2", group: 1 },
  { key: "segments", title: "Customer segments", col: "5", row: "1 / 3", group: 1 },
  { key: "costs", title: "Cost structure", col: "1 / 3", row: "3", group: 3 },
  { key: "revenue", title: "Revenue streams", col: "3 / 6", row: "3", group: 3, accent: true },
];

export function BmcSlide({ slide, step }: SlideProps) {
  const d = slide.data as BMC;
  return (
    <Bg>
      <Head slide={slide} size={54} w={1300} y={40} />
      <div style={{ position: "absolute", left: 90, right: 60, top: 175, bottom: 40, display: "grid", gridTemplateColumns: "repeat(5, minmax(0,1fr))", gridTemplateRows: "1fr 1fr 0.85fr", gap: 12 }}>
        {BLOCKS.map((b, k) => {
          const on = step >= b.group;
          return (
            <motion.section key={b.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + k * 0.05 }}
              style={{ gridColumn: b.col, gridRow: b.row, borderRadius: 20, padding: "14px 16px", overflow: "hidden", display: "flex", flexDirection: "column",
                background: on ? (b.accent ? "var(--color-terra)" : "#fff") : "rgba(255,255,255,.45)", color: on && b.accent ? "var(--color-cream)" : "var(--color-ink)",
                border: on ? "2px solid transparent" : "2px dashed #D9C6A3", transition: "background .5s, color .5s, border .5s" }}>
              <h3 style={{ margin: 0, font: "800 19px var(--font-sans)", color: on ? (b.accent ? "var(--color-cream)" : "var(--color-terra)") : "var(--color-muted)" }}>{b.title}</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0", display: "grid", gap: 6, alignContent: "start" }}>
                {d[b.key].map((it, j) => (
                  <motion.li key={it} initial={false} animate={{ opacity: on ? 1 : 0, x: on ? 0 : -10 }} transition={{ delay: on ? j * 0.08 : 0 }}
                    style={{ font: "500 16.5px/1.3 var(--font-sans)", paddingLeft: 14, position: "relative" }}>
                    <span style={{ position: "absolute", left: 0, top: 8, width: 6, height: 6, borderRadius: 99, background: b.accent ? "var(--color-saffron)" : "var(--color-olive)" }} />
                    {it}
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          );
        })}
      </div>
    </Bg>
  );
}

/* The team: one card per member, coloured like their part of the pitch */
export function TeamSlide({ slide }: SlideProps) {
  const d = slide.data as { members: { name: string; role: string; tasks: string[] }[] };
  return (
    <Bg dark>
      <Head slide={slide} dark size={80} w={1300} chip="Our team" />
      <div style={{ position: "absolute", left: 150, right: 120, top: 300, display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 30 }}>
        {d.members.map((m, k) => {
          const first = m.name.split(" ")[0];
          const c = SPEAKER_COLOR[first] ?? "#C75B30", t = SPEAKER_TINT[first] ?? "#F0997B";
          const initials = m.name.split(" ").map((w) => w[0]).join("");
          return (
            <motion.article key={m.name} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + k * 0.25, type: "spring", stiffness: 110, damping: 15 }}
              style={{ background: "var(--color-soil2)", borderRadius: 34, padding: "34px 32px", border: `2px solid ${c}`, boxShadow: `0 0 50px ${c}33`, minHeight: 470 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div style={{ width: 84, height: 84, borderRadius: 99, background: c, display: "grid", placeItems: "center", font: "900 34px var(--font-display)", color: "var(--color-ink)", flex: "none" }}>{initials}</div>
                <div style={{ minWidth: 0 }}>
                  <div className="h-display" style={{ fontSize: 40, color: "var(--color-cream)", lineHeight: 1 }}>{m.name.split(" ")[0]}</div>
                  <div style={{ font: "600 22px var(--font-sans)", color: t, marginTop: 4 }}>{m.name.split(" ").slice(1).join(" ")}</div>
                </div>
              </div>
              <div style={{ display: "inline-block", marginTop: 26, background: c, color: "var(--color-ink)", borderRadius: 999, padding: "8px 18px", font: "800 22px var(--font-sans)" }}>{m.role}</div>
              <ul style={{ listStyle: "none", padding: 0, margin: "24px 0 0", display: "grid", gap: 14 }}>
                {m.tasks.map((tk, j) => (
                  <motion.li key={tk} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + k * 0.25 + j * 0.12 }}
                    style={{ font: "500 24px/1.35 var(--font-sans)", color: "#E8DCC4", display: "flex", gap: 12 }}>
                    <span style={{ color: t, fontWeight: 800 }}>✓</span>{tk}
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
      <span hidden>{meta.name}</span>
    </Bg>
  );
}
