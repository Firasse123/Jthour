"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Abs, Bg, Head, Rise, RootPath, Text, type SlideProps } from "./common";

/* ---------------- Kiva vs Jthour: global → local ---------------- */
export function KivaSlide({ slide, step }: SlideProps) {
  const local = step >= 1;
  const pts = Array.from({ length: 14 }).map((_, k) => { const a = k * 2.399; const r = 60 + ((k * 37) % 160); return { x: 1110 + Math.cos(a) * r, y: 450 + Math.sin(a) * r * 0.9 }; });
  return (
    <Bg dark>
      <Head slide={slide} dark size={78} w={760} />
      <Abs x={150} y={290} w={620}>
        <AnimatePresence mode="wait">
          <motion.div key={String(local)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {!local ? (
              <>
                <div className="h-display" style={{ fontSize: 56, color: "var(--color-cream)" }}>Kiva: global.</div>
                <Text dark d={0} size={28} style={{ marginTop: 16 }}>Proved the model: ~2 million people lend at 0%, about 96% repaid. But you lend to a stranger far away.</Text>
              </>
            ) : (
              <>
                <div className="h-display" style={{ fontSize: 56, color: "var(--color-saffron)" }}>Jthour: local.</div>
                <Text dark d={0} size={28} style={{ marginTop: 16 }}>You fund your own town, in Arabic and French, with people from your region. Attachment is our advantage.</Text>
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <Rise d={0.6} style={{ font: "500 18px var(--font-sans)", color: "var(--color-dust)", marginTop: 20 }}>Kiva figures: kiva.org</Rise>
      </Abs>
      <motion.svg viewBox="0 0 1600 900" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <motion.g animate={{ scale: local ? 3.2 : 1, opacity: local ? 0 : 1 }} transition={{ duration: 1.1, ease: [0.6, 0, 0.3, 1] }} style={{ transformOrigin: "1110px 450px" }}>
          <circle cx={1110} cy={450} r={300} fill="#2E241D" stroke="#5A4A3C" strokeWidth={2} />
          {[-200, -100, 0, 100, 200].map((o) => <ellipse key={o} cx={1110} cy={450} rx={300 - Math.abs(o)} ry={300} fill="none" stroke="#4A3B2F" />)}
          {[-180, -60, 60, 180].map((o) => <line key={o} x1={1110 - Math.sqrt(300 ** 2 - o ** 2)} x2={1110 + Math.sqrt(300 ** 2 - o ** 2)} y1={450 + o} y2={450 + o} stroke="#4A3B2F" />)}
          {pts.map((p, k) => <g key={k}><line x1={1110} y1={150} x2={p.x} y2={p.y} stroke="#A99A82" strokeWidth={1} strokeDasharray="4 6" /><circle cx={p.x} cy={p.y} r={7} fill="#E8D3A8" /></g>)}
          <text x={1110} y={130} textAnchor="middle" fill="#E8D3A8" fontFamily="Inter" fontSize={20}>a lender somewhere</text>
        </motion.g>
        <AnimatePresence>
          {local && (
            <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.4 }} transition={{ duration: 0.9, delay: 0.3 }} style={{ transformOrigin: "1110px 450px" }}>
              <circle cx={1110} cy={450} r={300} fill="#3A2E25" />
              {[[980, 200, "Lyon"], [1240, 190, "Paris"], [880, 420, "Tunis"], [1340, 400, "Montréal"]].map(([x, y, n], k) => (
                <g key={String(n)}>
                  <RootPath d={`M${x} ${y} C ${x} ${Number(y) + 150}, 1110 380, 1110 560`} color={k % 2 ? "#9DB05A" : "#F0B13A"} w={4} delay={0.6 + k * 0.15} glow />
                  <circle cx={Number(x)} cy={Number(y)} r={10} fill="#FBF4E6" />
                  <text x={Number(x)} y={Number(y) - 18} textAnchor="middle" fill="#FBF4E6" fontFamily="Inter" fontWeight={600} fontSize={20}>{n}</text>
                </g>
              ))}
              <circle cx={1110} cy={570} r={22} fill="#C75B30" style={{ filter: "drop-shadow(0 0 14px #C75B30)" }} />
              <text x={1110} y={630} textAnchor="middle" fill="#F0B13A" fontFamily="Fraunces" fontWeight={900} fontSize={40}>Kasserine</text>
            </motion.g>
          )}
        </AnimatePresence>
      </motion.svg>
    </Bg>
  );
}

/* ---------------- Impact cards: one per Next ---------------- */
export function ImpactSlide({ slide, step }: SlideProps) {
  const d = slide.data as { items: { k: string; v: string }[] };
  const icons = ["M3 12h18M12 3v18", "M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0M4 21a8 8 0 0 1 16 0", "M12 3a5 5 0 0 1 0 10a5 5 0 0 1 0-10zM12 13v8M9 18h6", "M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H7"];
  return (
    <Bg dark>
      <Head slide={slide} dark size={84} w={1300} />
      <Abs x={150} y={310} w={1300} style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
        {d.items.map((it, k) => {
          const open = step > k;
          return (
            <motion.div key={it.k} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: open ? -10 : 0 }} transition={{ delay: open ? 0 : 0.3 + k * 0.12, type: "spring", stiffness: 120 }}
              style={{ borderRadius: 32, padding: 32, minHeight: 420, background: open ? "var(--color-saffron)" : "var(--color-soil2)", color: open ? "var(--color-ink)" : "var(--color-cream)", display: "flex", flexDirection: "column", transition: "background .4s,color .4s" }}>
              <svg width={70} height={70} viewBox="0 0 24 24" fill="none" stroke={open ? "#1E1A16" : "#F0B13A"} strokeWidth={1.6} strokeLinecap="round" aria-hidden><path d={icons[k]} /></svg>
              <div className="h-display" style={{ fontSize: 40, marginTop: 26, lineHeight: 1.05 }}>{it.k}</div>
              <AnimatePresence>{open && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ font: "600 26px/1.35 var(--font-sans)", marginTop: 18 }}>{it.v}</motion.p>}</AnimatePresence>
            </motion.div>
          );
        })}
      </Abs>
      <Rise d={1} style={{ position: "absolute", left: 150, top: 770, font: "600 28px var(--font-sans)", color: "var(--color-saffron)" }}>Every machine bought is a young person who doesn&apos;t have to leave.</Rise>
    </Bg>
  );
}

/* ---------------- Roadmap timeline ---------------- */
export function RoadmapSlide({ slide, step }: SlideProps) {
  const d = slide.data as { phases: { k: string; v: string }[] };
  const p = Math.min(step, d.phases.length - 1);
  const xs = [300, 800, 1300];
  return (
    <Bg>
      <Head slide={slide} size={92} />
      <svg viewBox="0 0 1600 900" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        <path d="M150 470 C 400 430, 600 510, 800 470 S 1200 430, 1450 470" fill="none" stroke="#E2D0AE" strokeWidth={14} strokeLinecap="round" />
        <motion.path d="M150 470 C 400 430, 600 510, 800 470 S 1200 430, 1450 470" fill="none" stroke="#C75B30" strokeWidth={14} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: (p + 1) / 3 }} transition={{ type: "spring", stiffness: 40 }} />
        {xs.map((x, k) => k <= p && <RootPath key={k} d={`M${x} 470 C ${x - 20} 540, ${x + 30} 600, ${x} 660`} color="#4E5D2F" w={5} dur={0.8} />)}
      </svg>
      {d.phases.map((ph, k) => (
        <motion.div key={ph.k} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.2 }}
          style={{ position: "absolute", left: xs[k] - 210, top: 340, width: 420, textAlign: "center" }}>
          <div style={{ font: "700 20px var(--font-sans)", color: k <= p ? "var(--color-terra)" : "var(--color-muted)" }}>Phase {k + 1}</div>
          <div className="h-display" style={{ fontSize: 48, color: "var(--color-ink)", marginTop: 4 }}>{ph.k}</div>
          <motion.span animate={{ scale: k === p ? 1.3 : 1, background: k <= p ? "#C75B30" : "#E2D0AE" }} style={{ display: "block", width: 44, height: 44, borderRadius: 99, margin: "18px auto 0", border: "6px solid var(--color-sand)" }} />
        </motion.div>
      ))}
      <Abs x={150} y={680} w={1300}>
        <AnimatePresence mode="wait">
          <motion.div key={p} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            style={{ marginLeft: xs[p] - 150 - 260, width: 520, background: "var(--color-ink)", color: "var(--color-cream)", borderRadius: 26, padding: "24px 30px", font: "600 26px/1.4 var(--font-sans)", textAlign: "center" }}>
            {d.phases[p].v}
          </motion.div>
        </AnimatePresence>
      </Abs>
    </Bg>
  );
}

