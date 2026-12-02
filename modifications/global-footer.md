# Global Centered Copyright Footer

## Summary / What Was Done

Created a global centered footer component (`src/lib/components/footer/footer.svelte`) displaying the localized copyright and all-rights-reserved notice for `rtxct`, added matching localization keys in `en_US.locale.json` and `pt_BR.locale.json`, and mounted `<Footer />` across all pages in `src/routes/+layout.svelte` inside a full-height flex column shell (`.app-shell`).

## Why

The site lacked a global footer. Placing `footer.svelte` inside `src/lib/components/footer/` and wrapping `<Navbar />`, `.app-content`, and `<Footer />` in `.app-shell { min-height: 100dvh; }` keeps the centered copyright anchored cleanly at the bottom of every route (including `/projects` and `/contact`) while allowing the home page carousel (`flex: 1`) to stay centered vertically within the remaining viewport height.

## Technologies Used

- **Svelte 5 & SvelteKit** — global layout composition in `+layout.svelte` and reactive localized strings via `i18n.t.footer`.
- **Bootstrap 5.3 CSS utilities + Scoped CSS** — `d-flex`, `flex-column`, `flex-grow-1`, `align-items-center`, `justify-content-center`, `text-center` combined with `--color-text-secondary` and `@media (prefers-reduced-motion: reduce)`.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/footer/footer.svelte` | Created | Centered footer rendering localized `© {year} rtxct. All rights reserved.` in `--color-text-secondary` |
| `src/lib/locales/en_US.locale.json` | Modified | Added `footer.owner` and `footer.rights` keys |
| `src/lib/locales/pt_BR.locale.json` | Modified | Added localized `footer.owner` and `footer.rights` keys |
| `src/routes/+layout.svelte` | Modified | Imported `<Footer />` and wrapped `<Navbar />`, `.app-content`, and `<Footer />` in `.app-shell` (`min-height: 100dvh`) |
| `src/routes/+page.svelte` | Modified | Switched `.home-page` from `min-height: calc(100dvh - 5.5rem)` to `flex: 1` so it centers between navbar and footer without overflowing `100dvh` |
| `AGENTS.md` | Modified | Updated Section 3 and Section 4.1, and added Section 4.8 |
| `modifications/global-footer.md` | Created | Recorded this modification |

## Code Details

- **Localization**: Both locale JSON files add `"footer": { "owner": "rtxct", "rights": "..." }`.
- **Layout flex shell (`+layout.svelte` & `+page.svelte`)**: `.app-shell` establishes `min-height: 100dvh` as a transparent flex column (preserving `<Effect />` at `z-index: -1` behind all content), `.app-content` uses `flex-grow-1`, and `.home-page` uses `flex: 1`.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Manually read back all modified and created files to confirm Prettier formatting (`useTabs: true`, `singleQuote: true`, `printWidth: 100`, no trailing commas), identical locale key structure, zero hardcoded colors or UI strings, and strict TypeScript types.
