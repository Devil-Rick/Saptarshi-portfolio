# Saptarshi Dhibar — React portfolio

Faithful migration of the supplied HTML portfolio to React, Tailwind CSS and Vite. The five pages, 11 projects, copy, colours, dark/light themes, responsive layouts, animations and embedded résumé are preserved. LinkedIn uses the supplied profile URL.

## Run locally

On this machine, a portable Node runtime was downloaded under `..\tmp\portfolio-tools`. You can start immediately with:

```powershell
cd C:\Users\sapta\Work\saptarshi-portfolio
.\Start-Portfolio.cmd
```

The launcher uses an installed Node runtime when available, otherwise the workspace runtime. Stop the server with Ctrl+C. Use `--port 5174` if needed. A PowerShell launcher is also included for systems that allow local PowerShell scripts; the CMD launcher works with this machine's existing PowerShell policy.

Install Node.js 22.12 or newer, then run in PowerShell:

```powershell
cd C:\Users\sapta\Work\saptarshi-portfolio
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```powershell
npm run build
npm run preview
```

Deploy the contents of `dist` to any static host. Hash navigation works without server rewrite rules. This project has not been published.

## Source map

- `src/pages/`: Home, Work, About, Experience and Contact as JSX components.
- `src/data.js`: original project data and filter definitions.
- `src/components/`: header, footer, project cards, modal and marquee.
- `src/App.jsx`: React navigation, theme state and email handoff.
- `src/effects.js`: cursor, particles, magnetic buttons, counters and navigation indicators, with cleanup on unmount.
- `src/styles.css`: preserved design styles plus Tailwind utilities. Tailwind Preflight is deliberately omitted to avoid changing the original browser defaults.
- `public/Saptarshi_Dhibar_Resume.pdf`: exact PDF extracted from the supplied HTML.

Tailwind utilities handle the project grid and reusable layout details. Custom CSS preserves the original nuanced animations and design. No iframe, HTML injection, runtime CDN framework, or Claude API is needed.

The project uses Tailwind 3 and a Rollup WebAssembly override because Windows Application Control blocked Rollup's native module on this machine. These are normal package dependencies recorded in `package-lock.json`; no security settings were changed.

## Fixes and boundaries

- Résumé links now download a normal PDF in a browser; the original Claude-only download integration hid them.
- Animation frames, observers, timeouts, particle nodes and listeners are cleaned up when pages unmount, including React Strict Mode remounts.
- Added current-page semantics, theme pressed state, skip link, mobile Escape handling, and keyboard-accessible project filtering and dialogs.
- Whitespace-only names/messages are rejected. The form retains the original email-app handoff; it does not send messages through a server.
- Added scroll-progress fallback for browsers without CSS scroll timelines and wrapping for long contact details.
- Rapid page navigation safely handles skipped view-transition animations without unhandled promise errors.
- The original intro-video “Coming soon” placeholder remains. No video was supplied.
- Google Fonts still requires an internet connection; local fallback fonts remain available.

## Browser checks

```powershell
npx playwright install chromium
npm test
```

Tests cover navigation/history, filters, modal keyboard navigation/focus restoration, theme persistence, PDF download, LinkedIn, whitespace validation, mobile layouts, reduced motion and cursor activation. Screenshots are written to `test-results`.
