# Premium Homepage Design Pass — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Raise the MBD-JR homepage to a premium/credible finish — real machinery photography, a richer supporting palette/texture, reliable reveal motion, and tightened per-section treatment — without altering the brand concept or the booking flow.

**Architecture:** Evolve the existing "engineering control-panel" design in place. Add site-wide design-token foundations (neutral, elevation, texture, spacing) in `globals.css`, harden the `Reveal` component, then swap cartoon SVGs for `next/image` photos section by section. No new routes, no data-model changes, no booking-modal changes.

**Tech Stack:** Next.js 16.2.10 (App Router), React 19, Tailwind CSS v4 (`@theme inline` tokens in `globals.css`), shadcn/Radix UI, Lenis smooth scroll, lucide-react icons, `next/image`.

## Global Constraints

- **Next.js is non-standard here** — per `AGENTS.md`, consult `node_modules/next/dist/docs/01-app/` before using an unfamiliar API. `<Image>` usage is confirmed standard (`node_modules/next/dist/docs/01-app/01-getting-started/12-images.md`): local `public/` images referenced from `/`, use `fill` inside a sized `position:relative` parent, pass `sizes`, `priority` for above-the-fold.
- **Keep red (`--red` `#e4272b`) as the dominant brand color.** Do NOT demote or reduce red. Premium lift comes from richer surrounds, not less red.
- **Light-only.** No dark mode. Do not add `prefers-color-scheme` theming.
- **Real imagery already exists** in `public/images/` — 8 studio unit shots at `public/images/fleet/{id}.png` (id = `src/lib/fleet.ts` item id), plus scenes `hero-excavator.png`, `promo-booking.png`, `promo-project.png`. These are AI-generated renders (representative, not literal photos of MBD-JR's units) — treat as final assets, swappable later with zero layout change.
- **Retire the cartoon SVGs** (`EquipmentSvg`, `HeroExcavator` in `src/components/equipment/equipment-svg.tsx`) from hero/fleet/promo. NOTE: `equipment-svg.tsx` is NOT deleted — the out-of-scope booking modal (`src/components/booking/step-equipment.tsx`) still uses `EquipmentSvg` for its equipment thumbnail. The file stays; only the homepage stops using it.
- **All images** need meaningful `alt`; never ship raw 2 MB PNGs — always via `next/image` (auto WebP/AVIF).
- **Accessibility preserved:** keep `prefers-reduced-motion` fallbacks, focus-visible rings, `aria-hidden` on decorative elements.
- **No test runner exists.** Per-task verification = (1) `pnpm lint` clean, (2) `pnpm build` typechecks/compiles, (3) browser screenshot at the affected section matches the task's acceptance criteria, (4) no new browser-console errors. Dev server: `pnpm dev` on `http://localhost:3000`.
- **Commit** after each task with the given message. Work on a feature branch, not `master`/`main`.

---

## File map

| File | Change | Task |
|------|--------|------|
| `src/app/globals.css` | Add neutral, elevation, texture, spacing tokens/utilities | 1 |
| `next.config.ts` | Enable AVIF/WebP image formats | 1 |
| `src/components/ui/reveal.tsx` | Failsafe timeout + robust IO so content never stays invisible | 2 |
| `src/components/equipment/equipment-card.tsx` | Photo via `next/image`, hover zoom | 3 |
| `src/components/sections/fleet.tsx` | Active filter-tab polish | 3 |
| `src/components/sections/hero.tsx` | Real studio photo in framed plate | 4 |
| `src/components/sections/trust.tsx` | Branded icon tiles + top accent | 5 |
| `src/components/sections/promos.tsx` | Scene photos as scrimmed backdrops | 6 |
| `src/components/sections/how-it-works.tsx` | Connective progress line | 7 |
| `src/components/sections/brands.tsx` | Refined uniform strip (+ real-logo follow-up) | 8 |
| `src/components/layout/site-footer.tsx` | Top accent + link hover | 9 |
| `src/components/equipment/equipment-svg.tsx` | KEEP — still used by out-of-scope booking modal | 9 |

---

## Task 0: Branch setup

- [ ] **Step 1: Create a feature branch**

Run:
```bash
git checkout -b feat/premium-homepage-design
```
Expected: `Switched to a new branch 'feat/premium-homepage-design'`

- [ ] **Step 2: Start the dev server for visual verification (leave running)**

Run: `pnpm dev`
Expected: ready on `http://localhost:3000`. Keep this running in a background terminal for all tasks.

---

## Task 1: Design-token foundations

Add the site-wide primitives every later task consumes: a warm concrete/steel neutral, an elevation shadow scale, restrained texture utilities, a section-spacing scale, and AVIF/WebP output.

**Files:**
- Modify: `src/app/globals.css` (`:root` block ~lines 9-79; `@theme inline` block ~lines 81-155; `@layer components` ~lines 198-226)
- Modify: `next.config.ts`

**Interfaces:**
- Produces (CSS custom properties + Tailwind utilities consumed by later tasks):
  - Colors: `--steel` (#eceff4), `--steel-2` (#e3e8f0) → utilities `bg-steel`, `bg-steel-2`
  - Elevation vars: `--elevation-card`, `--elevation-card-hover`, `--elevation-float` → utilities `shadow-card`, `shadow-card-hover`, `shadow-float`
  - Texture component classes: `.tex-grid`, `.tex-hazard`, `.tex-grain`
  - Spacing scale: `--section-y` (72px) usable as `py-section` utility

- [ ] **Step 1: Add neutral + elevation primitives to `:root`**

In `src/app/globals.css`, inside `:root { ... }`, after the `--warn: #e08a17;` line (line 29), add:

```css
  /* --- premium supporting cast (design pass) --- */
  --steel: #eceff4;   /* warm concrete neutral for light-section backgrounds */
  --steel-2: #e3e8f0; /* slightly deeper step for gradients / seams */

  /* elevation scale (shared, replaces ad-hoc per-component shadows) */
  --elevation-card: 0 1px 2px rgba(14, 23, 38, 0.04), 0 8px 24px -16px rgba(14, 23, 38, 0.30);
  --elevation-card-hover: 0 2px 4px rgba(14, 23, 38, 0.06), 0 22px 46px -22px rgba(14, 23, 38, 0.45);
  --elevation-float: 0 24px 50px -24px rgba(14, 23, 38, 0.60);
```

- [ ] **Step 2: Expose those primitives as Tailwind utilities**

In the `@theme inline { ... }` block, after the `--color-warn: var(--warn);` line (line 144), add:

```css
  --color-steel: var(--steel);
  --color-steel-2: var(--steel-2);

  /* elevation tokens → shadow-card / shadow-card-hover / shadow-float */
  --shadow-card: var(--elevation-card);
  --shadow-card-hover: var(--elevation-card-hover);
  --shadow-float: var(--elevation-float);

  /* section vertical rhythm → py-section */
  --spacing-section: 4.5rem; /* 72px */
```

- [ ] **Step 3: Add restrained texture utilities**

In the `@layer components { ... }` block, after the `.eyebrow { ... }` rule (ends line 203), add:

```css
  /* --- premium texture utilities (use sparingly; must read as subtle) --- */

  /* faint blueprint grid — for light hero/section backdrops */
  .tex-grid {
    background-image:
      linear-gradient(var(--line) 1px, transparent 1px),
      linear-gradient(90deg, var(--line) 1px, transparent 1px);
    background-size: 44px 44px;
  }

  /* diagonal hazard stripes — dark surfaces only, low opacity */
  .tex-hazard {
    background-image: repeating-linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.04) 0 10px,
      transparent 10px 22px
    );
  }

  /* concrete grain — very low-contrast noise for depth on light sections */
  .tex-grain {
    background-image: radial-gradient(
      rgba(14, 23, 38, 0.035) 1px,
      transparent 1px
    );
    background-size: 3px 3px;
  }
```

- [ ] **Step 4: Enable modern image formats**

Replace the body of `next.config.ts` with:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
```

- [ ] **Step 5: Verify build + lint**

Run: `pnpm lint && pnpm build`
Expected: lint clean; build completes with no type errors. (Unused-token warnings are not errors — Tailwind only emits utilities that are referenced, so no CSS bloat.)

- [ ] **Step 6: Commit**

```bash
git add src/app/globals.css next.config.ts
git commit -m "feat(design): add neutral, elevation, texture and spacing token foundations"
```

---

## Task 2: Make scroll-reveal reliable (never leave content invisible)

Current `Reveal` can leave a section stuck at `opacity: 0` if a fast/programmatic scroll skips the IntersectionObserver trigger. Add a failsafe timeout and make the observer forgiving of elements the scroll already carried past the top. This is the motion-bug fix from spec §4.4.

**IMPORTANT (lint):** The current `reveal.tsx` already fails `pnpm lint` with `react-hooks/set-state-in-effect` at line 52 — a *synchronous* `setVisible(true)` in the effect body. This task MUST leave `pnpm lint` passing clean. The code below therefore performs **no synchronous setState in the effect body**: every `setVisible` call happens inside a `setTimeout` or the IntersectionObserver callback (both async), which satisfies the rule. Do not reintroduce a bare `setVisible(...)` directly in the effect body.

**Files:**
- Modify: `src/components/ui/reveal.tsx`

**Interfaces:**
- Consumes: nothing new.
- Produces: same `Reveal` public API (`children, className, delay, as, id, immediate`) — no call-site changes needed anywhere.

- [ ] **Step 1: Replace the observer effect with a hardened version**

In `src/components/ui/reveal.tsx`, replace the entire `useEffect(() => { ... }, [immediate]);` block (lines 42-67) with the following. Note every `setVisible` is inside an async callback (timeout or observer) — this both fixes the reveal bug AND clears the pre-existing lint error:

```tsx
  useEffect(() => {
    // `immediate` reveals are handled entirely by CSS (.reveal-load).
    if (immediate) return;

    const el = ref.current;
    if (!el) return;

    // Failsafe: reveal after 1.2s no matter what, so a fast/programmatic
    // scroll that outruns the observer can never leave content stuck at
    // opacity 0. (setState in a timeout callback, not synchronously in the
    // effect body — required by react-hooks/set-state-in-effect.)
    const failsafe = window.setTimeout(() => setVisible(true), 1200);

    const show = () => {
      setVisible(true);
      window.clearTimeout(failsafe);
    };

    // No IntersectionObserver (rare/legacy): reveal on the next tick.
    // Scheduling via setTimeout (rather than a synchronous effect-body
    // setState) keeps this render-safe and lint-clean.
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(show, 0);
      return () => {
        window.clearTimeout(failsafe);
        window.clearTimeout(t);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Reveal when the element enters the viewport OR has already been
        // scrolled past (its top is above the viewport) — the latter is the
        // case a fast/programmatic scroll would otherwise skip, which is the
        // exact bug this task fixes. IntersectionObserver delivers an initial
        // async callback on observe(), so already-visible elements reveal too.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(el);

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, [immediate]);
```

- [ ] **Step 2: Verify lint + build**

Run: `pnpm lint && pnpm build`
Expected: BOTH clean — `pnpm lint` now passes with zero errors (this task removes the pre-existing `reveal.tsx:52` error), and `pnpm build` compiles with no type errors.

- [ ] **Step 3: Browser verification — fast scroll cannot hide content**

With `pnpm dev` running, open `http://localhost:3000`. Scroll rapidly from top to bottom in one flick, then screenshot each section.
Acceptance: no section (fleet cards, trust, promos, how-it-works, brands) is left blank/at low opacity after the scroll settles. Reload while scrolled halfway down; the visible section is not blank.

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/reveal.tsx
git commit -m "fix(motion): reveal never leaves content invisible on fast/programmatic scroll"
```

---

## Task 3: Fleet cards — real photos + tactile hover + filter-tab polish

Replace the cartoon `EquipmentSvg` in each card with the studio photo, add a hover zoom, and strengthen the active filter tab. (Spec §5.3.)

**Files:**
- Modify: `src/components/equipment/equipment-card.tsx`
- Modify: `src/components/sections/fleet.tsx` (tab `className` only)

**Interfaces:**
- Consumes: `Equipment` from `@/types/booking` (has `id`, `name`, `category`, `availability`, `maker`, `class`, `specs`, `ratePerDay`); photo path convention `/images/fleet/${equipment.id}.png` (Task-provided asset).
- Produces: no exported API change.

- [ ] **Step 1: Swap the SVG thumb for a `next/image` photo**

In `src/components/equipment/equipment-card.tsx`:

Change the imports — remove the `EquipmentSvg` import (line 6) and add `next/image`. The top of the file becomes:

```tsx
import Image from "next/image";
import { cn } from "@/lib/utils";
import { formatPHP } from "@/lib/rental";
import type { Equipment } from "@/types/booking";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookingButton } from "@/components/booking/booking-button";
```

Replace the `EquipmentSvg` line (line 32) — `<EquipmentSvg name={equipment.svg} className="absolute inset-0" />` — with:

```tsx
        <Image
          src={`/images/fleet/${equipment.id}.png`}
          alt={equipment.name}
          fill
          sizes="(min-width:1080px) 25vw, (min-width:860px) 33vw, (min-width:560px) 50vw, 100vw"
          className="object-cover object-center transition-transform duration-500 ease-standard group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
```

- [ ] **Step 2: Upgrade the card shadow to the elevation tokens**

In the same file, in the root `<Card className="...">` (line 13), replace the hover shadow class `hover:shadow-[0_18px_40px_-22px_rgba(14,23,38,0.45)]` with `shadow-card hover:shadow-card-hover`. (Leaves the `-translate-y-1` lift and border-color change intact.)

- [ ] **Step 3: Strengthen the active filter tab**

In `src/components/sections/fleet.tsx`, in the `<TabsTrigger>` `className` (line 76), replace the active-state fragment `data-[state=active]:border-red data-[state=active]:bg-red data-[state=active]:text-white data-[state=active]:shadow-none` with:

```
data-[state=active]:border-red data-[state=active]:bg-red data-[state=active]:text-white data-[state=active]:shadow-[0_6px_16px_-8px_rgba(228,39,43,0.6)]
```

(Adds a subtle red glow so the active category reads as pressed/selected.)

- [ ] **Step 4: Verify lint + build**

Run: `pnpm lint && pnpm build`
Expected: clean. No remaining reference to `EquipmentSvg` in this file.

- [ ] **Step 5: Browser verification**

Open `http://localhost:3000`, scroll to the Fleet section, screenshot.
Acceptance: all 8 cards show real machine photos (no cartoons), the category badge + availability pill still sit over the top corners, the price/CTAs are unchanged, and hovering a card lifts it with a soft shadow and a slight image zoom. Click through a couple of filter tabs — the active tab is filled red with a soft glow; photos still load per category.

- [ ] **Step 6: Commit**

```bash
git add src/components/equipment/equipment-card.tsx src/components/sections/fleet.tsx
git commit -m "feat(fleet): real machine photos, tactile hover, stronger active filter tab"
```

---

## Task 4: Hero — real studio photo in the framed plate

Put the excavator studio shot in the existing framed plate, keep the "READY TO DEPLOY" tag and hatch overlay, retire `HeroExcavator`. (Spec §5.1 option a.)

**Files:**
- Modify: `src/components/sections/hero.tsx`

**Interfaces:**
- Consumes: `/images/fleet/ex320.png`.
- Produces: no API change.

- [ ] **Step 1: Update imports**

In `src/components/sections/hero.tsx`, replace the `HeroExcavator` import (line 2) so the top imports read:

```tsx
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
```

- [ ] **Step 2: Replace the art plate contents**

Replace the whole art-plate `<div className="relative overflow-hidden rounded-[18px] ...">` block (lines 78-91, the one containing the hatch overlay, the "Ready to Deploy" span, and `<HeroExcavator />`) with:

```tsx
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-line bg-white shadow-float">
            <div
              aria-hidden="true"
              className="tex-hazard pointer-events-none absolute inset-0 z-10 opacity-100"
            />
            <span className="absolute left-4 top-4 z-20 rounded-md bg-ink px-3 py-[7px] font-display text-[11px] font-extrabold uppercase tracking-[0.1em] text-white">
              Ready to <span className="text-red">Deploy</span>
            </span>
            <Image
              src="/images/fleet/ex320.png"
              alt="CAT 320 hydraulic excavator, ready to deploy"
              fill
              priority
              sizes="(min-width:860px) 520px, 100vw"
              className="object-cover object-center"
            />
          </div>
```

Note: `tex-hazard` uses white stripes at 4% opacity — on the near-white studio image it stays barely-there, matching the "subtle" texture requirement. The `bg-white` shows only during load. `priority` because this is above the fold.

**Critical — the `fill` image needs a sized parent.** The plate's `<Reveal>` wrapper (the `className="relative max-w-[520px] justify-self-center nav:justify-self-end"` element) is content-sized, so with the old inline SVG gone the plate has no width source and `aspect-[4/3]` collapses to height 0 (invisible image, console warns "has 'fill' and a height value of 0"). Add `w-full` to BOTH the wrapper and the plate div so the wrapper takes a definite width (100% of its grid column, capped at 520px) and the plate's aspect-ratio resolves. Wrapper becomes: `className="relative w-full max-w-[520px] justify-self-center nav:justify-self-end"`. The plate div already carries `w-full` above.

- [ ] **Step 3: Verify lint + build**

Run: `pnpm lint && pnpm build`
Expected: clean. No remaining `HeroExcavator` reference in this file.

- [ ] **Step 4: Browser verification**

Open `http://localhost:3000` (top of page), screenshot the hero.
Acceptance: the right plate shows the real excavator photo filling a 4:3 framed card with the "READY TO DEPLOY" tag top-left and a proper drop shadow; the left copy/stats/search console are unchanged; the image appears immediately on load (no blank flash on hard reload).

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/hero.tsx
git commit -m "feat(hero): real excavator studio photo in the framed plate"
```

---

## Task 5: Trust — branded icon tiles + top accent

Turn the generic outline icons into filled brand tiles and give the bar a deliberate top accent. (Spec §5.4.)

**Files:**
- Modify: `src/components/sections/trust.tsx`

**Interfaces:** no API change.

- [ ] **Step 1: Add a top accent to the section and warm the background**

In `src/components/sections/trust.tsx`, change the `<section>` (line 29) from:

```tsx
    <section className="border-y border-line bg-mist py-14">
```
to:
```tsx
    <section className="relative border-y border-line bg-steel py-14">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-red to-transparent"
      />
```

(The stray closing is handled by the existing `</section>`; you are only inserting the accent span right after the opening tag and swapping `bg-mist`→`bg-steel`.)

- [ ] **Step 2: Convert each icon into a filled brand tile**

Replace the icon wrapper `<div>` (lines 38-40) — the `size-[52px] ... bg-white text-red` block containing `<Icon />` — with:

```tsx
              <div className="flex size-[54px] items-center justify-center rounded-[14px] bg-ink text-white shadow-card ring-1 ring-ink/5 transition-transform duration-300 ease-spring group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                <Icon className="size-6 text-red" strokeWidth={2.25} aria-hidden="true" />
              </div>
```

(Dark ink tile with the red icon — reads as branded/industrial rather than a generic outline; keeps the hover lift.)

- [ ] **Step 3: Verify lint + build**

Run: `pnpm lint && pnpm build`
Expected: clean.

- [ ] **Step 4: Browser verification**

Screenshot the Trust bar.
Acceptance: four dark rounded tiles with red icons on a warm-neutral band, a faint red top accent line, titles/descriptions unchanged, hover still lifts each tile.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/trust.tsx
git commit -m "feat(trust): branded ink icon tiles and red top accent"
```

---

## Task 6: Promos — scene photos as scrimmed backdrops

Replace the flat outline-truck SVGs with the two on-site scene photos behind a color scrim, preserving text legibility. (Spec §5.5.)

**Files:**
- Modify: `src/components/sections/promos.tsx`

**Interfaces:**
- Consumes: `/images/promo-booking.png` (blue card), `/images/promo-project.png` (dark card).
- Produces: no API change.

- [ ] **Step 1: Add the image import**

At the top of `src/components/sections/promos.tsx`, add as the first import:

```tsx
import Image from "next/image";
```

- [ ] **Step 2: Replace the blue card's decorative SVG with a scrimmed photo**

In the "Reserve online" card, delete the entire trailing `<svg ...>...</svg>` block (lines 32-44). Immediately after the card's opening `<div className={`${CARD} ...`}>` tag, insert the photo + scrim as the first children (so they sit behind the text, which is not positioned and will stack above):

```tsx
              <Image
                src="/images/promo-booking.png"
                alt=""
                fill
                sizes="(min-width:860px) 50vw, 100vw"
                className="-z-10 object-cover object-center"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,var(--blue-700)_0%,var(--blue-700)_48%,rgba(30,90,168,0.55)_74%,rgba(30,90,168,0.18)_100%)]"
              />
```

Note: text/heading/CTA already render above because the image + scrim carry `-z-10`. Keep the card's existing `overflow-hidden` and `text-white`.

- [ ] **Step 3: Replace the dark card's decorative SVG with a scrimmed photo**

In the "Big projects" card, delete its trailing `<svg ...>...</svg>` block (lines 68-79). Right after that card's opening `<div className={`${CARD} ...`}>`, insert:

```tsx
              <Image
                src="/images/promo-project.png"
                alt=""
                fill
                sizes="(min-width:860px) 50vw, 100vw"
                className="-z-10 object-cover object-center"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,#0B1320_0%,#0B1320_48%,rgba(20,31,49,0.6)_74%,rgba(11,19,32,0.2)_100%)]"
              />
```

- [ ] **Step 4: Make each card its own stacking context (REQUIRED for the photos to show)**

Add `isolate` to the `CARD` constant (line 4). The card is `position: relative` with `z-index: auto`, so it is NOT its own stacking context — without `isolate`, the `-z-10` image and scrim paint *behind the card's own opaque gradient background* and are invisible. `isolate` (isolation: isolate) makes the card a stacking context so the `-z-10` layers sit correctly above the card background and below the in-flow text. Change:

```
const CARD =
  "relative isolate flex h-full min-h-[190px] flex-col justify-center overflow-hidden rounded-[18px] p-[34px] text-white transition-transform duration-300 ease-spring hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0";
```

The card's existing `bg-[linear-gradient(...)]` stays as a fallback shown only if the image fails. Confirm the text nodes are not given a negative z-index (they must stay in-flow, above the `-z-10` layers).

- [ ] **Step 5: Verify lint + build**

Run: `pnpm lint && pnpm build`
Expected: clean. No `<svg` left in this file.

- [ ] **Step 6: Browser verification**

Screenshot both promo cards.
Acceptance: blue card shows the engineer-with-tablet scene under a blue scrim; dark card shows the multi-machine site scene under a dark scrim; all text and both CTAs remain fully legible (contrast holds); hover lift still works.

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/promos.tsx
git commit -m "feat(promos): on-site scene photos behind color scrims"
```

---

## Task 7: How It Works — connective progress line

Add a horizontal progress line linking the three numbered steps on desktop, refining the existing arrows. (Spec §5.6.)

**Files:**
- Modify: `src/components/sections/how-it-works.tsx`

**Interfaces:** no API change.

- [ ] **Step 1: Wrap the grid with a relative container carrying the connective line**

In `src/components/sections/how-it-works.tsx`, replace the grid opening `<div className="grid grid-cols-1 gap-5 min-[860px]:grid-cols-3">` (line 32) with a relative wrapper that draws a dashed rule behind the cards on desktop:

```tsx
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-[54px] hidden border-t-2 border-dashed border-ink-700 min-[860px]:block"
          />
          <div className="grid grid-cols-1 gap-5 min-[860px]:grid-cols-3">
```

- [ ] **Step 2: Close the new wrapper**

The grid currently closes with a single `</div>` (line 53). Add one more closing `</div>` so both the grid and the new relative wrapper are closed. After this step the structure is: `<div relative> <span line/> <div grid> …cards… </div> </div>`.

- [ ] **Step 3: Lift the number/step above the line**

So the dashed line sits behind the numbers, add `relative` and a subtle backdrop to each number. Change the number `<div>` (line 39) from:

```tsx
              <div className="font-display text-[44px] font-black leading-none text-red">
```
to:
```tsx
              <div className="relative z-[1] font-display text-[44px] font-black leading-none text-red">
```

(The step cards already have `bg-ink-800`, so they naturally mask the line between numbers; this just guarantees stacking.)

- [ ] **Step 4: Verify lint + build**

Run: `pnpm lint && pnpm build`
Expected: clean. Watch for JSX tag-balance errors from Steps 1-2 — build will fail loudly if the extra `</div>` is missing or doubled.

- [ ] **Step 5: Browser verification**

Screenshot the How It Works section at desktop width, then at mobile width (< 860px).
Acceptance: desktop shows a dashed connective line spanning the three steps behind the numbers, with the existing red arrows between cards; mobile stacks the three cards with no stray line. Reveal still fires for all three.

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/how-it-works.tsx
git commit -m "feat(how-it-works): connective progress line across the three steps"
```

---

## Task 8: Brands — refined uniform strip

Elevate the placeholder wordmark strip into a deliberate, uniform treatment. Real manufacturer logo SVGs are not in the repo and carry trademark/asset sourcing concerns, so this task makes the text strip look intentional and leaves a clearly-marked seam to drop real logos in later. (Spec §5.7, adjusted for available assets.)

**Files:**
- Modify: `src/components/sections/brands.tsx`

**Interfaces:**
- Consumes: `BRANDS` from `@/lib/site` (string[]).
- Produces: no API change.

- [ ] **Step 1: Make the strip uniform, quieter, and evenly divided**

Replace the inner brand-row `<div>` (lines 12-21, the `flex flex-wrap ... gap-x-9 ...` block and its `{BRANDS.map(...)}`) with a divider-separated, single-weight row:

```tsx
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {BRANDS.map((brand, i) => (
            <span key={brand} className="flex items-center">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="mr-8 hidden h-4 w-px bg-line-strong min-[560px]:block"
                />
              )}
              <span className="font-display text-[15px] font-bold uppercase tracking-[0.14em] text-muted-2 transition-colors duration-200 hover:text-ink">
                {brand}
              </span>
            </span>
          ))}
        </div>
```

Keep the existing `PLACEHOLDER` comment (line 8) but update it to:

```tsx
        {/* PLACEHOLDER: uniform wordmarks. Swap each <span> for a height-normalized
            monochrome logo SVG when licensed brand assets are available. */}
```

- [ ] **Step 2: Verify lint + build**

Run: `pnpm lint && pnpm build`
Expected: clean.

- [ ] **Step 3: Browser verification**

Screenshot the Brands strip.
Acceptance: brands appear as one calm, evenly-weighted row separated by thin vertical rules (desktop), centered, hovering a name darkens it. Reads as intentional, not leftover placeholder text.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/brands.tsx
git commit -m "feat(brands): refined uniform wordmark strip with divider rules"
```

---

## Task 9: Footer polish, cleanup, responsive & focus audit, final verification

Small footer accent, remove the now-unused cartoon SVG file, and do the site-wide responsive/console/focus sweep. (Spec §5.8, §5.9.)

**Files:**
- Modify: `src/components/layout/site-footer.tsx`
- Delete (if unused): `src/components/equipment/equipment-svg.tsx`

- [ ] **Step 1: Add a top accent to the footer**

In `src/components/layout/site-footer.tsx`, change the opening `<footer>` (line 16) from:

```tsx
    <footer id="contact" className="bg-ink pt-14 text-[#aeb8c6]">
```
to:
```tsx
    <footer id="contact" className="relative bg-ink pt-14 text-[#aeb8c6]">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-red to-transparent"
      />
```

(Adds `relative` and inserts the accent span as the footer's first child, immediately before the existing `<div className="mx-auto max-w-site px-6">` on line 17.)

- [ ] **Step 2: Confirm SVG usage — DO NOT delete (booking modal still uses it)**

Run:
```bash
grep -rn "equipment-svg\|EquipmentSvg\|HeroExcavator" src/
```
Expected: matches ONLY in `src/components/booking/step-equipment.tsx` (the out-of-scope booking modal renders `EquipmentSvg` for its selected-equipment thumbnail). Because that usage remains, **keep `src/components/equipment/equipment-svg.tsx` and the `EquipmentSvgKey` type as-is** — do NOT delete the file and do NOT add a "no longer rendered" comment (the type is still actively rendered by the modal). The homepage goal (no cartoon SVGs on the homepage) is already met by Tasks 3 & 4. No code change in this step.

- [ ] **Step 3: Verify lint + build after deletion**

Run: `pnpm lint && pnpm build`
Expected: clean, no "module not found" for the deleted file.

- [ ] **Step 4: Responsive sweep at three widths**

With `pnpm dev` running, use the browser to load `http://localhost:3000` and capture full-page screenshots at viewport widths **375px**, **768px**, and **1440px** (resize the browser window or use device emulation). Walk every section.
Acceptance at each width: no horizontal overflow/scrollbar; hero copy + photo stack cleanly on mobile; fleet grid reflows (1 → 2 → 3 → 4 columns); promo scrims keep text legible; footer columns stack. Note and fix any section that clips or overflows (most likely candidates: hero photo aspect on narrow screens, promo text over image on mobile — if contrast drops on mobile, deepen the scrim's second color stop opacity by ~0.08).

- [ ] **Step 5: Console + focus audit**

In the browser devtools console, reload and confirm **no errors or warnings** introduced by this pass (e.g. `next/image` missing-`sizes`, aspect-ratio, or `alt` warnings). Tab through the page: every interactive control (nav links, tabs, card buttons, search fields, promo CTAs, footer links) shows the blue focus-visible ring.
Acceptance: zero new console errors/warnings; visible focus ring on all interactive elements.

- [ ] **Step 6: Full-page before/after screenshot for review**

Capture one full-page desktop screenshot at 1440px for the PR description.

- [ ] **Step 7: Commit**

Commit only the footer change (plus any small fixes the responsive sweep required). Use explicit paths — do NOT `git add -A` (avoids sweeping scratch/untracked files):

```bash
git add src/components/layout/site-footer.tsx
git commit -m "feat(footer): red top accent; homepage responsive & a11y sweep"
```

---

## Task 10: Image weight check (guardrail)

The source PNGs are 1.7–2.2 MB. `next/image` serves optimized AVIF/WebP at request time, so page weight is controlled — but verify it actually is.

- [ ] **Step 1: Verify optimized delivery in the browser**

With a production-like build (`pnpm build && pnpm start`), open `http://localhost:3000`, open devtools → Network → Img. Reload.
Acceptance: fleet/hero/promo images are served from `/_next/image?...` as `image/avif` or `image/webp` (not the raw `.png`), each transferred well under the source size (typically < 150 KB at rendered dimensions). If any raw 2 MB `.png` is fetched directly, the component is missing `next/image` — fix it.

- [ ] **Step 2: If needed, note follow-up**

If image weight is still high, add a follow-up note to the PR (source PNGs could be pre-resized to ~1600px and re-exported) — do not block this pass on it.

---

## Self-Review (completed by plan author)

**Spec coverage:**
- §3 real photography / assets → Tasks 3, 4, 6 (+ §3.1 naming used throughout, §3.3 optimization → Task 10).
- §4.1 palette (red primary, richer surrounds) → Task 1 (`--steel`, elevation, texture) applied in 4/5/6.
- §4.2 elevation scale → Task 1, applied Tasks 3, 4, 5.
- §4.3 texture → Task 1 utilities, applied Task 4 (`tex-hazard`).
- §4.4 motion fix + hover → Task 2 (reveal), Task 3 (card hover).
- §4.5 spacing rhythm → Task 1 (`--spacing-section`); note existing sections already use `py-[72px]`, so the token is available for future rescale without churning every section this pass (no gap — rhythm is already consistent at 72px).
- §5.1 hero → Task 4. §5.2 search console (light touch, no change required — already strongest element; explicitly left as-is). §5.3 fleet → Task 3. §5.4 trust → Task 5. §5.5 promos → Task 6. §5.6 how-it-works → Task 7. §5.7 brands → Task 8. §5.8 footer → Task 9. §5.9 cross-cutting (responsive, focus/console, button audit) → Task 9.
- §6 out-of-scope (booking modal, new pages, dark mode, fleet data) → respected; Task 9 explicitly keeps the data model.

**Placeholder scan:** No "TBD/TODO/handle edge cases" left; every code step shows exact code and exact file anchors. The one intentional, labeled placeholder is the Brands wordmark seam (Task 8) — flagged because licensed logo SVGs are not available assets.

**Type/name consistency:** Token names (`--steel`, `shadow-card`, `shadow-card-hover`, `shadow-float`, `tex-hazard`, `tex-grid`, `tex-grain`) are defined in Task 1 and referenced identically in Tasks 3-5. Image path convention `/images/fleet/${equipment.id}.png` matches the spec asset table and `src/lib/fleet.ts` ids. `Reveal` public props unchanged (Task 2), so no call-site drift.

**Known deviation from spec:** §5.7 asked for real manufacturer logos; assets don't exist in-repo and carry trademark concerns, so Task 8 delivers a refined wordmark strip with an explicit drop-in seam instead. Flagged for user awareness.
