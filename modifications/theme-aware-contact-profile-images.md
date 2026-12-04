# Switch Contact Profile Picture Based on Selected Theme

## Summary / What Was Done

- Created `src/routes/contact/__components/profile/__logic/profile-image.ts` to register `profile-sepia.jpeg`, `profile-black.jpeg`, and `profile-white.jpeg` from `#lib/assets/profiles/` and resolve the active variant from `theme.mode` (`dark` -> `profile-black.jpeg`, `light` -> `profile-white.jpeg`, `sepia`/fallback -> `profile-sepia.jpeg`).
- Updated `src/routes/contact/__components/profile/__styles/contact-profile.css` to stack `.contact-profile-image` layers with `opacity: 0` / `.is-active { opacity: 1 }` and a `0.35s ease` crossfade (disabled under `prefers-reduced-motion: reduce`).
- Updated `src/routes/contact/__components/profile/profile.svelte` to derive `activeVariant` from `theme.mode` and render all three stacked image variants cleanly without flicker or network flash when toggling themes.
- Updated `AGENTS.md` Sections 3 and 4.10.

## Why

Reflect the active visual theme (`sepia`, `dark`, `light`) in the Contact page's circular portrait backdrop using the user's `src/lib/assets/profiles/` variants while smoothly crossfading between images on theme changes.

## Technologies Used

- Svelte 5 (`$derived`, keyed `{#each}`)
- Reactive theme state (`theme.mode` from `#lib/theme.svelte.ts`)
- CSS stacked opacity crossfade (`prefers-reduced-motion` aware)
- TypeScript 6 (`strict: true`)

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/routes/contact/__components/profile/__logic/profile-image.ts` | Created | Map `theme.mode` to `profile-sepia.jpeg`, `profile-black.jpeg`, and `profile-white.jpeg` |
| `src/routes/contact/__components/profile/__styles/contact-profile.css` | Modified | Stack `.contact-profile-image` layers with `0.35s` opacity crossfade |
| `src/routes/contact/__components/profile/profile.svelte` | Modified | Render stacked theme variants synced to `theme.mode` |
| `AGENTS.md` | Modified | Document `src/lib/assets/profiles/` and theme-aware `<Profile />` |
| `modifications/theme-aware-contact-profile-images.md` | Created | Modification log for this change |

## Code Details

- `resolveProfileVariant(mode)` maps `'dark'` -> `'dark'` (`profile-black.jpeg`), `'light'` -> `'light'` (`profile-white.jpeg`), and defaults to `'sepia'` (`profile-sepia.jpeg`).
- Only the active `<img class="is-active">` carries `alt={i18n.t.contact.aria.profilePicture}` while inactive stacked images use `alt=""` and `aria-hidden="true"` so screen readers announce the portrait once.

## Verification

- `yarn prettier --write src/routes/contact/__components/profile/__logic/profile-image.ts src/routes/contact/__components/profile/profile.svelte src/routes/contact/__components/profile/__styles/contact-profile.css` — passed (`unchanged`, `exit code 0`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check` (on all 3 profile files) — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`295` server modules / `334` client modules transformed, bundling `profile-black.BXS9MyHO.jpeg`, `profile-white.C1h_69d7.jpeg`, `profile-sepia.DvkxD7XR.jpeg`, `exit code 0`).
