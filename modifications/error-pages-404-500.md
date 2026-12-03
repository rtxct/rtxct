# Add 404 and 500 Error Pages

## Summary / What Was Done

- Implemented SvelteKit's root error boundary at `src/routes/+error.svelte`, rendering inside the persistent `+layout.svelte` shell (`<Navbar />`, `<Footer />`, `<Effect />`, `<Cursor />`, and `<Scroll />`).
- Created `src/routes/__logic/error-page.ts` to map HTTP status codes (`404` -> `'404'`, `500–599` range and fallback -> `'500'`) and resolve the corresponding SVG artwork (`#lib/assets/404.svg` or `#lib/assets/500.svg`).
- Created `src/routes/__styles/error-page.css` to center the minimal error layout, style responsive typography with `--color-*` CSS variables, render the SVG artwork cleanly via CSS `mask`, and respect `prefers-reduced-motion: reduce`.
- Added bilingual `error` copy (`aria`, `notFound`, `serverError`) to both `src/lib/locales/en_US.locale.json` and `src/lib/locales/pt_BR.locale.json`.
- Updated `AGENTS.md` to document the new assets, error route files, and architecture section (`4.11 Error Pages`).

## Why

Provide dedicated, minimal, theme-aware, and localized error pages matching the wireframe whenever a route responds with `404` or any `5xx` server error status.

## Technologies Used

- SvelteKit 3 (`src/routes/+error.svelte`, `$app/state` `page.status`)
- Svelte 5 runes (`$derived`)
- TypeScript 6 (`strict: true`)
- CSS custom properties (`--color-text-primary`, `--color-text-secondary`), CSS `mask` + `aspect-ratio: 248 / 115`
- Bootstrap 5.3 flex/spacing utilities

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/routes/__logic/error-page.ts` | Created | Status classification (`404` vs `5xx`) and SVG asset resolution |
| `src/routes/__styles/error-page.css` | Created | Centered layout, responsive typography, CSS-masked artwork, reduced motion |
| `src/routes/+error.svelte` | Created | SvelteKit error page reading `page.status` and localized copy |
| `src/lib/locales/en_US.locale.json` | Modified | Added `error` translations (`notFound`, `serverError`, `aria`) |
| `src/lib/locales/pt_BR.locale.json` | Modified | Added `error` translations (`notFound`, `serverError`, `aria`) |
| `AGENTS.md` | Modified | Documented `404.svg`, `500.svg`, `+error.svelte`, and Section `4.11` |
| `modifications/error-pages-404-500.md` | Created | Modification log for this change |

## Code Details

- **Status handling (`src/routes/__logic/error-page.ts`)**:
  - `resolveErrorVariant(status)` returns `'404'` strictly when `status === 404`, returns `'500'` for any `500 <= status < 600` via `isServerErrorStatus(status)`, and defaults to `'500'` for any other unexpected status code.
- **SVG masking (`src/routes/__styles/error-page.css`)**:
  - Both `404.svg` and `500.svg` use `viewBox="0 0 248 115"` and `stroke="currentColor"`, so `.error-code-art` renders them with `aspect-ratio: 248 / 115`, `background-color: var(--color-text-primary)`, and CSS `mask: var(--error-art-url) no-repeat center / contain`.
- **Wireframe structure (`src/routes/+error.svelte`)**:
  - `404`: Title (`Where are you going?`), `404.svg`, description (`There is nothing to see here.`).
  - `500`: Title (`Oops`), subtitle (`Something went wrong...`), `500.svg`, description (`Try again later.`).

## Verification

- `grep -rn "<svg" src/` — confirmed `<svg` appears only in `src/lib/assets/*.svg` (including `404.svg` and `500.svg`) and `src/lib/components/cursor/cursor.svelte`.
- `yarn prettier --write src/routes/+error.svelte src/routes/__logic/error-page.ts src/routes/__styles/error-page.css src/lib/locales/en_US.locale.json src/lib/locales/pt_BR.locale.json` — passed (`unchanged`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check src/routes/+error.svelte src/routes/__logic/error-page.ts src/routes/__styles/error-page.css src/lib/locales/en_US.locale.json src/lib/locales/pt_BR.locale.json` — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`289` server modules transformed, `331` client modules transformed, `_error.svelte.js` built cleanly).
