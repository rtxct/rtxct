# Global Particle Background Effect

## Summary / What Was Done

Added a global Antigravity-inspired reactive particle background effect (`src/lib/components/effect.svelte`) mounted across all routes via `src/routes/+layout.svelte`, and updated `src/app.html` so the theme transition wave (`div[data-theme-wave]`) renders behind the particle canvas.

## Why

The site needed an ambient background particle effect across all pages where dash/capsule particles drift smoothly from all around the screen, frame a large circle following the mouse pointer, and shrink down to nearly invisible specks right where the cursor rests—while staying strictly theme-aware, non-blocking, and layered cleanly behind foreground UI and the custom cursor.

## Technologies Used

- **HTML5 2D `<canvas>` + `requestAnimationFrame`** — renders HiDPI (`devicePixelRatio <= 2`) round-capped dash capsules smoothly at desktop and mobile frame rates with clamped `dt <= 0.05s`.
- **Svelte 5 (`onMount`, `$state`)** — handles reactive canvas ref binding, listener setup, and clean teardown across navigation or hot reload.
- **`MutationObserver` + CSS Custom Properties** — reads `--color-text-secondary`, `--color-accent-emphasis`, and `--color-accent-primary` directly from `document.documentElement` whenever theme inline variables update, with zero hardcoded colors.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/app.html` | Modified | Changed `div[data-theme-wave]` `z-index` from `-1` to `-2` so theme wipes stay beneath the particle canvas |
| `src/lib/components/effect.svelte` | Created | Implemented the HiDPI particle field, sinusoidal flow drift, edge wrapping, mouse-following large circle rim accent/swirl, and center shrink falloff (`0.08x` size / `0.10x` opacity), disabled under `prefers-reduced-motion: reduce` |
| `src/routes/+layout.svelte` | Modified | Imported `Effect` from `#lib/components/effect.svelte` and rendered `<Effect />` globally above `<Cursor />` and `<Navbar />` |
| `AGENTS.md` | Modified | Added `effect.svelte` to Section 3, updated layer order (`z-index: -2` / `-1`) in Sections 4.1–4.2, and documented Section 4.7 |
| `modifications/global-particle-background-effect.md` | Created | Recorded this modification |

## Code Details

- **Layer Stacking (`src/app.html`, `src/lib/components/effect.svelte`, `src/lib/components/cursor.svelte`)**:
  - `html` base background -> `div[data-theme-wave]` (`z-index: -2`) -> `.effect-canvas` (`z-index: -1`) -> page content (`<Navbar />`, `<main>`, `<Item>`) -> `.cursor-canvas` (`z-index: 9999`).
- **Mouse-Following Circular Shrink Zone (`src/lib/components/effect.svelte`)**:
  - Tracks pointer movement smoothly (`smoothMouseX`, `smoothMouseY`) and fades `presence` in/out cleanly on `mousemove`, `mouseleave`, and `blur`.
  - Uses `circleRadius = Math.min(280, Math.max(190, Math.min(width, height) * 0.28))`.
  - Smoothstep interior falloff shrinks particle size toward `0.08x` and alpha toward `0.10x` at `dist -> 0` (near-invisible under the mouse), while a Gaussian rim band around `dist ≈ circleRadius` adds subtle `+0.28x` length emphasis, `+0.22x` alpha lift, and gentle tangential swirl.
- **Theme Color Sync**:
  - Watches `document.documentElement` (`attributeFilter: ['style']`) via `MutationObserver` so colors initialize automatically once `+layout.svelte`'s `onMount` runs `theme.init()` and update seamlessly on theme transitions.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`), so automated `svelte-check`, `prettier`, and `eslint` checks could not run in this environment.
- Manually inspected `src/app.html`, `src/lib/components/effect.svelte`, `src/routes/+layout.svelte`, and `AGENTS.md` for strict TypeScript types (`no-floating-promises`, non-null checks), Prettier formatting (`useTabs: true`, `singleQuote: true`, `printWidth: 100`, no trailing commas), zero hardcoded colors, and proper teardown cleanup.
