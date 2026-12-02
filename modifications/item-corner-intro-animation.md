# One-Time Reload Fade-In Animation for Item Corner Bars

## Summary / What Was Done

1. Updated `src/lib/components/body/item.svelte` so the top-left (`::before`) and bottom-right (`::after`) corner bars fade in from the exact same diagonal hover distance (`--corner-offset: 8px`) into place on initial page load/reload.
2. Tracked `hasPlayedIntro` in `<script lang="ts" module>` (updated inside `onMount`) so the intro animation runs only on the first mount after a full browser reload and never replays when navigating between routes or mounting another `<Item>` in the same session.
3. Removed the `.intro` class after `600ms` so `:hover` diagonal outward transforms work freely once the entrance finishes, and guarded both intro and hover motion under `@media (prefers-reduced-motion: reduce)`.
4. Updated `AGENTS.md` Section 4.6 to document the reload-only corner intro animation.

## Why

- Gives the framed container a subtle entrance on reload that mirrors its hover choreography without distracting the user with repeated animations during SPA navigation.

## Technologies Used

- Svelte 5 (`<script lang="ts" module>`, `$state`, `onMount`)
- CSS Custom Properties (`--corner-offset: 8px`), CSS `@keyframes`, and `prefers-reduced-motion`

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/body/item.svelte` | Modified | Added one-time module-guarded `intro` fade-in keyframes from `--corner-offset` (`8px`) |
| `AGENTS.md` | Modified | Documented reload-only corner bar intro animation in Section 4.6 |
| `modifications/item-corner-intro-animation.md` | Created | Documentation log for this change |

## Code Details

In `src/lib/components/body/item.svelte`:

```css
.body-item.intro::before {
	animation: corner-in-tl 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.body-item.intro::after {
	animation: corner-in-br 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes corner-in-tl {
	from {
		opacity: 0;
		transform: translate(calc(-1 * var(--corner-offset)), calc(-1 * var(--corner-offset)));
	}
	to {
		opacity: 1;
		transform: translate(0, 0);
	}
}
```

## Verification

- Read and verified `src/lib/components/body/item.svelte`, `AGENTS.md` (Section 4.6), and `modifications/item-corner-intro-animation.md` after editing.
- Attempted `yarn check && yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
