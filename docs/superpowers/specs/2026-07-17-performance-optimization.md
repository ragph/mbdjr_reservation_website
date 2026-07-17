# MBD-JR — Performance Optimization Pass

**Date:** 2026-07-17
**Author:** John Vincent Talam (with Claude)
**Status:** Draft for review
**Scope:** Initial-load JavaScript and image payload. No visual or behavioural change.

---

## 1. Goal

Cut what the homepage downloads before it can be used, without changing how it looks or
feels. This is a load-cost pass, not a redesign and not a code-cleanup pass — the codebase
is already coherent and well-commented, so the only restructuring proposed here is what the
deferral mechanically requires.

## 2. Measured Baseline

Taken from a production build (`next build`, Next 16.2.10, Turbopack) on 2026-07-17. These
are **uncompressed** bytes on disk; over the wire they will be smaller, but the ratios hold.

### 2.1 JavaScript

The prerendered `index.html` references 9 chunks totalling **1254 KB**:

| chunk | size | notes |
|-------|------|-------|
| `44wckk3lqc_7l.js` | 583 KB | booking/validation stack — see below |
| `3hm4udpnd6vck.js` | 222 KB | |
| `3m6w32awy9uvz.js` | 192 KB | |
| `0cz1d0mv5g_q7.js` | 110 KB | |
| `0t1g-jyjnu-c0.js` | 56 KB | |
| `3_ihks0k8r30d.js` | 55 KB | contains lenis + sonner |
| `1udypxt012p29.js` | 22 KB | |
| `turbopack-*.js` | 10 KB | runtime |
| `01-u_0b378s43.js` | 3 KB | |

The 583 KB chunk was fingerprinted by string search and contains all four libraries of the
booking flow: `react-day-picker` (`rdp-`), `date-fns` (`startOfMonth`), `zod` (`ZodError`),
and `react-hook-form` (`shouldUnregister`).

**It loads on first paint for a dialog that is closed.** `BookingProvider` always renders
`<BookingDialog>`; the dialog defers only its *render* (`{open && <BookingFlow/>}`), while
the static `import` pulls the whole tree into the initial bundle regardless.

The same libraries are also reachable via `ContactForm`, which is rendered on the page and
imports `zod` + `react-hook-form` directly. At the time this baseline was taken, two entry
points were identified; execution later found a third — see §8, which also records why the
"two entry points" framing here undercounted.

### 2.2 Images

`public/` is **21 MB** across 11 PNGs:

- `hero-excavator.png` — 1536×1024, 2.0 MB
- `promo-booking.png` — 1672×941, 1.7 MB
- `promo-project.png` — 1672×941, 2.1 MB
- `fleet/*.png` — 8 files, 1536×1024, ~1.9–2.2 MB each

All are photographic content stored in a lossless format. Dimensions are reasonable; the
container is the problem.

## 3. Constraints

1. **Visual and behavioural parity is required.** Defer, do not remove. Lenis smooth
   scroll, hero parallax, and scroll reveals all stay exactly as they are.
2. **Hosting is undecided.** If the site lands on Vercel or a Node server, `next/image`
   optimizes those PNGs at request time and users mostly never see 2 MB. On a static export
   the optimizer never runs and the raw PNGs are served. The image work must therefore be
   safe and useful under *either* model, and must not depend on the optimizer running.

## 4. Approach

Chosen: **defer on intent**, for both JS entry points, plus source-image compression.

Rejected alternatives:

- **Defer the booking dialog only.** Simpler and keeps the contact form in the served HTML,
  but leaves zod + react-hook-form on the initial load, cutting the win to roughly the
  day-picker/date-fns share.
- **Swap libraries for lighter equivalents.** A large, risky refactor to save bytes that can
  simply be deferred instead, and it fights the parity constraint.

### 4.1 Booking dialog — mount on first intent

Per `next/dist/docs/01-app/02-guides/lazy-loading.md`, a `dynamic()` component that is
*always rendered* still downloads immediately — it merely lands in its own chunk. Wrapping
`<BookingDialog>` in `dynamic()` alone therefore buys nothing. The component must be
**conditionally mounted**.

- `BookingProvider` gains a `mounted` flag. `openBooking()` sets `mounted` and `open`
  together; the provider renders `{mounted && <BookingDialog .../>}`.
- `BookingDialog` is imported via `dynamic(() => import(...), { ssr: false })`.
  `BookingProvider` is already a Client Component, which `ssr: false` requires.
- **Prefetch to hide the fetch:** a bare `import()` of the same module specifier, fired from
  `requestIdleCallback` after the page settles. Identical specifier means the bundler
  dedupes to the same chunk, so by the time anyone clicks, it is cached. Falls back to
  `setTimeout` where `requestIdleCallback` is unavailable (Safari).

### 4.2 Contact form — mount on scroll-into-view

`contact.tsx` is a Server Component, and per the same doc `ssr: false` is not allowed there.
The form needs a thin Client wrapper:

- New `contact-form-lazy.tsx` (`"use client"`) owns the `dynamic()` import and an
  `IntersectionObserver`, with `rootMargin` so the chunk loads *before* the form is reached.
- Until then it renders a skeleton whose height matches the real form, so nothing shifts.
- `contact.tsx` renders `<ContactFormLazy />` instead of `<ContactForm />`. The heading,
  phone, email and address stay server-rendered — only the input fields become
  client-mounted.

### 4.3 Images — convert sources to WebP

- Add `sharp` as a **dev** dependency and a one-off script (`scripts/optimize-images.mjs`)
  converting the 11 PNGs to WebP at their existing dimensions, quality ~82.
- Update the 5 `.png` references: `hero.tsx`, `promos.tsx`, `equipment-card.tsx`,
  `equipment-details-dialog.tsx`, `step-equipment.tsx`.
- `next/image` and the existing `next.config.ts` `formats: ["image/avif", "image/webp"]`
  stay as they are.
- The PNG blobs remain in git history (they were committed in `2b9a1b8`). This pass reduces
  the working tree and what gets deployed, not the clone size. Rewriting history is not
  worth it.

## 5. Risks

| risk | mitigation |
|------|-----------|
| Skeleton height ≠ form height → layout shift | Measure the rendered form and match it; verify by scrolling the real page |
| Dialog enter animation lost when mounted already-open | Radix applies `data-state="open"` on mount and the `animate-in` classes are CSS-driven, so it should play; verify by eye |
| Contact form now requires JS to appear | Accepted (§4.2). Contact details themselves stay in the HTML |
| First booking click stalls if prefetch hasn't fired | Chunk is fetched on idle well before a realistic click; worst case is a brief spinner |
| WebP quality regression on machine photos | Compare before/after at full size before deleting any PNG |

## 6. Acceptance Criteria

1. **Measured, not asserted.** Re-run `next build` and re-measure the chunks referenced by
   `index.html` using the same method as §2.1. Report before/after.
2. The booking/validation libraries are no longer referenced by the initial HTML. Note that
   the 583 KB chunk may be *shared* rather than purely booking code, so the honest criterion
   is a measured reduction in total initial JS — not the disappearance of that exact chunk.
3. `public/` is materially smaller and every image still renders.
4. `tsc --noEmit`, `eslint`, and `next build` all pass.
5. **Behaviour verified in the running app, not just in tests:** open the booking dialog from
   a fleet card and from the header, complete a booking through all 4 steps, submit the
   contact form, scroll the hero (parallax) and the fleet (reveals). These are precisely
   what this change puts at risk.

## 7. Out of Scope

- Removing or altering Lenis, parallax, or reveals (§3, constraint 1).
- Library replacement (§4).
- Rewriting git history to purge PNG blobs (§4.3).
- Any visual or copy change.

## 8. Results (measured 2026-07-17)

| | before | after |
|---|---|---|
| Initial JS (chunks referenced by `index.html`) | 1253.7 KB | 796.3 KB |
| Booking libs in initial payload | zod, react-hook-form, date-fns, react-day-picker | none |
| `public/` | 21 MB | 1.2 MB |

Both rows measured via `pnpm measure:js` and `du -sh public`, both against a production
build (`next build`, Turbopack). The "before" figures were re-derived independently for
this report by building the pre-pass commit (`2b9a1b8`, before Task 1) in an isolated git
worktree with the same measurement script — not copied from earlier task output — and they
match what was reported at the start of this pass. `pnpm measure:js` on the current branch
reports `PASS — no booking/validation libraries in the initial payload.`

**Honest read of the JS number.** The reduction is real — 1253.7 → 796.3 KB, a 36.5% cut —
and the booking/validation stack (zod, react-hook-form, date-fns, react-day-picker) is
confirmed gone from the initial payload. But this is not the "evict the whole 583 KB chunk"
story §2.1 first suggested, and per §6's own honesty criterion that's fine: the 583 KB
chunk was evidently partly shared code, so its disappearance doesn't equal an 583 KB
reduction — the measured reduction is 457.4 KB. That's the number that counts. (Measured after the final review fixes; the booking dialog's loading fallback and related cleanup account for the 0.4 KB difference from the pre-fix figure of 795.9 KB.)

This is also a **first-paint measurement, not a total-bytes-downloaded measurement**.
`booking-provider.tsx` fires `import("@/components/booking/booking-dialog")` on idle
(`requestIdleCallback`, ~2-3s after load, falling back to a 2s `setTimeout`) for **every**
visitor, regardless of booking intent — not just visitors who open the dialog. That chunk
carries zod, react-hook-form, date-fns and react-day-picker, so most of the 457.4 KB
reduction still transfers over the wire shortly after paint; it just arrives after the page
is usable instead of before. `pnpm measure:js` structurally cannot see this — it only reads
what `index.html` references, not what loads afterward. The code choice is correct (bytes
traded for first-click latency is the right trade for the site's primary CTA), but the
796.3 KB figure above should be read as a first-paint/TTI number, not as what a visitor's
browser downloads in total.

**What dominates the remaining ~796 KB.** Inspected the built chunks directly
(`.next/static/chunks/*.js`, string-searched for library fingerprints) rather than
guessing:
(Chunk hashes are from the pre-fix build and rotate between builds — the sizes and the conclusion hold; the filenames are illustrative.)

- The two largest chunks, `3hm4udpnd6vck.js` (222 KB, contains a `react-dom` fingerprint)
  and `0ok8nn7tsw3-9.js` (191 KB, contains a `Scheduler` fingerprint), are React/React-DOM
  and Next.js framework runtime — together **~413 KB, over half the initial payload**. This
  is baseline framework cost, not something this pass's deferrals could touch.
- `0cz1d0mv5g_q7.js` (110 KB) is app/route code; no clear third-party fingerprint turned up
  in a quick string search.
- `3i1et07c1jkvd.js` (58 KB) fingerprints to Radix UI + Lenis.
- `3-rfaxjt61-th.js` (55 KB) fingerprints to Lenis + Sonner + lucide-react icons — the same
  chunk described in §2.1 as "lenis + sonner," now also carrying icons.

So the remaining weight is mostly React/Next.js itself plus the UI primitives (Radix),
smooth-scroll (Lenis), toasts (Sonner), and icons (lucide-react) that render on every page
load — none of which this pass was scoped to touch.

**A third entry point, missed by §2.1.** §2.1's baseline analysis found two importers of
the booking/validation stack — `BookingProvider` and `ContactForm` — and framed the fix as
"both entry points must be deferred." Execution found a third mid-pass (recorded in the
plan's Task 2b): `fleet.tsx` statically imported `SearchBar`, which pulls in
`DateRangePicker` → `react-day-picker` + `date-fns`. It was rendered inside a
`className="hidden"` wrapper, so it was invisible but still bundled and hydrated — Task 2's
deferral of the booking dialog alone left `measure:js` flat (1253.7 → 1255.7 KB) because
this held the door open. The fix was to remove the `SearchBar` usage from `fleet.tsx`
entirely (not merely defer it), approved by the user mid-execution: since the console was
already `display:none` and reachable by nobody, removing its import changes nothing a
visitor can see, so it is consistent with the parity constraint in §3 despite that
constraint's "defer, do not remove" framing being written before this case was known.
`search-bar.tsx` remains on disk, untouched; the re-enable path (restore the import and the
wrapper block) is preserved in commit `f383381`.

Verified by driving the app on the already-running dev server (`pnpm dev`, port 3001) via
browser automation:

1. **Hero parallax / fleet reveals** — scrolled the hero; the background image moved at a
   different rate than the foreground content (parallax intact). Scrolled into the fleet
   grid; all 8 cards rendered fully visible with no stuck/half-revealed state.
2. **Booking dialog, both entry points, all 4 steps** — opened via a fleet card's "Book Now"
   (equipment pre-filled: CAT 320 Hydraulic Excavator), completed Equipment & rental window
   → Where & who → Review & submit → Confirm, got back a "Booking request sent" toast with
   reference `MBD-260717-9647`. Separately opened via the header "Request Booking" button
   and confirmed it opens correctly.
3. **Details dialog hand-off** — opened a card's "Details" dialog, clicked "Book This
   Machine," and it closed the details dialog and opened the booking dialog pre-filled with
   the same equipment.
4. **Contact form on scroll** — scrolled the form into view; it rendered as the live form
   (not stuck on skeleton), with no layout jump against the CTA banner below it. Filled all
   fields and submitted; got a "Message sent" confirmation panel in place of the form.
5. **Phone-width checks (tabs scroll, dialog margins, burger menu) — NOT performed.** The
   browser automation environment available for this task does not reflow on resize
   (`window.innerWidth` stays at desktop width regardless of window size), so this item
   could not be genuinely exercised. **This needs manual verification on a real device or
   real browser devtools before shipping.**

No console errors surfaced during the flows above, though console capture began mid-session
— this is a supporting signal, not a clean-load guarantee.
