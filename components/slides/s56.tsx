"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Abs, Bg, Head, Restart, Rise, Text, fmt, type SlideProps } from "./common";

/* ---------------- Fragments to open ---------------- */
export function FragmentsSlide({ slide }: SlideProps) {
  const d = slide.data as { items: { k: string; v: string }[] };
  const [open, setOpen] = useState<boolean[]>(d.items.map(() => false));
  return (
    <Bg dark>
      <Head slide={slide} dark size={92} w={1200} />
      <Rise d={0.2} style={{ position: "absolute", left: 150, top: 290, font: "500 24px var(--font-sans)", color: "var(--color-dust)" }}>Open each reason.</Rise>
      <Abs x={150} y={350} w={1300} style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 30 }}>
        {d.items.map((it, k) => (
          <motion.button key={it.k} onClick={() => setOpen((o) => o.map((v, j) => (j === k ? !v : v)))} aria-expanded={open[k]}
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.15 }} whileHover={{ y: -8 }}
            style={{ textAlign: "left", border: 0, cursor: "pointer", borderRadius: 32, padding: 36, minHeight: 420, background: open[k] ? "var(--color-cream)" : "var(--color-soil2)", color: open[k] ? "var(--color-ink)" : "var(--color-cream)", outline: open[k] ? "none" : "2px dashed #5A4A3C", display: "flex", flexDirection: "column", transition: "background .4s, color .4s" }}>
            <motion.div animate={{ rotate: open[k] ? 45 : 0 }} style={{ width: 64, height: 64, borderRadius: 99, background: "var(--color-saffron)", color: "var(--color-ink)", display: "grid", placeItems: "center", fontSize: 40, fontWeight: 800 }}>+</motion.div>
            <div className="h-display" style={{ fontSize: 44, marginTop: 30, lineHeight: 1.05 }}>{it.k}</div>
            <AnimatePresence>
              {open[k] && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} style={{ font: "500 27px/1.4 var(--font-sans)", marginTop: 20 }}>{it.v}</motion.p>}
            </AnimatePresence>
          </motion.button>
        ))}
      </Abs>
      {open.some(Boolean) && <Restart dark onClick={() => setOpen(d.items.map(() => false))} style={{ bottom: 30 }} />}
    </Bg>
  );
}

/* ---------------- Myth or fact detector with room score ---------------- */
export function DetectorSlide({ slide }: SlideProps) {
  const d = slide.data as { items: { s: string; fact: boolean }[] };
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(boolean | null)[]>(d.items.map(() => null));
  const done = i >= d.items.length;
  const score = answers.filter((a, k) => a !== null && a === d.items[k].fact).length;
  const answer = (v: boolean) => {
    const a = [...answers]; a[i] = v; setAnswers(a);
    setTimeout(() => setI((x) => x + 1), 1300);
  };
  const cur = d.items[i];
  const given = answers[i];
  return (
    <Bg>
      <Head slide={slide} size={90} w={760} />
      <Abs x={150} y={320} w={560}>
        <Text size={28}>The room decides, the presenter clicks. Let&apos;s see your score.</Text>
        <Rise d={0.4} style={{ display: "flex", gap: 12, marginTop: 40 }}>
          {d.items.map((it, k) => {
            const a = answers[k];
            const ok = a !== null && a === it.fact;
            return <motion.span key={k} animate={{ scale: k === i ? 1.25 : 1 }} style={{ width: 54, height: 54, borderRadius: 16, display: "grid", placeItems: "center", font: "800 22px var(--font-sans)", background: a === null ? (k === i ? "var(--color-ink)" : "var(--color-sand2)") : ok ? "var(--color-olive)" : "var(--color-terra)", color: a === null && k !== i ? "var(--color-ink)" : "var(--color-cream)" }}>{a === null ? k + 1 : ok ? "✓" : "✗"}</motion.span>;
          })}
        </Rise>
        <Rise d={0.5} style={{ marginTop: 40 }}>
          <div style={{ font: "600 22px var(--font-sans)", color: "var(--color-muted)" }}>Room score</div>
          <div className="h-display" style={{ fontSize: 110, color: "var(--color-terra)" }}>{score}/{d.items.length}</div>
        </Rise>
      </Abs>
      <Abs x={820} y={130} w={660} h={680}>
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={i} initial={{ x: 200, opacity: 0, rotate: 6 }} animate={{ x: 0, opacity: 1, rotate: 0 }} exit={{ x: -300, opacity: 0, rotate: -10 }} transition={{ type: "spring", stiffness: 120, damping: 16 }}
              style={{ background: "#fff", borderRadius: 40, padding: 50, height: 560, display: "flex", flexDirection: "column", boxShadow: "0 40px 80px rgba(80,50,20,.2)" }}>
              <div style={{ font: "700 20px var(--font-sans)", color: "var(--color-terra)" }}>Statement {i + 1} of {d.items.length}</div>
              <div className="h-display" style={{ fontSize: 58, lineHeight: 1.08, marginTop: 24 }}>“{cur.s}”</div>
              <div style={{ marginTop: "auto", display: "flex", gap: 18 }}>
                {given === null ? (
                  <>
                    <button className="btn btn-terra" style={{ flex: 1, fontSize: 30, padding: 24 }} onClick={() => answer(false)}>Myth</button>
                    <button className="btn" style={{ flex: 1, fontSize: 30, padding: 24, background: "var(--color-olive)", color: "#fff" }} onClick={() => answer(true)}>Fact</button>
                  </>
                ) : (
                  <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ font: "800 34px var(--font-sans)", color: given === cur.fact ? "var(--color-olive)" : "var(--color-terra)" }}>
                    {given === cur.fact ? "✓ Correct" : "✗ Not quite"}: it&apos;s a {cur.fact ? "fact" : "myth"}.
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div key="end" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ background: "var(--color-ink)", color: "var(--color-cream)", borderRadius: 40, padding: 50, height: 560, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div className="h-display" style={{ fontSize: 150, color: "var(--color-saffron)" }}>{score}/{d.items.length}</div>
              <div style={{ font: "700 36px var(--font-sans)" }}>{score >= 4 ? "You'd trust Jthour. So would Sami." : "Trust needs explaining. That's our job."}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </Abs>
      {(i > 0 || given !== null) && <Restart onClick={() => { setI(0); setAnswers(d.items.map(() => null)); }} style={{ bottom: 30 }} />}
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
          <motion.div key={k} initial={{ opacity: 0, y: 60, rotate: k - 1 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + k * 0.2, type: "spring" }} whileHover={{ y: -8, rotate: 0 }}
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

/* ---------------- Who pays? choice ---------------- */
export function WhoPaysSlide({ slide }: SlideProps) {
  const [pick, setPick] = useState<null | "amira" | "partner">(null);
  const opts = [
    { id: "amira" as const, t: "Amira", s: "the borrower" },
    { id: "partner" as const, t: "The partner", s: "the microfinance institution" },
  ];
  return (
    <Bg>
      <Head slide={slide} size={110} w={1300} />
      <Rise d={0.2} style={{ position: "absolute", left: 150, top: 300, font: "600 30px var(--font-sans)", color: "var(--color-olive)" }}>Lenders earn 0%. Jthour earns a fee on every loan. Who pays it?</Rise>
      <Abs x={150} y={400} w={1300} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 34 }}>
        {opts.map((o) => {
          const right = o.id === "partner";
          const chosen = pick === o.id;
          return (
            <motion.button key={o.id} onClick={() => setPick(o.id)} whileHover={{ y: -8 }} whileTap={{ scale: 0.97 }}
              animate={chosen && !right ? { x: [0, -14, 14, -8, 8, 0] } : {}}
              style={{ border: 0, cursor: "pointer", borderRadius: 40, padding: 46, minHeight: 330, textAlign: "left", background: pick ? (right ? "var(--color-olive)" : chosen ? "var(--color-terra)" : "var(--color-sand2)") : "#fff", color: pick && (right || chosen) ? "var(--color-cream)" : "var(--color-ink)", boxShadow: "0 30px 60px rgba(80,50,20,.15)", transition: "background .4s" }}>
              <div className="h-display" style={{ fontSize: 76 }}>{o.t}</div>
              <div style={{ font: "500 26px var(--font-sans)", marginTop: 8, opacity: 0.8 }}>{o.s}</div>
              {pick && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ font: "700 26px/1.35 var(--font-sans)", marginTop: 30 }}>{right ? "✓ Yes. It gets zero-interest money through us and shares part of that saving." : "✗ No. Amira pays nothing extra: her rate actually goes down."}</motion.div>}
            </motion.button>
          );
        })}
      </Abs>
      {pick && <Restart onClick={() => setPick(null)} style={{ bottom: 30 }} />}
    </Bg>
  );
}

/* ---------------- Revenue streams step by step ---------------- */
export function RevenueSlide({ slide }: SlideProps) {
  const d = slide.data as { items: { n: string; k: string; v: string }[] };
  const [shown, setShown] = useState(1);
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
      <Rise d={0.4} style={{ position: "absolute", left: 150, top: 770, display: "flex", gap: 14 }}>
        {shown < d.items.length ? <button className="btn" style={{ background: "var(--color-saffron)", color: "var(--color-ink)" }} onClick={() => setShown((s) => s + 1)}>Reveal next stream →</button> : <span style={{ font: "700 28px var(--font-sans)", color: "var(--color-saffron)" }}>The more good we do, the more we earn.</span>}
      </Rise>
      {shown > 1 && <Restart dark onClick={() => setShown(1)} style={{ bottom: 40 }} />}
    </Bg>
  );
}

/* ---------------- Scenario with live slider ---------------- */
export function ScenarioSlide({ slide }: SlideProps) {
  const d = slide.data as { avgLoan: number; fee: number; subs: number; tipPerLoan: number; costs: number };
  const [loans, setLoans] = useState(1000);
  const feeRev = loans * d.avgLoan * d.fee, tips = loans * d.tipPerLoan, rev = feeRev + d.subs + tips, profit = rev - d.costs;
  const max = 260000;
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
        <label htmlFor="loans" style={{ font: "600 24px var(--font-sans)" }}>Loans funded per month</label>
        <div style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 14 }}>
          <input id="loans" type="range" min={200} max={2000} step={100} value={loans} onChange={(e) => setLoans(+e.target.value)} style={{ flex: 1, accentColor: "#C75B30", height: 40 }} />
          <span className="h-display" style={{ fontSize: 56, minWidth: 150, textAlign: "right" }}>{fmt(loans)}</span>
        </div>
        <div style={{ font: "500 20px var(--font-sans)", color: "var(--color-muted)", marginTop: 6 }}>× {fmt(d.avgLoan)} TND average · {d.fee * 100}% fee</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 34 }}>
          <div style={{ background: "#fff", borderRadius: 26, padding: 24 }}><small style={{ font: "600 18px var(--font-sans)", color: "var(--color-muted)" }}>Revenue / month</small><div className="h-display" style={{ fontSize: 50, marginTop: 6 }}>{fmt(rev / 1000)}k</div></div>
          <div style={{ background: profit >= 0 ? "var(--color-olive)" : "var(--color-terra)", color: "#fff", borderRadius: 26, padding: 24 }}><small style={{ font: "600 18px var(--font-sans)", opacity: 0.8 }}>Profit / month</small><div className="h-display" style={{ fontSize: 50, marginTop: 6 }}>{profit < 0 ? "−" : ""}{fmt(Math.abs(profit) / 1000)}k</div></div>
        </div>
        <div style={{ font: "600 18px var(--font-sans)", color: "var(--color-terra)", marginTop: 18 }}>Illustrative scenario in TND, not a forecast.</div>
      </Abs>
      <Abs x={860} y={230} w={620} h={520} style={{ display: "flex", alignItems: "flex-end", gap: 26, borderBottom: "3px solid var(--color-ink)", paddingBottom: 0 }}>
        {bars.map((b, k) => (
          <div key={b.k} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
            <motion.div layout style={{ font: "800 24px var(--font-sans)", marginBottom: 8 }}>{fmt(b.v / 1000)}k</motion.div>
            <motion.div initial={{ height: 0 }} animate={{ height: `${(b.v / max) * 82}%` }} transition={{ type: "spring", stiffness: 80, damping: 16, delay: k * 0.1 }}
              style={{ width: "100%", background: b.c, borderRadius: "18px 18px 0 0", backgroundImage: k === 3 ? "repeating-linear-gradient(45deg,rgba(255,255,255,.15) 0 10px,transparent 10px 20px)" : "none" }} />
            <div style={{ position: "absolute", bottom: -40, font: "600 19px var(--font-sans)" }} />
          </div>
        ))}
      </Abs>
      <Abs x={860} y={762} w={620} style={{ display: "flex", gap: 26 }}>
        {bars.map((b) => <div key={b.k} style={{ flex: 1, textAlign: "center", font: "600 19px var(--font-sans)" }}>{b.k}</div>)}
      </Abs>
      {loans !== 1000 && <Restart onClick={() => setLoans(1000)} style={{ bottom: 40, right: 70 }} />}
    </Bg>
  );
}
