# MBD-JR — Premium Homepage Design Pass

**Date:** 2026-07-16
**Author:** John Vincent Talam (with Claude)
**Status:** Draft for review
**Scope:** Homepage (`src/app/page.tsx`) — all sections, plus site-wide design foundations

---

## 1. Goal

Make the site read as a **serious, established, premium heavy-equipment company** — elevate
credibility and quality perception. This is an aesthetic/brand-led pass, not a conversion
experiment and not a rebuild.

The current site already has strong bones: a coherent brand token system, a distinctive
"engineering control-panel" concept (dark search console, blueprint grid, "READY TO DEPLOY"
tag, numbered dark How-It-Works steps), a well-built booking modal, and solid accessibility
basics (focus rings, reduced-motion fallbacks, `sr-only`). The problem is finish, not
foundation: cartoon-clipart machinery, flat pure-white surfaces, uniform vertical rhythm,
and a motion bug that can leave content invisible.

## 2. Design Direction — "Refined Industrial"

**Evolve** the existing control-panel concept to premium rather than redesigning it. Keep
what works (structure, concept, booking flow); raise the finish everywhere; put real iron
in it. Chosen over "Editorial/Immersive" (bigger rebuild, over-dependent on day-one photo
quality) and "Technical/Spec-sheet" (distinctive but risks reading cold/niche).

## 3. Machinery Visuals — Real Fleet Photography

The machine is the product. Real photography of MBD-JR's own fleet is the single biggest
credibility lever. Because real photos take time to shoot, the design must be **photo-ready
and phased**: it looks premium today with dignified placeholders and gets better the day
real images land.

### 3.1 Shot spec (one-page brief for the field team)
Every machine must look like one family:
- **Angle:** consistent 3/4 front, machine oriented "facing into" the page content.
- **Framing:** subject fills ~80% of frame, centered.
- **Backdrop:** ONE of — seamless light-grey/concrete studio backdrop, OR a clean on-site
  environment. Pick one and hold it across the whole fleet. Do not mix.
- **Lighting:** even, neutral, no harsh single-source shadows; avoid heavy color casts.
- **Output:** high-res, consistent focal length; delivered so the design can apply its own
  shadow/treatment.

### 3.2 Aspect ratios (locked — so real photos drop in with no reflow)
- Hero framed plate: ~4:3
- Fleet card image: 16:10
- Promo card imagery: to be set per layout (see §5.5)

### 3.3 Placeholder policy
Until real photos exist, use a **dignified "photo pending" plate** that matches the frame,
aspect ratio, and brand (refined industrial treatment — NOT the current cartoon SVG). The
existing `equipment-svg.tsx` illustrations are retired from hero/fleet/promo hero slots.
(They may optionally survive as small supporting iconography only if they read as branded,
not clipart — otherwise retire entirely.)

## 4. Site-wide Foundations

These touch every section and should be built first.

### 4.1 Palette — red stays primary and loud
**Decision (locked):** Red remains the dominant brand color — CTAs, prices, eyebrows,
accents, and section framing where it earns it. Do NOT reduce or demote red.

The premium lift comes from a **richer supporting cast**, not less red:
- Deeper, more considered ink/dark surfaces.
- Add a warm **concrete/steel neutral** so light sections aren't flat pure-white.
- Real texture and depth behind the red.

Rationale: red currently reads slightly cheap because it sits on flat pure-white next to
cartoon graphics. The same red against real photography, depth, and warmer neutrals reads
bold and premium. Existing brand primitives in `src/app/globals.css` (`--red`, `--blue`,
`--ink`, `--mist`, etc.) are the starting point; add the concrete/steel neutral and any
depth tokens here so the whole site rescales from one place.

### 4.2 Elevation scale
Define a real elevation scale with shared shadow tokens (card rest → card hover → floating
console/dialog) instead of the current ad-hoc per-component `shadow-[...]` values. Applied
consistently across fleet cards, promo cards, the search console, and the booking modal.

### 4.3 Texture (with restraint)
Push the industrial motif carefully — texture should add depth, never noise:
- Refine the existing blueprint grid overlay.
- Sparing hazard-stripe accents on dark surfaces only.
- Faint concrete grain on light sections for depth.
Restraint is a hard requirement: any single texture must be subtle enough to miss on a
first glance.

### 4.4 Motion reliability + tactility
- **Fix the scroll-reveal bug (required).** Current `Reveal` (`src/components/ui/reveal.tsx`)
  + Lenis + IntersectionObserver can leave sections stuck at `opacity: 0` during fast
  scrolls. Fixes: (a) a failsafe that reveals after a timeout regardless of the observer,
  (b) once-revealed-stays-revealed, (c) lower/robust trigger threshold. Content must NEVER
  be stuck invisible. Reduced-motion path stays as-is.
- **Tactile card hover:** lift + ring/border highlight + subtle image zoom on fleet cards.

### 4.5 Spacing rhythm
Establish a vertical section-padding scale so section-to-section rhythm is intentional and
consistent, replacing the current near-uniform stacking.

## 5. Per-surface Treatments

### 5.1 Hero (`src/components/sections/hero.tsx`)
Keep the two-column structure. Right plate holds the real hero machine on the shot-spec
backdrop; keep the "READY TO DEPLOY" tag; refine the frame (inner border + proper elevation
shadow). Tighten the stats row (subtle divider/treatment). Copy stays in spirit ("BUILD
BIG. RENT SMARTER.").

### 5.2 Search console (`src/components/sections/search-bar.tsx`)
Already the strongest element — light touch only: placeholder-text contrast, refined field
focus states, keep the raised-console top seam and pulsing red status dot.

### 5.3 Fleet cards (`src/components/equipment/equipment-card.tsx`, `fleet.tsx`)
- Photo replaces cartoon SVG (16:10, `object-cover`, subtle hover zoom).
- Category tag + availability badge stay overlaid on the image.
- Tighten hierarchy: name (display) → brand/class (muted caps) → spec chips → **prominent
  red price** → dual CTA (Book Now / Details).
- Equal card heights; hover lift + ring per §4.4.
- Stronger active filter-tab state and hover.

### 5.4 Trust (`src/components/sections/trust.tsx`)
Replace generic outline icons with a branded treatment (filled/duotone icons in ink or blue
tiles). Add thin dividers between the four items and a subtle top accent so it reads as a
deliberate trust bar.

### 5.5 Promos (`src/components/sections/promos.tsx`)
Keep the blue + dark two-card layout. Replace the flat outline-truck graphic with real
machinery photo or textured backing; sharpen CTA hierarchy ("Start a booking" /
"Request a project quote").

### 5.6 How It Works (`src/components/sections/how-it-works.tsx`)
Strong already. Add a connective progress line between the three numbered steps, refine the
arrows, and ensure reveal fires reliably (per §4.4).

### 5.7 Brands (`src/components/sections/brands.tsx`)
Fast credibility win: replace grey text wordmarks with actual manufacturer logos —
monochrome, height-normalized, in a proper logo strip (optional hover-to-color). Reads as
"we run real brands," not placeholder text.

### 5.8 Footer (`src/components/layout/site-footer.tsx`)
Mostly fine. Minor: subtle top accent/texture and link hover-state polish. Low priority.

### 5.9 Cross-cutting
- Button + focus-state audit for consistency across variants.
- Genuine mobile/responsive pass — verify small screens on a real device/viewport (header
  collapses at the 860px nav breakpoint; live shrink below it was not verifiable in this
  session).

## 6. Out of Scope (this pass)
- Booking modal premium polish (homepage-only pass; modal is functionally solid).
- Conversion/A-B experimentation.
- New pages/routes beyond the homepage.
- Dark mode (site is intentionally light-only).
- Backend/data changes to the fleet source (`src/lib/fleet`).

## 7. Build Sequencing
1. **Foundations** — palette supporting-cast + neutrals, elevation/shadow tokens, texture
   utilities, photo-system (aspect ratios + placeholder component), scroll-reveal fix.
2. **Hero + Fleet cards** — highest visual impact.
3. **Trust + Promos + How It Works + Brands.**
4. **Footer + responsive/mobile sweep + focus/button audit.**

## 8. Success Criteria
- Homepage reads as premium/credible: no clipart, real (or dignified placeholder) machinery
  throughout, depth and texture replacing flat white.
- Red remains the dominant, confident brand color.
- Scroll-reveal never leaves content invisible; fleet cards have tactile hover.
- Real fleet photos can be dropped into locked aspect-ratio slots with zero layout reflow.
- Consistent elevation, spacing rhythm, and focus/hover states site-wide.
- Verified on desktop and mobile.
