# Home Live Typewriter Effect & Per-Slide Skip Button

## Summary / What Was Done

1. Created `src/lib/home-typing.svelte.ts` managing module-level Svelte 5 `$state` typing progress (`{ started, chars, done, nextTickAt }`) keyed by `slide.id` and driven by a single shared `requestAnimationFrame` loop:
   - Starts each slide the first time it is visited (`startSlide(id)`) without pausing previously started slides, so navigating away and returning shows continued background typing progress or completed text.
   - Resets naturally on full browser reload while preserving progress across SPA route switches.
   - Immediately completes on `(prefers-reduced-motion: reduce)` and stops the `rAF` loop automatically when no started slide remains active.
   - Supports per-slide skipping via `skipSlide(id)` and safe language switching via `getDisplay(slide)`.
2. Added localized `"skip"` and `"aria.skip"` strings under `"home"` in both `src/lib/locales/en_US.locale.json` and `src/lib/locales/pt_BR.locale.json`.
3. Updated `src/routes/+page.svelte` to:
   - Trigger `homeTyping.startSlide(currentSlide.id)` in an `$effect` and render sliced `typed.title` / `typed.body` with a blinking `--color-accent-primary` caret (`.typing-caret`).
   - Prevent layout shifts while typing by stacking an invisible `.slide-ghost` holding the full slide text in the same CSS Grid cell (`grid-area: 1 / 1`) behind `.slide-live`.
   - Render a compact `.skip-btn` inside `<Item>` (`.slide-footer`) that calls `homeTyping.skipSlide(currentSlide.id)` and disappears automatically once clicked or when typing finishes naturally.
4. Updated `AGENTS.md` (directory structure and Section 4.6).

## Why

- Gives the home intro a responsive, human-paced live typing presentation on page reload without freezing previously opened slides when the user explores other tabs or causing vertical layout jumps as lines wrap.

## Technologies Used

- Svelte 5 (`$state`, `$derived`, `$effect`, `untrack()`, `{#key}`)
- Web APIs (`window.requestAnimationFrame`, `performance.now()`, `window.matchMedia`)
- CSS Grid (`grid-area: 1 / 1` layout lock), CSS `@keyframes`, and `--color-*` theme variables

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/home-typing.svelte.ts` | Created | Module-level per-slide typing state & shared `rAF` ticker |
| `src/lib/locales/en_US.locale.json` | Modified | Added `home.skip` and `home.aria.skip` |
| `src/lib/locales/pt_BR.locale.json` | Modified | Added `home.skip` and `home.aria.skip` |
| `src/routes/+page.svelte` | Modified | Wired live typewriter, ghost layout lock, blinking caret, and per-slide Skip button |
| `AGENTS.md` | Modified | Documented `home-typing.svelte.ts` and updated Section 4.6 |
| `modifications/home-live-typewriter-and-skip.md` | Created | Documentation log for this change |

## Code Details

- **Per-slide typing progress in `src/lib/home-typing.svelte.ts`**:

```ts
interface SlideTypingState {
	started: boolean;
	chars: number;
	done: boolean;
	nextTickAt: number;
}
```

- **Layout-locked ghost + Skip footer in `src/routes/+page.svelte`**:

```svelte
<div class="slide-stack">
	<div class="slide-layer slide-ghost" aria-hidden="true">
		<h2 class="slide-title">{currentSlide.title}</h2>
		<p class="slide-text">{currentSlide.body}</p>
	</div>

	<div class="slide-layer slide-live">
		<h2 class="slide-title">
			{typed.title}{#if !typed.done && typed.inTitle}<span
					class="typing-caret"
					aria-hidden="true"
				></span>{/if}
		</h2>
		<p class="slide-text">
			{typed.body}{#if !typed.done && !typed.inTitle}<span
					class="typing-caret"
					aria-hidden="true"
				></span>{/if}
		</p>
	</div>
</div>

<div class="slide-footer">
	{#if !typed.done}
		<button
			type="button"
			class="skip-btn"
			onclick={() => homeTyping.skipSlide(currentSlide.id)}
			aria-label={i18n.t.home.aria.skip}
		>
			{i18n.t.home.skip}
		</button>
	{/if}
</div>
```

## Verification

- Read and verified `home-typing.svelte.ts`, `+page.svelte`, `en_US.locale.json`, `pt_BR.locale.json`, `AGENTS.md`, and `modifications/home-live-typewriter-and-skip.md` after editing.
- Attempted `yarn check && yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
