# ColdPay Web — Marketing Landing Page

A single-page marketing site for **ColdPay**, a DLC coordinator API for self-custodial Bitcoin options.

## Tech stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS v4**
- **lucide-react** for icons
- **recharts** for payout-curve charts
- `/api/contact` — POST route that logs form payload and returns `{ ok: true }`

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project layout

```
src/
  app/
    layout.tsx          # Root layout, <title>, <meta description>
    page.tsx            # Assembles all section components in order
    globals.css         # Tailwind import + CSS custom properties
    api/
      contact/
        route.ts        # POST /api/contact — logs payload, returns { ok: true }
  components/
    sections/
      Nav.tsx           # Sticky nav (transparent → solid on scroll)
      Hero.tsx          # Dark hero with eyebrow, headline, CTAs
      Problem.tsx       # Two-column comparison cards (light)
      DLC.tsx           # 2×2 DLC primer cards (light)
      Coordinator.tsx   # Architecture diagram (dark)
      Fix.tsx           # Four pain-points → solutions (light/off-white)
      Steps.tsx         # Five-step how-it-works (light)
      PayoutCharts.tsx  # Two recharts LineCharts (light/off-white)
      Integration.tsx   # Wallet vs. coordinator split (light)
      Trust.tsx         # CAN / CANNOT panels (dark)
      WhyNow.tsx        # Three dark navy cards (light bg)
      WinWin.tsx        # Win-win-win three cards (light)
      Status.tsx        # Built / In progress / Next (light/off-white)
      Contact.tsx       # Form + contact card (dark closing)
      Footer.tsx        # Slim footer (dark)
  lib/
    utils.ts            # cn() helper (clsx + tailwind-merge)
```

## Updating copy

All section copy lives inside each component file under `src/components/sections/`. Each file is self-contained: headline, body, and bullet text are plain string literals — no external CMS or content file. To update the copy for a section, open the matching file and edit the strings directly.

## Deployment (Netlify)

A `netlify.toml` is included at the root. The `@netlify/plugin-nextjs` plugin handles SSR and API routes.

To deploy:
1. Push this branch to GitHub.
2. Connect the repo to Netlify.
3. Netlify will auto-detect the `netlify.toml` configuration.
4. Build command: `npm run build` — publish directory: `.next`.

No environment variables are required for the landing page. The `/api/contact` route currently logs to stdout only; wire up your email provider (Resend, SendGrid, etc.) in `src/app/api/contact/route.ts` when ready.
