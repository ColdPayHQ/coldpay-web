# Changelog

## [0.1.0] — 2026-05-07

### Added

- Initial Next.js 15 (App Router) + TypeScript project.
- Tailwind CSS v4 with a custom design system (navy/orange brand palette, serif headings, system-ui body).
- **15 section components** assembled into a single long-scrolling page at `/`:
  - `Nav` — sticky transparent-to-solid navigation with scroll detection.
  - `Hero` — dark full-viewport hero with eyebrow, serif headline, dual CTAs, decorative orange radial, and left orange accent bar.
  - `Problem` — two-column comparison (CEXs vs. P2P DLCs) with red ✕ bullet icons.
  - `DLC` — 2×2 explainer grid (self-custodial, oracle-settled, privacy-preserving, recoverable).
  - `Coordinator` — HTML/CSS architecture diagram (Maker ↔ Coordinator ↔ Taker, Bitcoin network, Oracle) on dark background.
  - `Fix` — 2×2 pain-point → solution cards with orange left accent bars.
  - `Steps` — five-column how-it-works steps with orange top stripes and serif numerals.
  - `PayoutCharts` — two `recharts` LineCharts showing CALL and PUT buyer/seller P&L curves.
  - `Integration` — split dark/light card showing what the wallet vs. coordinator handles.
  - `Trust` — CAN / CANNOT two-panel trust model on dark background.
  - `WhyNow` — three dark-navy cards (custodial pressure, wallets need revenue, DLCs are ready).
  - `WinWin` — three off-white win-win-win cards (wallet, user, platform).
  - `Status` — three-column built / in-progress / next status tracker.
  - `Contact` — dark closing section with client-side validated contact form and contact details card.
  - `Footer` — slim dark footer with wordmark, copyright, and placeholder links.
- `POST /api/contact` route handler: logs form payload to stdout, returns `{ ok: true }`.
- `netlify.toml` for zero-config Netlify deployment with `@netlify/plugin-nextjs`.
- `README.md` documenting how to run, the section layout, copy-update instructions, and deployment steps.
