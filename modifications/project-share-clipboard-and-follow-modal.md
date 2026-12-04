# Simplify Project Share to Clipboard Copy & Add Follow Redirect Modal

## Summary / What Was Done

- **Simplified Share action to clipboard copy (`project-actions.ts`, `project-detail.svelte`)**:
  - Replaced `executeProjectAction` (which invoked `navigator.share` and swapped the `"Share"` label to `"Copied"`) with `copyProjectRepositoryUrl(githubUrl)` so clicking **Share** copies only `githubUrl` to the user's clipboard while always keeping `"Share"` (`i18n.t.projects.detail.actions.share`) and `share.svg`.
- **Completed reusable `<Modal />` component (`src/lib/components/utils/modal/`)**:
  - Created `__logic/modal-types.ts` (`ModalProps`, `getModalTransitionDuration`) and `__styles/modal.css` using `--color-*` theme CSS variables, Bootstrap `--bs-modal-*` overrides, backdrop blur, CSS-masked `#lib/assets/close.svg`, and reduced-motion / fine-pointer hover guards.
  - Updated `modal.svelte` to use Svelte 5 runes, `<Button>` (`Ok` / `Cancel`), `fade`/`scale` transitions, backdrop/Escape dismissal, and synchronous `callback()` execution inside the confirm handler so external `window.open(...)` redirects stay inside the user's click gesture.
- **Wired Follow confirmation modal (`project-detail.svelte`, locales)**:
  - Clicking **Follow** opens `<Modal>` explaining the upcoming external GitHub redirect (`Ok` calls `openProjectRepository(githubUrl)`, `Cancel` or close dismisses without navigating).
  - Added localized `modal` and `projects.detail.followModal` copy (and removed unused `copied`) in both `src/lib/locales/en_US.locale.json` and `src/lib/locales/pt_BR.locale.json`.
  - Updated `AGENTS.md` Sections 3 and 4.9.

## Why

Keep the Share menu action predictable and focused solely on copying the GitHub repository URL without label swapping or OS share sheets, and confirm external GitHub redirects through the theme-aware reusable modal component before navigating away.

## Technologies Used

- Svelte 5 (`$state`, `$derived`, `fade` / `scale` transitions)
- Clipboard API (`navigator.clipboard.writeText`), CSS `mask`, `--color-*` & `--bs-modal-*` theme custom properties
- TypeScript 6 (`strict: true`)

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/lib/locales/en_US.locale.json` | Modified | Add `modal` and `projects.detail.followModal`; remove `copied` |
| `src/lib/locales/pt_BR.locale.json` | Modified | Add `modal` and `projects.detail.followModal`; remove `copied` |
| `src/lib/components/utils/modal/__logic/modal-types.ts` | Created | Export `ModalProps` and `getModalTransitionDuration` |
| `src/lib/components/utils/modal/__styles/modal.css` | Created | Theme-aware modal backdrop, dialog, close button, and responsive footer styles |
| `src/lib/components/utils/modal/modal.svelte` | Modified | Reusable modal dialog component with runes, transitions, keyboard/backdrop dismiss |
| `src/routes/projects/option/__components/project-detail/__logic/project-actions.ts` | Modified | Replace `executeProjectAction` with `copyProjectRepositoryUrl` and `openProjectRepository` |
| `src/routes/projects/option/__components/project-detail/project-detail.svelte` | Modified | Wire Share copy + Follow `<Modal>` confirmation |
| `AGENTS.md` | Modified | Document `modal/` utility component and updated project detail behavior |
| `modifications/project-share-clipboard-and-follow-modal.md` | Created | Modification log for this change |

## Code Details

- `copyProjectRepositoryUrl(githubUrl)` writes `githubUrl` directly to `navigator.clipboard.writeText(githubUrl)` with no `navigator.share` branch and no `"Copied"` label replacement.
- `Modal`'s `handleConfirm()` closes the modal (`onClose()`) and invokes `callback()` synchronously so `window.open(githubUrl, '_blank', 'noopener,noreferrer')` triggers smoothly inside the user's click event.

## Verification

Pending execution of formatting, `yarn run check`, `yarn eslint .`, and `yarn build`.
