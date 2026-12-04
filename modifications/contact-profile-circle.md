# Add Circular Profile Picture Behind Contact Socials Panel and Form

## Summary / What Was Done

- Created `src/routes/contact/__components/profile/profile.svelte` and `src/routes/contact/__components/profile/__styles/contact-profile.css` rendering `#lib/assets/profile.jpg` inside a circular frame (`border-radius: 50%`, `object-fit: cover`) positioned directly behind (`z-index: 0`) the `<Socials />` panel and `<Form />` on the `/contact` page.
- Updated `src/routes/contact/+page.svelte` and `src/routes/contact/__styles/contact-layout.css` (`position: relative; isolation: isolate;` on `.contact-grid`, `z-index: 1` on `.contact-panel`, and expanded vertical padding) so the portrait sits cleanly behind both contact columns across desktop, tablet, and mobile viewports.
- Added localized `contact.aria.profilePicture` alt copy to `src/lib/locales/en_US.locale.json` and `src/lib/locales/pt_BR.locale.json`.
- Updated `AGENTS.md` Sections 3 and 4.10.

## Why

Add the centered circular profile portrait layered underneath the Contact socials panel and form as requested in the attached design wireframe.

## Technologies Used

- Svelte 5 (`$derived` i18n lookup via `i18n.svelte.ts`)
- CSS Grid stacking context (`isolation: isolate`, `z-index`, `border-radius: 50%`, `object-fit: cover`)
- Theme CSS custom properties (`--color-border-strong`, `--color-background-surface`)

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/lib/locales/en_US.locale.json` | Modified | Add English `contact.aria.profilePicture` alt label |
| `src/lib/locales/pt_BR.locale.json` | Modified | Add Portuguese `contact.aria.profilePicture` alt label |
| `src/routes/contact/__components/profile/profile.svelte` | Created | Circular `#lib/assets/profile.jpg` profile component |
| `src/routes/contact/__components/profile/__styles/contact-profile.css` | Created | Centered backdrop circle sizing, clipping, and theme border styles |
| `src/routes/contact/+page.svelte` | Modified | Render `<Profile />` inside `.contact-grid` |
| `src/routes/contact/__styles/contact-layout.css` | Modified | Add `isolation: isolate` stacking context, panel `z-index: 1`, and padding |
| `AGENTS.md` | Modified | Document `profile.jpg` and `<Profile />` in Sections 3 and 4.10 |
| `modifications/contact-profile-circle.md` | Created | Modification log for this change |

## Code Details

- `.contact-grid` establishes an isolated stacking context (`position: relative; isolation: isolate;`) so `.contact-profile` (`position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 0; pointer-events: none;`) renders behind `.contact-panel` (`z-index: 1`) without interfering with pointer clicks or slipping behind the global canvas.
- Circle diameter scales cleanly across breakpoints (`29rem` desktop, `24rem` tablet `<= 991.98px`, `min(82vw, 22rem)` mobile `<= 767.98px`).

## Verification

- `yarn prettier --write src/routes/contact/+page.svelte src/routes/contact/__styles/contact-layout.css src/routes/contact/__components/profile/profile.svelte src/routes/contact/__components/profile/__styles/contact-profile.css src/lib/locales/en_US.locale.json src/lib/locales/pt_BR.locale.json` — passed (`unchanged`, `exit code 0`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check` (on all 6 modified/created files) — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`292` server modules / `334` client modules transformed, bundling `profile.DF1nz0au.jpg`, `exit code 0`).
