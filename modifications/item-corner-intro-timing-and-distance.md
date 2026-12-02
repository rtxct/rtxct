# Post-Load Slower Fade-In & Increased Distance for Item Corner Bars

## Summary / What Was Done

1. Replaced the premature CSS `@keyframes` intro in `src/lib/components/body/item.svelte` with a 3-phase transition (`'waiting' | 'entering' | 'done'`) so the corner bars wait for `document.fonts.ready` + `220ms` (allowing fonts, theme, and body text to load and begin rendering) before starting their entrance.
2. Increased `--corner-offset` from `8px` to `12px` (shared by both the entrance and `:hover` outward shift) and slowed the entrance transition to `1.1s` (`opacity 1.1s ease-out`, `transform 1.1s cubic-bezier(0.25, 0.8, 0.25, 1)`), using a `requestAnimationFrame` after the delay so the browser guarantees painting the `opacity: 0` outward state before transitioning in.
3. Scoped `:hover` transforms to `:not(.intro-waiting):not(.intro-entering):hover` so hovering during page load cannot interrupt the entrance animation.
4. Updated `AGENTS.md` Section 4.6 with the new `--corner-offset` (`12px`) and `1.1s` post-load 3-phase entrance details.

## Why

- Previously, the SSR-rendered `.intro` CSS animation started running before hydration, fonts, and body text finished settling, making the corner bars appear too early and finish before the user noticed the diagonal travel and fade. Waiting until after `document.fonts.ready` + `220ms` and slowing the transition to `1.1s` across `12px` makes the fade-in and glide clearly visible.

## Technologies Used

- Svelte 5 (`<script lang="ts" module>`, `$state`, `onMount`)
- Web APIs (`document.fonts.ready`, `window.setTimeout`, `window.requestAnimationFrame`)
- CSS Custom Properties (`--corner-offset: 12px`), CSS Transitions, and `prefers-reduced-motion`

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/body/item.svelte` | Modified | Implemented 3-phase post-load corner entrance (`1.1s`, `12px` diagonal offset) |
| `AGENTS.md` | Modified | Updated Section 4.6 with `12px` offset and `1.1s` post-load entrance |
| `modifications/item-corner-intro-timing-and-distance.md` | Created | Documentation log for this change |

## Code Details

In `src/lib/components/body/item.svelte`:

```css
.body-item.intro-waiting::before {
	opacity: 0;
	transform: translate(calc(-1 * var(--corner-offset)), calc(-1 * var(--corner-offset)));
	transition: none;
}

.body-item.intro-entering::before,
.body-item.intro-entering::after {
	opacity: 1;
	transform: translate(0, 0);
	transition:
		opacity 1.1s ease-out,
		transform 1.1s cubic-bezier(0.25, 0.8, 0.25, 1),
		border-color 0.2s ease;
}
```

## Verification

- Read and verified `src/lib/components/body/item.svelte`, `AGENTS.md` (Section 4.6), and `modifications/item-corner-intro-timing-and-distance.md` after editing.
- Attempted `yarn check && yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
