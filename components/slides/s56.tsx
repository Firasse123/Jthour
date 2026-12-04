"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Abs, Bg, Head, Rise, fmt, useTween, type SlideProps } from "./common";

/* ---------------- Trust: one reason per Next ---------------- */
export function FragmentsSlide({ slide, step }: SlideProps) {
  const d = slide.data as { items: { k: string; v: string }[] };
  return (
    <Bg dark>
      <Head slide={slide} dark size={92} w={1200} />
      <Abs x={150} y={330} w={1300} style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 30 }}>
        {d.items.map((it, k) => {
          const open = step > k;
          return (
            <motion.div key={it.k} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.15 }}
              style={{ borderRadius: 32, padding: 36, minHeight: 440, background: open ? "var(--color-cream)" : "var(--color-soil2)", color: open ? "var(--color-ink)" : "var(--color-cream)", outline: open ? "none" : "2px dashed #5A4A3C", display: "flex", flexDirection: "column", transition: "background .5s, color .5s" }}>
              <motion.div animate={{ scale: open ? [1, 1.25, 1] : 1, background: open ? "#4E5D2F" : "#F0B13A" }} style={{ width: 64, height: 64, borderRadius: 99, color: open ? "#fff" : "var(--color-ink)", display: "grid", placeItems: "center", fontSize: 34, fontWeight: 800 }}>{open ? "✓" : k + 1}</motion.div>
              <div className="h-display" style={{ fontSize: 44, marginTop: 30, lineHeight: 1.05 }}>{it.k}</div>
              <AnimatePresence>
                {open && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} style={{ font: "500 27px/1.4 var(--font-sans)", marginTop: 20 }}>{it.v}</motion.p>}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </Abs>
    </Bg>
  );
}

/* ---------------- Survey (placeholders) ---------------- */
export function SurveySlide({ slide }: SlideProps) {
  const d = slide.data as { respondents: string; yes: string; worry: string };
  const cards = [{ n: d.respondents, l: "Tunisians abroad surveyed" }, { n: d.yes, l: "would lend to their region" }, { n: d.worry, l: "biggest worry, so we use licensed partners" }];
  return (
    <Bg dark>
      <Head slide={slide} dark size={110} />
      <Abs x={150} y={380} w={1300} style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 30 }}>
        {cards.map((c, k) => (
          <motion.div key={k} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + k * 0.2, type: "spring" }} whileHover={{ y: -8 }}
            style={{ background: k === 1 ? "var(--color-saffron)" : "var(--color-soil2)", color: k === 1 ? "var(--color-ink)" : "var(--color-cream)", borderRadius: 36, padding: 40, minHeight: 300 }}>
            <div className="h-display" style={{ fontSize: 110 }}>{c.n}</div>
            <div style={{ font: "600 28px/1.3 var(--font-sans)", marginTop: 20 }}>{c.l}</div>
          </motion.div>
        ))}
      </Abs>
      <Rise d={1.2} style={{ position: "absolute", left: 150, top: 760, font: "500 20px var(--font-sans)", color: "var(--color-dust)" }}>Replace [X] and [Y] in content/slides.ts with your real survey results, or hide this slide.</Rise>
    </Bg>
  );
}

/* ---------------- Who pays? Next reveals the partner ---------------- */
export function WhoPaysSlide({ slide, step }: SlideProps) {
  const shown = step >= 1;
  const opts = [
    { id: "amira", t: "Latifa", s: "the borrower", ok: false, a: "✗ Pays nothing extra: her rate actually goes down." },
    { id: "partner", t: "The partner", s: "the microfinance institution", ok: true, a: "✓ It gets zero-interest money through us and shares part of that saving." },
  ];
  return (
    <Bg>
      <Head slide={slide} size={110} w={1300} />
      <Rise d={0.2} style={{ position: "absolute", left: 150, top: 300, font: "600 30px var(--font-sans)", color: "var(--color-olive)" }}>Lenders earn 0%. Jthour earns a fee on every loan.</Rise>
      <Abs x={150} y={400} w={1300} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 34 }}>
        {opts.map((o, k) => (
          <motion.div key={o.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: shown && !o.ok ? 0.55 : 1, y: 0, scale: shown && o.ok ? 1.03 : 1 }} transition={{ delay: shown ? 0 : 0.3 + k * 0.15, type: "spring", stiffness: 120 }}
            style={{ borderRadius: 40, padding: 46, minHeight: 330, background: shown ? (o.ok ? "var(--color-olive)" : "var(--color-sand2)") : "#fff", color: shown && o.ok ? "var(--color-cream)" : "var(--color-ink)", boxShadow: "0 30px 60px rgba(80,50,20,.15)", transition: "background .5s" }}>
            <div className="h-display" style={{ fontSize: 76 }}>{o.t}</div>
            <div style={{ font: "500 26px var(--font-sans)", marginTop: 8, opacity: 0.8 }}>{o.s}</div>
            <AnimatePresence>{shown && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ font: "700 26px/1.35 var(--font-sans)", marginTop: 30 }}>{o.a}</motion.div>}</AnimatePresence>
          </motion.div>
        ))}
      </Abs>
    </Bg>
  );
}

/* ---------------- Revenue streams: one per Next ---------------- */
export function RevenueSlide({ slide, step }: SlideProps) {
  const d = slide.data as { items: { n: string; k: string; v: string }[] };
  const shown = 1 + step;
  return (
    <Bg dark>
      <Head slide={slide} dark size={92} w={1200} />
      <Abs x={150} y={320} w={1300} style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 30 }}>
        {d.items.map((it, k) => (
          <motion.div key={it.k} initial={false} animate={{ opacity: k < shown ? 1 : 0.15, y: k < shown ? 0 : 30, filter: k < shown ? "blur(0px)" : "blur(6px)" }} transition={{ type: "spring", stiffness: 100 }}
            style={{ background: k === 0 ? "var(--color-terra)" : "var(--color-soil2)", color: "var(--color-cream)", borderRadius: 36, padding: 40, minHeight: 400 }}>
            <div style={{ font: "700 20px var(--font-sans)", opacity: 0.8 }}>Stream {k + 1}</div>
            <div className="h-display" style={{ fontSize: 86, color: k === 0 ? "var(--color-cream)" : "var(--color-saffron)", marginTop: 14 }}>{it.n}</div>
            <div className="h-display" style={{ fontSize: 40, marginTop: 10 }}>{it.k}</div>
            <div style={{ font: "500 25px/1.4 var(--font-sans)", marginTop: 16, color: "#E8DCC4" }}>{it.v}</div>
          </motion.div>
        ))}
      </Abs>
      <AnimatePresence>{shown >= d.items.length && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ position: "absolute", left: 150, top: 770, font: "700 30px var(--font-sans)", color: "var(--color-saffron)" }}>The more good we do, the more we earn.</motion.div>}</AnimatePresence>
    </Bg>
  );
}

/* ---------------- Scenario: Next grows to 1,000 loans/month ---------------- */
export function ScenarioSlide({ slide, step }: SlideProps) {
  const d = slide.data as { avgLoan: number; fee: number; subs: number; tipPerLoan: number; costs: number };
  const loans = useTween(step >= 1 ? 1000 : 200, 2);
  const feeRev = loans * d.avgLoan * d.fee, tips = loans * d.tipPerLoan, rev = feeRev + d.subs + tips, profit = rev - d.costs;
  const max = 160000;
  const bars = [
    { k: "Platform fee", v: feeRev, c: "#C75B30" },
    { k: "Subscriptions", v: d.subs, c: "#F0B13A" },
    { k: "Tips", v: tips, c: "#9DB05A" },
    { k: "Costs", v: d.costs, c: "#6B5F52" },
  ];
  return (
    <Bg>
      <Head slide={slide} size={70} w={1100} />
      <Abs x={150} y={270} w={600}>
        <div style={{ font: "600 24px var(--font-sans)" }}>Loans funded per month</div>
        <div style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 14 }}>
          <div style={{ flex: 1, height: 12, borderRadius: 99, background: "var(--color-sand2)", position: "relative" }} aria-hidden>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${((loans - 200) / 1800) * 100}%`, background: "#C75B30", borderRadius: 99 }} />
            <div style={{ position: "absolute", top: -12, left: `calc(${((loans - 200) / 1800) * 100}% - 18px)`, width: 36, height: 36, borderRadius: 99, background: "#C75B30" }} />
          </div>
          <span className="h-display" style={{ fontSize: 56, minWidth: 150, textAlign: "right" }}>{fmt(loans)}</span>
        </div>
        <div style={{ font: "500 20px var(--font-sans)", color: "var(--color-muted)", marginTop: 6 }}>× {fmt(d.avgLoan)} TND average · {d.fee * 100}% fee</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 34 }}>
          <div style={{ background: "#fff", borderRadius: 26, padding: 24 }}><small style={{ font: "600 18px var(--font-sans)", color: "var(--color-muted)" }}>Revenue / month</small><div className="h-display" style={{ fontSize: 50, marginTop: 6 }}>{fmt(rev / 1000)}k</div></div>
          <div style={{ background: profit >= 0 ? "var(--color-olive)" : "var(--color-terra)", color: "#fff", borderRadius: 26, padding: 24, transition: "background .4s" }}><small style={{ font: "600 18px var(--font-sans)", opacity: 0.8 }}>Profit / month</small><div className="h-display" style={{ fontSize: 50, marginTop: 6 }}>{profit < 0 ? "−" : ""}{fmt(Math.abs(profit) / 1000)}k</div></div>
        </div>
        <div style={{ font: "600 18px var(--font-sans)", color: "var(--color-terra)", marginTop: 18 }}>Illustrative scenario in TND, not a forecast.</div>
      </Abs>
      <Abs x={860} y={230} w={620} h={520} style={{ display: "flex", alignItems: "flex-end", gap: 26, borderBottom: "3px solid var(--color-ink)" }}>
        {bars.map((b) => (
          <div key={b.k} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
            <div style={{ font: "800 24px var(--font-sans)", marginBottom: 8 }}>{fmt(b.v / 1000)}k</div>
            <div style={{ width: "100%", height: `${(b.v / max) * 85}%`, background: b.c, borderRadius: "18px 18px 0 0", backgroundImage: b.k === "Costs" ? "repeating-linear-gradient(45deg,rgba(255,255,255,.15) 0 10px,transparent 10px 20px)" : "none" }} />
          </div>
        ))}
      </Abs>
      <Abs x={860} y={762} w={620} style={{ display: "flex", gap: 26 }}>
        {bars.map((b) => <div key={b.k} style={{ flex: 1, textAlign: "center", font: "600 19px var(--font-sans)" }}>{b.k}</div>)}
      </Abs>
    </Bg>
  );
}
