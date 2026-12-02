# Navbar: Tune Frosted Backdrop

## Summary / What Was Done

Adjusted `.site-header.scrolled, .mobile-header.scrolled` in `src/lib/components/header/navbar.svelte` to higher opacity (`68%` `--color-background-base`) and lighter blur (`6px`).

## Why

The user requested less blur and more opacity on the scrolled sticky navbar backdrop.

## Technologies Used

- **CSS `color-mix()` & `backdrop-filter`** — `color-mix(in srgb, var(--color-background-base) 68%, transparent)` paired with `blur(6px)` and `-webkit-backdrop-filter: blur(6px)`.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/header/navbar.svelte` | Modified | Updated `.scrolled` backdrop opacity from `45%` to `68%` and blur from `14px` to `6px` |
| `modifications/navbar-tune-frosted-backdrop.md` | Created | Recorded this modification |

## Code Details

- `.site-header.scrolled, .mobile-header.scrolled`:
  - `background-color: color-mix(in srgb, var(--color-background-base) 68%, transparent);`
  - `backdrop-filter: blur(6px);`
  - `-webkit-backdrop-filter: blur(6px);`

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back lines 422–430 of `src/lib/components/header/navbar.svelte` to verify Prettier formatting and values.
