# Jthour · Invest in your roots

Interactive pitch presentation (28 slides) with a presenter space and a phone remote.
Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Keyboard

| Key | Action |
| --- | --- |
| → (or Space, Enter, PageDown, a click on the slide) | play the slide's next animation, then go to the next slide |
| ← (or PageUp) | go back one animation / one slide |
| F | fullscreen |
| O | overview of all slides |
| Home / End | first / last slide |
| Esc | close the overview or the QR code |

No clicking on the slides is needed: every animation (flip cards, the sewing machine, reveals…) plays on Next. The number of animations per slide is the `steps` field in `content/slides.ts`.

## Presenter space (`/presenter`)

1. On the computer: **Launch the projection**. The slides open with a QR code and a 6-character code.
2. On the phone: scan the QR code, or open `/presenter` and type the code.
3. The phone shows Prev / Next (Next plays the slide's animations first, the button says “Play ▶” while some are left), the slide list, **SAY NOW** and **NEXT** notes, and a timer (15:00 goal).

Rehearsal mode with the notes only: `/presenter?repeter`.

## Editing the content

Everything the audience sees or hears is in **`content/slides.ts`**:
titles, texts, presenter notes (`notes`), the number of animations per slide (`steps`), numbers.
Each slide has a `kind` that selects its visual in `components/registry.tsx`.

Amira (a fictional character) is drawn as an original SVG illustration in `components/slides/illustrations.tsx` (`AmiraWorkshop`). To use a photo instead, put it in `public/` and replace `<AmiraWorkshop />` with `<img src="/your-file.jpg" style={{ width: "100%", height: "100%", objectFit: "cover" }} />`.

The survey slide uses `[X]` and `[Y]%` placeholders: replace them with your real results or remove the slide.

## Phone ↔ PC sync (environment variables)

Vercel functions don't keep WebSockets open, so sync goes through a realtime relay: **Supabase Realtime** when the two variables below are set, otherwise the free public **ntfy.sh** relay (no keys needed).

| Variable | Where to find it |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API → anon public key |

Copy `.env.example` to `.env.local` for local development, and add the same two variables in
Vercel → Project → Settings → Environment Variables, then redeploy.
Without them, the remote still works through ntfy.sh. Supabase is the more robust option for a live presentation.

## Deploy on Vercel

Import this GitHub repository in Vercel (Add New → Project → Import). The framework (Next.js) is detected automatically.

## Structure

```
app/                 pages: / (slides) and /presenter
components/Deck.tsx  navigation, overview, fullscreen, progress root, sync
components/Presenter.tsx  presenter space and phone remote
components/slides/   one file per section, reusable pieces in common.tsx
content/slides.ts    ALL the content
lib/sync.ts          Supabase Realtime + BroadcastChannel sync
```
