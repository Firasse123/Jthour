/**
 * ALL the presentation content lives in this file.
 * Edit titles, texts, notes ("say now"), quiz questions and interaction data here.
 * Each slide has a `kind` that picks the visual component in components/slides.
 * Keep each slide under ~40 words on screen.
 */

export type Speaker = "Firas" | "Youssef";

export type Slide = {
  id: string;
  kind: string;
  section: number; // 0 = opening, 1..8 = sections, 9 = closing
  speaker: Speaker;
  title: string;
  text?: string;
  data?: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  notes: string; // "Say now" shown on the presenter phone
};

export const meta = {
  name: "Jthour",
  arabic: "جذور",
  tagline: "Invest in your roots.",
  kicker: "Community microlending · Tunisia",
  presenters: ["Firas Guizani", "Youssef Gargouri"],
};

export const sections = [
  { n: 1, title: "Amira", summary: "A seamstress the bank turned away.", speaker: "Firas" },
  { n: 2, title: "The problem", summary: "Banks ignore the interior. Microloans cost ~25%.", speaker: "Firas" },
  { n: 3, title: "The diaspora paradox", summary: "~9 billion TND a year, mostly spent on consumption.", speaker: "Firas" },
  { n: 4, title: "The solution", summary: "Jthour: lend to your hometown, at zero interest.", speaker: "Firas" },
  { n: 5, title: "Trust", summary: "Licensed partners, full transparency.", speaker: "Youssef" },
  { n: 6, title: "Business model", summary: "Lenders earn 0. Jthour earns a fee on every loan.", speaker: "Youssef" },
  { n: 7, title: "Competition", summary: "Why not Kiva? Local identity.", speaker: "Youssef" },
  { n: 8, title: "Impact & roadmap", summary: "Jobs where they are needed most.", speaker: "Youssef" },
] as const;

export const slides: Slide[] = [
  /* ---------------- OPENING ---------------- */
  {
    id: "title", kind: "title", section: 0, speaker: "Firas", title: "Jthour",
    notes: "Good morning everyone. I'm Firas, and this is Youssef. Today we want to talk about money, about distance, and about the place you come from. (Move the mouse in the soil: the roots follow.)",
  },
  {
    id: "plan", kind: "plan", section: 0, speaker: "Firas", title: "8 roots, one story.",
    notes: "Our pitch has eight parts. I'll take you through Amira's story, the problem, the diaspora paradox and our solution. Then Youssef covers trust, the business model, competition and impact.",
  },

  /* ---------------- 1 · AMIRA ---------------- */
  {
    id: "amira", kind: "amira", section: 1, speaker: "Firas", title: "Meet Amira.",
    text: "34. Seamstress in Kasserine. One old machine that breaks down every two weeks.",
    notes: "Let me start with someone. Imagine Amira. She's 34 and lives in Kasserine. Wedding dresses, school uniforms, curtains. (Hold the button: let the machine break.) Her old machine breaks down every two weeks.",
  },
  {
    id: "need", kind: "need", section: 1, speaker: "Firas", title: "3,000 TND. That's it.",
    data: { amount: 3000, items: ["A professional machine", "Double her output", "Hire one young woman from her street"] },
    notes: "With 3,000 dinars she could buy a professional machine, double her output and maybe hire a young woman from her street. Three thousand dinars. That's it.",
  },
  {
    id: "bank", kind: "bank", section: 1, speaker: "Firas", title: "So she goes to the bank.",
    data: { checks: ["Salary slip", "Guarantee", "Collateral"] },
    notes: "So she goes to the bank. The bank asks for a salary slip, a guarantee and collateral. She has none of them. (Ask the room: would the bank say yes?) The answer is no.",
  },

  /* ---------------- 2 · THE PROBLEM ---------------- */
  {
    id: "map", kind: "map", section: 2, speaker: "Firas", title: "Amira is not an exception.",
    text: "Skills, ideas, the will to work. What's missing is capital.",
    notes: "Amira's story isn't rare. It's the norm in our interior regions: Kasserine, Siliana, Sidi Bouzid, Kairouan, Tataouine. People there have skills and ideas. What they don't have is access to capital.",
  },
  {
    id: "mfi", kind: "bignumber", section: 2, speaker: "Firas", title: "“But microfinance exists.”",
    data: { value: 800000, suffix: "+", label: "Tunisians have a microloan today", source: "ACM, 2025" },
    notes: "Some of you will say: but microfinance exists. You're right. More than 800,000 Tunisians have a microloan today. But there are two problems.",
  },
  {
    id: "rate", kind: "gauge", section: 2, speaker: "Firas", title: "But it's expensive.",
    data: { value: 25, poll: "Do you know someone who couldn't get a loan?" },
    notes: "First, it's expensive: the average effective rate is around 25%. Second, institutions are limited by their own capital: they borrow at high cost, and that cost ends up with the borrower. (Hand poll: who knows someone who couldn't get a loan? Click once per hand.)",
  },

  /* ---------------- 3 · DIASPORA PARADOX ---------------- */
  {
    id: "remit", kind: "remittances", section: 3, speaker: "Firas", title: "Now, the paradox.",
    data: { value: 9, unit: "billion TND", label: "sent home by Tunisians abroad in 2025", gdp: 7 },
    notes: "Now here's the paradox. In 2025, Tunisians living abroad, what we call the diaspora, sent almost 9 billion dinars back home. More than 7% of our GDP. So the money exists, and it's already flowing toward these regions.",
  },
  {
    id: "where", kind: "where", section: 3, speaker: "Firas", title: "Where does it go?",
    data: { today: ["Family support", "Building a house", "Summer holidays"], missing: ["Workshops", "Machines", "Local jobs"] },
    notes: "But where does it go? Mostly to consumption: family support, building a house, the summer holidays. It's love, but it's not investment. It doesn't create jobs. (Click to switch views.)",
  },
  {
    id: "onepct", kind: "onepercent", section: 3, speaker: "Firas", title: "What if just 1%…",
    data: { total: 9000000000, avgLoan: 3000 },
    notes: "Imagine if just 1% of that money were lent to entrepreneurs like Amira. That's 90 million dinars a year, enough for about 30,000 small businesses. (Let someone move the slider.) The capital is already being sent home. It's just going to the wrong place.",
  },
  {
    id: "attach", kind: "attachment", section: 3, speaker: "Firas", title: "“Where are you from?”",
    text: "Not “Tunisia”. Siliana. Gafsa. My grandfather's village near Béja.",
    notes: "And there's one thing no spreadsheet measures: attachment. Ask a Tunisian engineer in Paris where they're from, they'll say Siliana, or their grandfather's village near Béja. People want to help their region. They just don't have a way they trust.",
  },

  /* ---------------- 4 · SOLUTION ---------------- */
  {
    id: "logo", kind: "logo", section: 4, speaker: "Firas", title: "Jthour",
    text: "A community microlending platform. Anyone, in Tunisia or abroad, lends small amounts to entrepreneurs in the region they care about, through licensed microfinance partners.",
    notes: "That's why we built Jthour, which means roots in Arabic. Anyone, in Tunisia or abroad, can lend small amounts to real entrepreneurs in their hometown, through licensed microfinance partners.",
  },
  {
    id: "actors", kind: "flipcards", section: 4, speaker: "Firas", title: "Three actors.",
    data: { cards: [
      { front: "The entrepreneur", who: "Amira", back: "Goes to her local branch as usual. The loan officer creates her profile on Jthour." },
      { front: "The lender", who: "Sami, Lyon", back: "Family from Kasserine. Picks his region and lends 50 €." },
      { front: "The partner", who: "Licensed microfinance", back: "Checks the project, gives the loan, collects repayments." },
    ] },
    notes: "Three actors. Amira goes to her local branch; the loan officer creates her Jthour profile. Sami is a developer in Lyon, his family is from Kasserine. And the licensed partner does the checking. (Flip each card.)",
  },
  {
    id: "phone", kind: "phone", section: 4, speaker: "Firas", title: "Your region, in your pocket.",
    data: { region: "Kasserine", name: "Amira", job: "Seamstress", goal: 3000, step: 150 },
    notes: "This is what makes us different. On Jthour you see your region: who was funded, how many jobs were created, who is waiting right now. Dozens of people from Kasserine each lend a little. (Tap Lend until Amira is funded.)",
  },
  {
    id: "flow", kind: "flow", section: 4, speaker: "Firas", title: "How the money flows.",
    data: { steps: ["Sami lends 50 € on Jthour", "The partner gives Amira her loan", "Amira repays every month", "Sami gets his money back", "He lends it again"] },
    notes: "Step by step: Sami lends 50 euros. The partner gives Amira her loan. She repays monthly. Sami gets his money back, and can lend it again. Sami doesn't donate. He lends.",
  },
  {
    id: "order", kind: "dragorder", section: 4, speaker: "Firas", title: "Your turn: put it in order.",
    data: { steps: ["Sami lends 50 €", "Amira gets her loan", "Amira repays monthly", "Sami is repaid", "Sami lends again"] },
    notes: "Quick check: can someone put the money's journey back in order? (Drag the cards, then press Check.) His 50 euros can help three, four, five entrepreneurs over the years.",
  },
  {
    id: "zero", kind: "rateswitch", section: 4, speaker: "Firas", title: "Zero interest → a cheaper loan.",
    notes: "Now the key part: Sami lends at zero interest. For the partner, that's money that costs almost nothing. In exchange, partners commit to a lower rate on every Jthour loan. Amira doesn't just get the loan; she gets a cheaper one. Youssef will now show you why people can trust it, and how it becomes a business.",
  },

  /* ---------------- 5 · TRUST ---------------- */
  {
    id: "trust", kind: "fragments", section: 5, speaker: "Youssef", title: "Why would Sami trust us?",
    data: { items: [
      { k: "We never pick borrowers", v: "Licensed, regulated partners do the checking, as they already do for 800,000 clients." },
      { k: "Full transparency", v: "Sami sees every repayment in real time." },
      { k: "News from the field", v: "When the machine arrives, Sami gets a photo and a message from Amira." },
    ] },
    notes: "Thank you, Firas. The first question anyone asks: why trust an app with your money? Three reasons. (Open each one.) It isn't a donation that disappears. It's a relationship.",
  },
  {
    id: "detector", kind: "detector", section: 5, speaker: "Youssef", title: "Myth or fact?",
    data: { items: [
      { s: "Jthour lends its own money.", fact: false },
      { s: "A licensed partner checks every borrower.", fact: true },
      { s: "Lenders earn 10% interest.", fact: false },
      { s: "You can follow every repayment.", fact: true },
      { s: "Your money disappears once Amira gets it.", fact: false },
    ] },
    notes: "Let's test the room. For each sentence, myth or fact? I click what the majority says, and we'll see the room's score.",
  },
  {
    id: "survey", kind: "survey", section: 5, speaker: "Youssef", title: "We asked them.",
    data: { respondents: "[X]", yes: "[Y]%", worry: "Trust" },
    notes: "(Only if you ran the survey.) We surveyed [X] Tunisians living abroad. [Y]% said they would lend to an entrepreneur in their region. Their biggest worry was trust, exactly why we only work with licensed institutions.",
  },

  /* ---------------- 6 · BUSINESS MODEL ---------------- */
  {
    id: "whopays", kind: "whopays", section: 6, speaker: "Youssef", title: "Who pays our fee?",
    notes: "Now, money. Lenders don't earn interest, but Jthour earns a fee on every loan. So who pays it? (Let the room choose.) The partner, not Amira. The more good we do, the more we earn.",
  },
  {
    id: "revenue", kind: "revenue", section: 6, speaker: "Youssef", title: "Three revenue streams.",
    data: { items: [
      { n: "~4%", k: "Platform fee", v: "On each loan, paid by the partner from the money it saves." },
      { n: "Yearly", k: "Partner subscriptions", v: "Dashboard to publish profiles and track each region." },
      { n: "Optional", k: "Lender tips", v: "A small voluntary contribution when lending." },
    ] },
    notes: "Three streams. One: about 4% on each loan, paid by the partner from the saving it gets. Two: yearly subscriptions for our partner dashboard. Three: optional tips from lenders.",
  },
  {
    id: "scenario", kind: "scenario", section: 6, speaker: "Youssef", title: "A simple year-2 scenario.",
    data: { avgLoan: 3000, fee: 0.04, subs: 10000, tipPerLoan: 10, costs: 70000 },
    notes: "Year two scenario: 1,000 loans a month at 3,000 dinars. A 4% fee gives about 120,000 dinars, plus subscriptions and tips: around 140,000 a month. Costs stay near 70,000 because we don't lend, check or collect. We're the bridge. (Illustrative numbers. Move the slider to show growth.)",
  },

  /* ---------------- 7 · COMPETITION ---------------- */
  {
    id: "kiva", kind: "kiva", section: 7, speaker: "Youssef", title: "“Isn't this Kiva?”",
    notes: "Some of you are thinking: isn't this Kiva? Kiva proved the model: almost two million people lend at zero interest, about 96% of loans are repaid. But it's global: you lend to a stranger. Jthour is local: your own town, in Arabic and French. Attachment is our advantage.",
  },
  {
    id: "challenge", kind: "challenge", section: 7, speaker: "Youssef", title: "30-second challenge",
    text: "Give one reason you'd lend to your hometown rather than to a stranger.",
    notes: "Your turn: 30 seconds. Give me one reason you'd lend to your hometown rather than a stranger. (Start the timer, collect 2-3 answers.)",
  },

  /* ---------------- 8 · IMPACT & ROADMAP ---------------- */
  {
    id: "impact", kind: "impact", section: 8, speaker: "Youssef", title: "How we measure impact.",
    data: { items: [
      { k: "Money to the interior", v: "Dinars that reach interior regions." },
      { k: "Jobs", v: "Jobs created or kept." },
      { k: "Women funded", v: "Share of women entrepreneurs." },
      { k: "Interest saved", v: "What each borrower saves." },
    ] },
    notes: "We measure four numbers: money reaching interior regions, jobs created or kept, the share of women funded, and the interest saved. Every machine bought is a young person who doesn't have to leave.",
  },
  {
    id: "roadmap", kind: "roadmap", section: 8, speaker: "Youssef", title: "Roadmap.",
    data: { phases: [
      { k: "Pilot", v: "1 partner · Kasserine and Siliana · 100 entrepreneurs" },
      { k: "Growth", v: "All interior governorates · diaspora in France, Italy, Germany, Canada" },
      { k: "Expansion", v: "More partners · cooperative loans · companies funding whole regions" },
    ] },
    notes: "Three phases. Pilot: one partner, Kasserine and Siliana, 100 entrepreneurs. Growth: all interior governorates and diaspora communities abroad. Expansion: more partners, group loans, and companies funding whole regions through CSR.",
  },
  {
    id: "launch", kind: "regionpoll", section: 8, speaker: "Youssef", title: "Where should we launch first?",
    data: { options: ["Kasserine", "Siliana", "Sidi Bouzid", "Kairouan"] },
    notes: "Before we finish: where should we launch first? Raise your hand, I'll count.",
  },

  /* ---------------- CLOSING ---------------- */
  {
    id: "quiz", kind: "quiz", section: 9, speaker: "Youssef", title: "Quick quiz.",
    data: { questions: [
      { q: "Who pays Jthour's platform fee?", a: ["Amira, the borrower", "The microfinance partner", "The lender", "The state"], c: 1 },
      { q: "What interest do lenders earn?", a: ["0%", "5%", "25%", "It depends"], c: 0 },
      { q: "How much did Tunisians abroad send home in 2025?", a: ["~900 million TND", "~3 billion TND", "~9 billion TND", "~90 billion TND"], c: 2 },
      { q: "What makes Jthour different from Kiva?", a: ["Higher returns", "No partners needed", "You fund your own region", "Only for banks"], c: 2 },
    ] },
    notes: "Let's see if you were listening. Four questions. The room answers, I click.",
  },
  {
    id: "takeaways", kind: "takeaways", section: 9, speaker: "Youssef", title: "Key takeaways.",
    data: { items: [
      "The capital already exists: it's sent home every year.",
      "Jthour turns attachment into zero-interest loans.",
      "Licensed partners select and collect. Lenders see everything.",
      "A fee on every loan: more impact means more revenue.",
    ] },
    notes: "If you remember four things: the capital exists, Jthour turns attachment into zero-interest loans, licensed partners make it safe, and our revenue grows with our impact.",
  },
  {
    id: "closing", kind: "closing", section: 9, speaker: "Youssef", title: "Fifty people said yes.",
    text: "She doesn't need a bank that said no. She needs fifty people from Kasserine who say yes.",
    notes: "Let's go back to Amira. She doesn't need a bank that said no. She needs fifty people from Kasserine who say yes. That's Jthour. We're not asking people to donate. We're asking them to invest in their roots.",
  },
  {
    id: "thanks", kind: "thanks", section: 9, speaker: "Youssef", title: "Thank you!",
    text: "Questions?",
    notes: "Thank you. We're happy to take your questions. (Firas: platform, trust, family transfers. Youssef: money, defaults, Kiva, legal.)",
  },
];
