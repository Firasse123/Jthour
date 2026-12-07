/**
 * ALL the presentation content lives in this file.
 * Edit titles, texts, notes ("say now"), quiz questions and interaction data here.
 * Each slide has a `kind` that picks the visual component in components/slides.
 * Keep each slide under ~40 words on screen.
 */

export type Speaker = "Firas" | "Aziz" | "Youssef";

export type Slide = {
  id: string;
  kind: string;
  section: number; // 0 = opening, 1..8 = sections, 9 = closing
  speaker: Speaker;
  title: string;
  text?: string;
  data?: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  notes: string; // "Say now" shown on the presenter phone
  steps?: number; // how many extra "Next" presses play animations on this slide before moving on
};

export const meta = {
  name: "Jthour",
  arabic: "جذور",
  tagline: "Invest in your roots.",
  kicker: "Community microlending · Tunisia",
  presenters: ["Firas Guizani", "Aziz Kchaou", "Youssef Gargouri"],
  roles: ["The story & the problem", "Tunisians abroad & the solution", "Business model & impact"],
};

export const sections = [
  { n: 1, title: "Latifa", summary: "A seamstress the bank turned away.", speaker: "Firas" },
  { n: 2, title: "The problem", summary: "Banks ignore the interior. Microloans cost ~25%.", speaker: "Firas" },
  { n: 3, title: "The paradox of Tunisians abroad", summary: "~9 billion TND a year, mostly spent on consumption.", speaker: "Aziz" },
  { n: 4, title: "The solution", summary: "Jthour: lend to your hometown, at zero interest.", speaker: "Aziz" },
  { n: 5, title: "Trust", summary: "Licensed partners, full transparency.", speaker: "Aziz" },
  { n: 6, title: "Business model", summary: "Lenders earn 0. Jthour earns a fee on every loan.", speaker: "Youssef" },
  { n: 7, title: "Competition", summary: "Why not Kiva? Local identity.", speaker: "Youssef" },
  { n: 8, title: "Impact & roadmap", summary: "Jobs where they are needed most.", speaker: "Youssef" },
] as const;

export const slides: Slide[] = [
  /* ---------------- OPENING ---------------- */
  {
    id: "title", kind: "title", section: 0, speaker: "Firas", title: "Jthour",
    notes: "Good morning everyone. I'm Firas, and these are Aziz and Youssef. Today we want to talk about money, about distance, and about the place you come from.",
  },
  {
    id: "plan", kind: "plan", section: 0, speaker: "Firas", title: "8 roots, one story.",
    notes: "Our pitch has eight parts. I'll take you through Latifa's story and the problem. Aziz will show you the paradox of Tunisians abroad, our solution and why people can trust it. Then Youssef covers the business model, competition and impact.",
  },

  /* ---------------- 1 · LATIFA ---------------- */
  {
    id: "amira", steps: 2, kind: "amira", section: 1, speaker: "Firas", title: "Meet Latifa.",
    text: "34. Seamstress in Kasserine. One old machine that breaks down every two weeks.",
    notes: "Let me start with someone. Imagine Latifa. She's 34 and lives in Kasserine. Wedding dresses, school uniforms, curtains. (Next: the machine starts sewing, then breaks.) Her old machine breaks down every two weeks. (Next: she gets 3,000 TND, the new machine sews twice as fast.)",
  },
  {
    id: "need", kind: "need", section: 1, speaker: "Firas", title: "3,000 TND. That's it.",
    data: { amount: 3000, items: ["A professional machine", "Double her output", "Hire one young woman from her street"] },
    notes: "With 3,000 dinars she could buy a professional machine, double her output and maybe hire a young woman from her street. Three thousand dinars. That's it.",
  },
  {
    id: "bank", steps: 1, kind: "bank", section: 1, speaker: "Firas", title: "So she goes to the bank.",
    data: { checks: ["Salary slip", "Guarantee", "Collateral"] },
    notes: "So she goes to the bank. The bank asks for a salary slip, a guarantee and collateral. She has none of them. (Next: the stamp.) The answer is no.",
  },

  /* ---------------- 2 · THE PROBLEM ---------------- */
  {
    id: "map", kind: "map", section: 2, speaker: "Firas", title: "Latifa is not an exception.",
    text: "Skills, ideas, the will to work. What's missing is capital.",
    notes: "Latifa's story isn't rare. It's the norm in our interior regions: Kasserine, Siliana, Sidi Bouzid, Kairouan, Tataouine. People there have skills and ideas. What they don't have is access to capital.",
  },
  {
    id: "mfi", kind: "bignumber", section: 2, speaker: "Firas", title: "“But microfinance exists.”",
    data: { value: 800000, suffix: "+", label: "Tunisians have a microloan today", source: "ACM, 2025" },
    notes: "Some of you will say: but microfinance exists. You're right. More than 800,000 Tunisians have a microloan today. But there are two problems.",
  },
  {
    id: "rate", steps: 1, kind: "gauge", section: 2, speaker: "Firas", title: "Two problems.",
    data: { value: 25 },
    notes: "But there are two problems. First, it's expensive: the average effective rate is around 25%. (Next: second problem.) Second, institutions are limited by their own capital: they borrow at high cost, and that cost ends up with the borrower. Aziz will now show you where the money actually is.",
  },

  /* ---------------- 3 · THE PARADOX OF TUNISIANS ABROAD ---------------- */
  {
    id: "remit", kind: "remittances", section: 3, speaker: "Aziz", title: "Now, the paradox.",
    data: { value: 9, unit: "billion TND", label: "sent home by Tunisians abroad in 2025", gdp: 7 },
    notes: "Thank you, Firas. Now here's the paradox. In 2025, Tunisians living abroad sent almost 9 billion dinars back home. More than 7% of our GDP. So the money exists, and it's already flowing toward these regions.",
  },
  {
    id: "where", steps: 1, kind: "where", section: 3, speaker: "Aziz", title: "Where does it go?",
    data: { today: ["Family support", "Building a house", "Summer holidays"], missing: ["Workshops", "Machines", "Local jobs"] },
    notes: "But where does it go? Mostly to consumption: family support, building a house, the summer holidays. It's love, but it's not investment. (Next: what's missing.) It doesn't create jobs.",
  },
  {
    id: "onepct", steps: 1, kind: "onepercent", section: 3, speaker: "Aziz", title: "What if just 1%…",
    data: { total: 9000000000, avgLoan: 3000 },
    notes: "Imagine if just 1% of that money were lent to entrepreneurs like Latifa. (Next: the slider moves to 1%.) That's 90 million dinars a year, enough for about 30,000 small businesses. The capital is already being sent home. It's just going to the wrong place.",
  },
  {
    id: "attach", kind: "attachment", section: 3, speaker: "Aziz", title: "“Where are you from?”",
    text: "Not “Tunisia”. Siliana. Gafsa. My grandfather's village near Béja.",
    notes: "And there's one thing no spreadsheet measures: attachment. Ask a Tunisian engineer in Paris where they're from, they'll say Siliana, or their grandfather's village near Béja. People want to help their region. They just don't have a way they trust.",
  },

  /* ---------------- 4 · SOLUTION ---------------- */
  {
    id: "logo", kind: "logo", section: 4, speaker: "Aziz", title: "Jthour",
    text: "A community microlending platform. Anyone, in Tunisia or abroad, lends small amounts to entrepreneurs in the region they care about, through licensed microfinance partners.",
    notes: "That's why we built Jthour, which means roots in Arabic. Anyone, in Tunisia or abroad, can lend small amounts to real entrepreneurs in their hometown, through licensed microfinance partners.",
  },
  {
    id: "actors", steps: 3, kind: "flipcards", section: 4, speaker: "Aziz", title: "Three actors.",
    data: { cards: [
      { front: "The entrepreneur", who: "Latifa", back: "Goes to her local branch as usual. The loan officer creates her profile on Jthour." },
      { front: "The lender", who: "Sami, Lyon", back: "Family from Kasserine. Picks his region and lends 50 €." },
      { front: "The partner", who: "Licensed microfinance", back: "Checks the project, gives the loan, collects repayments." },
    ] },
    notes: "Three actors. (Next) Latifa goes to her local branch; the loan officer creates her Jthour profile. (Next) Sami is a developer in Lyon, his family is from Kasserine: he lends 50 euros. (Next) And the licensed partner checks the project, gives the loan, collects repayments.",
  },
  {
    id: "phone", steps: 1, kind: "phone", section: 4, speaker: "Aziz", title: "Your region, in your pocket.",
    data: { region: "Kasserine", name: "Latifa", job: "Seamstress", goal: 3000, step: 150 },
    notes: "This is what makes us different. On Jthour you see your region: who was funded, how many jobs were created, who is waiting right now. (Next: lenders from Kasserine fund Latifa.) Dozens of people each lend a little, and together they fund the machine.",
  },
  {
    id: "flow", steps: 4, kind: "flow", section: 4, speaker: "Aziz", title: "How the money flows.",
    data: { steps: ["Sami lends 50 € on Jthour", "The partner gives Latifa her loan", "Latifa repays every month", "Sami gets his money back", "He lends it again"] },
    notes: "Step by step: Sami lends 50 euros. (Next) The partner gives Latifa her loan. (Next) She repays monthly. (Next) Sami gets his money back. (Next) And he can lend it again. Sami doesn't donate. He lends. His 50 euros can help three, four, five entrepreneurs.",
  },
  {
    id: "zero", steps: 1, kind: "rateswitch", section: 4, speaker: "Aziz", title: "Zero interest → a cheaper loan.",
    notes: "Now the key part: Sami lends at zero interest. For the partner, that's money that costs almost nothing. (Next) In exchange, partners commit to a lower rate on every Jthour loan. Latifa doesn't just get the loan; she gets a cheaper one. Now, why would people trust it?",
  },

  /* ---------------- 5 · TRUST ---------------- */
  {
    id: "trust", steps: 3, kind: "fragments", section: 5, speaker: "Aziz", title: "Why would Sami trust us?",
    data: { items: [
      { k: "We never pick borrowers", v: "Licensed, regulated partners do the checking, as they already do for 800,000 clients." },
      { k: "Full transparency", v: "Sami sees every repayment in real time." },
      { k: "News from the field", v: "When the machine arrives, Sami gets a photo and a message from Latifa." },
    ] },
    notes: "The first question anyone asks: why trust an app with your money? Three reasons. (Next) We never pick borrowers: licensed partners do. (Next) Full transparency: every repayment in real time. (Next) News from the field: a photo when the machine arrives. It isn't a donation that disappears. It's a relationship. Youssef will now show you how Jthour becomes a real business.",
  },

  /* ---------------- 6 · BUSINESS MODEL ---------------- */
  {
    id: "bmc", steps: 3, kind: "bmc", section: 6, speaker: "Youssef", title: "Business Model Canvas",
    data: {
      partners: ["Licensed microfinance institutions (e.g. Enda Tamweel)", "Payment providers", "Associations of Tunisians abroad"],
      activities: ["Run the platform and app", "Onboard partners and profiles", "Grow the lender community", "Impact reporting"],
      resources: ["Tech platform (web + app)", "Partner network", "Trust and brand", "Our team"],
      value: ["Lenders: invest in your hometown, get your money back, see everything", "Entrepreneurs: cheaper loans, more funding", "Partners: 0% capital, new clients"],
      relationships: ["Photos and news from the field", "Region communities", "Self-service app"],
      channels: ["Mobile app and website", "Facebook groups and associations abroad", "Partner branches", "Summer return season"],
      segments: ["Tunisians abroad (lenders)", "Tunisians at home who care about a region", "Micro-entrepreneurs in interior regions", "Microfinance institutions"],
      costs: ["Tech development and servers", "Team", "Marketing to Tunisians abroad", "Payment fees and compliance"],
      revenue: ["~4% platform fee per loan, paid by the partner", "Partner subscriptions", "Optional lender tips", "Later: CSR impact packages"],
    },
    notes: "Thank you, Aziz. Here is our whole business on one page. (Next) Who we serve and what we offer: Tunisians abroad who want to invest in their hometown, entrepreneurs who need cheaper loans, and partners who need cheap capital. (Next) How we deliver: licensed microfinance partners, our platform, and a community of lenders. (Next) And the money: our costs stay light, and we earn a fee on every loan, plus subscriptions and tips.",
  },
  {
    id: "whopays", steps: 1, kind: "whopays", section: 6, speaker: "Youssef", title: "Who pays our fee?",
    notes: "So, money. Lenders don't earn interest, but Jthour earns a fee on every loan. So who pays it? (Next) The partner, not Latifa: it gets zero-interest money through us and shares part of that saving. The more good we do, the more we earn.",
  },
  {
    id: "revenue", steps: 2, kind: "revenue", section: 6, speaker: "Youssef", title: "Three revenue streams.",
    data: { items: [
      { n: "~4%", k: "Platform fee", v: "On each loan, paid by the partner from the money it saves." },
      { n: "Yearly", k: "Partner subscriptions", v: "Dashboard to publish profiles and track each region." },
      { n: "Optional", k: "Lender tips", v: "A small voluntary contribution when lending." },
    ] },
    notes: "Three streams. One: about 4% on each loan, paid by the partner. (Next) Two: yearly subscriptions for our partner dashboard. (Next) Three: optional tips from lenders.",
  },
  {
    id: "scenario", steps: 1, kind: "scenario", section: 6, speaker: "Youssef", title: "A simple year-2 scenario.",
    data: { avgLoan: 3000, fee: 0.04, subs: 10000, tipPerLoan: 10, costs: 70000 },
    notes: "Year two scenario. (Next: the numbers grow.) 1,000 loans a month at 3,000 dinars. A 4% fee gives about 120,000 dinars, plus subscriptions and tips: around 140,000 a month. Costs stay near 70,000 because we don't lend, check or collect. We're the bridge. These are illustrative numbers.",
  },

  /* ---------------- 7 · COMPETITION ---------------- */
  {
    id: "kiva", steps: 1, kind: "kiva", section: 7, speaker: "Youssef", title: "“Isn't this Kiva?”",
    notes: "Some of you are thinking: isn't this Kiva? Kiva proved the model: almost two million people lend at zero interest, about 96% of loans are repaid. But it's global: you lend to a stranger. (Next: zoom into Kasserine.) Jthour is local: your own town, in Arabic and French. Attachment is our advantage.",
  },

  /* ---------------- 8 · IMPACT & ROADMAP ---------------- */
  {
    id: "impact", steps: 4, kind: "impact", section: 8, speaker: "Youssef", title: "How we measure impact.",
    data: { items: [
      { k: "Money to the interior", v: "Dinars that reach interior regions." },
      { k: "Jobs", v: "Jobs created or kept." },
      { k: "Women funded", v: "Share of women entrepreneurs." },
      { k: "Interest saved", v: "What each borrower saves." },
    ] },
    notes: "We measure four numbers. (Next) Money reaching interior regions. (Next) Jobs created or kept. (Next) The share of women funded. (Next) The interest each borrower saves. Every machine bought is a young person who doesn't have to leave.",
  },
  {
    id: "roadmap", steps: 2, kind: "roadmap", section: 8, speaker: "Youssef", title: "Roadmap.",
    data: { phases: [
      { k: "Pilot", v: "1 partner · Kasserine and Siliana · 100 entrepreneurs" },
      { k: "Growth", v: "All interior governorates · Tunisians in France, Italy, Germany, Canada" },
      { k: "Expansion", v: "More partners · cooperative loans · companies funding whole regions" },
    ] },
    notes: "Three phases. Pilot: one partner, Kasserine and Siliana, 100 entrepreneurs. (Next) Growth: all interior governorates and Tunisian communities abroad. (Next) Expansion: more partners, group loans, and companies funding whole regions through CSR.",
  },

  /* ---------------- CLOSING ---------------- */
  {
    id: "team", kind: "team", section: 9, speaker: "Youssef", title: "The team behind Jthour",
    data: { members: [
      { name: "Firas Guizani", role: "CTO", tasks: ["Builds the platform and mobile app", "Payments, data and security", "Impact dashboard"] },
      { name: "Aziz Kchaou", role: "CEO", tasks: ["Strategy and vision", "Partnerships with microfinance institutions", "Regulation and fundraising"] },
      { name: "Youssef Gargouri", role: "COO · Head of Growth", tasks: ["Community of Tunisians abroad", "Marketing and lender experience", "Operations and impact reporting"] },
    ] },
    notes: "Before we finish, the team. Firas is our CTO: he builds the platform, the app and the payment system. Aziz is our CEO: strategy and partnerships with microfinance institutions. And I'm the COO: I grow the community of Tunisians abroad and run operations.",
  },
  {
    id: "closing", steps: 1, kind: "closing", section: 9, speaker: "Youssef", title: "Fifty people said yes.",
    text: "She doesn't need a bank that said no. She needs fifty people from Kasserine who say yes.",
    notes: "Let's go back to Latifa. She doesn't need a bank that said no. (Next: fifty lenders light up.) She needs fifty people from Kasserine who say yes. That's Jthour. We're not asking people to donate. We're asking them to invest in their roots.",
  },
  {
    id: "thanks", kind: "thanks", section: 9, speaker: "Youssef", title: "Thank you!",
    text: "Questions?",
    notes: "Thank you. We're happy to take your questions. (Firas: platform, trust, family transfers. Youssef: money, defaults, Kiva, legal.)",
  },
];
