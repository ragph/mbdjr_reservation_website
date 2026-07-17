# Performance Optimization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stop the homepage downloading the booking/validation stack and 21 MB of PNGs before it is usable, with no visual or behavioural change.

**Architecture:** Two JS entry points pull the same heavy libraries into first paint — `BookingProvider` (always renders a closed dialog) and `ContactForm` (rendered on the page). Both get deferred behind a mount gate: the dialog mounts on first `openBooking()` with its chunk prefetched on idle; the form mounts when it scrolls into view behind a height-matched skeleton. Separately, the 11 source PNGs are converted to WebP.

**Tech Stack:** Next.js 16.2.10 (App Router, Turbopack), React 19.2, `next/dynamic`, `sharp` (dev-only), Tailwind v4.

## Global Constraints

- **Parity is mandatory.** Defer, never remove. Lenis smooth scroll, hero parallax, and `Reveal` scroll animations must behave exactly as they do today.
- **Never trust the optimizer to exist.** Hosting is undecided; image work must pay off with or without the `next/image` optimizer running.
- **No test runner exists in this repo** (no `test` script, no vitest/jest/playwright). Do not add one — it is out of scope. The red/green cycle in this plan is driven by `scripts/measure-initial-js.mjs`, which exits non-zero while booking libraries remain in the initial payload. Behavioural checks are performed by driving the running app.
- **`dynamic()` alone defers nothing.** Per `node_modules/next/dist/docs/01-app/02-guides/lazy-loading.md`, an always-rendered dynamic component still downloads immediately. Every deferral here depends on *conditional mounting*.
- **`ssr: false` is illegal in Server Components** (same doc). It may only appear in a file carrying `"use client"`.
- Reference spec: `docs/superpowers/specs/2026-07-17-performance-optimization.md`.
- Baseline to beat: **1254.0 KB** across 9 chunks referenced by `index.html`; **21 MB** in `public/`.

---

### Task 1: Measurement harness

Builds the instrument everything else is judged by. Without this, every later claim is an assertion rather than a measurement.

**Files:**
- Create: `scripts/measure-initial-js.mjs`
- Modify: `package.json` (scripts block)

**Interfaces:**
- Produces: `pnpm measure:js` — prints a per-chunk table and `TOTAL initial JS: <n> KB`. Exits `1` if any booking/validation library is reachable from the initial HTML, `0` once none are. Later tasks use exit code as the pass/fail gate.

- [ ] **Step 1: Write the measurement script**

Create `scripts/measure-initial-js.mjs`:

```js
#!/usr/bin/env node
/**
 * Reports the JS the homepage downloads before it is usable: every chunk the
 * prerendered index.html references, and whether the booking/validation stack
 * is among them.
 *
 * Exits 1 while any booking library is reachable from the initial HTML, so this
 * doubles as the acceptance gate for the deferral work. Run `next build` first.
 */
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const HTML = path.join(".next", "server", "app", "index.html");
const STATIC = path.join(".next", "static");

// One distinctive string per library. These survive minification because they
// are string literals in the library source, not identifiers.
const FINGERPRINTS = {
  zod: "ZodError",
  "react-hook-form": "shouldUnregister",
  "date-fns": "startOfMonth",
  "react-day-picker": "rdp-",
};

const html = await readFile(HTML, "utf8").catch(() => null);
if (html === null) {
  console.error(`Could not read ${HTML}. Run \`pnpm build\` first.`);
  process.exit(2);
}

const refs = [
  ...new Set([...html.matchAll(/chunks\/[A-Za-z0-9_-]+\.js/g)].map((m) => m[0])),
].sort();

const rows = [];
const found = new Map();
let total = 0;

for (const ref of refs) {
  const file = path.join(STATIC, ref);
  const { size } = await stat(file).catch(() => ({ size: 0 }));
  total += size;
  rows.push({ chunk: ref.replace("chunks/", ""), KB: +(size / 1024).toFixed(1) });

  const source = await readFile(file, "utf8").catch(() => "");
  for (const [lib, needle] of Object.entries(FINGERPRINTS)) {
    if (source.includes(needle)) found.set(lib, ref.replace("chunks/", ""));
  }
}

rows.sort((a, b) => b.KB - a.KB);
console.table(rows);
console.log(`${refs.length} chunks referenced by index.html`);
console.log(`TOTAL initial JS: ${(total / 1024).toFixed(1)} KB (uncompressed)`);

if (found.size === 0) {
  console.log("\nPASS — no booking/validation libraries in the initial payload.");
  process.exit(0);
}

console.log("\nFAIL — booking/validation libraries still in the initial payload:");
for (const [lib, chunk] of found) console.log(`  ${lib.padEnd(18)} → ${chunk}`);
process.exit(1);
```

- [ ] **Step 2: Add the npm script**

In `package.json`, add to `"scripts"` (keep existing entries):

```json
    "measure:js": "node scripts/measure-initial-js.mjs"
```

- [ ] **Step 3: Run it to establish the failing baseline**

```bash
pnpm build && pnpm measure:js
```

Expected: `TOTAL initial JS: 1254.0 KB` across 9 chunks, then `FAIL` listing all four libraries (`zod`, `react-hook-form`, `date-fns`, `react-day-picker`) pointing at `44wckk3lqc_7l.js`. Exit code 1. **This red state is the point of the task** — confirm it before moving on.

Chunk hashes change between builds. If the names differ from the spec's table, that is expected; only the total and the FAIL list matter.

- [ ] **Step 4: Commit**

```bash
git add scripts/measure-initial-js.mjs package.json
git commit -m "chore(perf): add initial-JS measurement harness

Reports the chunks index.html references and fails while the booking
stack is among them. This is the gate the deferral work is judged by."
```

---

### Task 2: Defer the booking dialog

**Files:**
- Modify: `src/components/booking/booking-provider.tsx` (whole file replaced)

**Interfaces:**
- Consumes: `pnpm measure:js` from Task 1.
- Produces: `useBooking()` and `openBooking(equipmentId?, mode?)` keep their exact current signatures. `BookingButton` and `EquipmentDetailsDialog` call them and must not change.

- [ ] **Step 1: Replace `booking-provider.tsx`**

The `mounted` flag is the whole point: it is latched true forever on first open, never reset. Unmounting on close would discard the loaded chunk and break Radix's exit animation.

```tsx
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";

export type BookingMode = "booking" | "custom";

/**
 * The dialog is the page's heaviest dependency by a wide margin (react-day-picker,
 * date-fns, zod, react-hook-form) and nobody sees it until they book. It is loaded
 * on first open instead of on page load.
 *
 * `dynamic()` alone would not achieve that: an always-rendered dynamic component
 * still downloads immediately, it just lands in its own chunk. The deferral comes
 * from the `mounted` gate below.
 */
const BookingDialog = dynamic(
  () =>
    import("@/components/booking/booking-dialog").then((m) => m.BookingDialog),
  { ssr: false },
);

interface BookingContextValue {
  /** Open the booking dialog, optionally pre-selecting an equipment id. */
  openBooking: (equipmentId?: string, mode?: BookingMode) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a <BookingProvider>");
  }
  return ctx;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  // Latched on first open and never cleared — see the note on BookingDialog.
  const [mounted, setMounted] = useState(false);
  const [equipmentId, setEquipmentId] = useState<string | undefined>(undefined);
  const [mode, setMode] = useState<BookingMode>("booking");

  const openBooking = useCallback(
    (id?: string, nextMode: BookingMode = "booking") => {
      setEquipmentId(id);
      setMode(nextMode);
      setMounted(true);
      setOpen(true);
    },
    [],
  );

  // Warm the chunk once the page is idle, so the first click opens instantly
  // rather than waiting on a fetch. Same specifier as the dynamic() import
  // above, so the bundler resolves both to one chunk and this is a cache fill
  // rather than a second download.
  useEffect(() => {
    const prefetch = () => {
      void import("@/components/booking/booking-dialog");
    };

    // requestIdleCallback is absent in Safari; typed locally so this compiles
    // regardless of the DOM lib version in play.
    const w = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(prefetch, { timeout: 3000 });
      return () => w.cancelIdleCallback?.(id);
    }

    const t = window.setTimeout(prefetch, 2000);
    return () => window.clearTimeout(t);
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      {mounted && (
        <BookingDialog
          open={open}
          onOpenChange={setOpen}
          equipmentId={equipmentId}
          mode={mode}
        />
      )}
    </BookingContext.Provider>
  );
}
```

- [ ] **Step 2: Re-measure**

```bash
pnpm build && pnpm measure:js
```

Expected: `TOTAL initial JS` drops well below 1254.0 KB. Still `FAIL`, but the list should now be **only** `zod` and `react-hook-form` — `date-fns` and `react-day-picker` are booking-only and must be gone. If either still appears, something else imports them; find it with `grep -rn "date-fns\|react-day-picker" src` before continuing.

Record the new total — Task 5 reports it.

- [ ] **Step 3: Verify the dialog still works in the running app**

```bash
pnpm dev
```

In the browser at `http://localhost:3000`, confirm all of:
1. **Header "Request Booking"** opens the dialog.
2. **A fleet card's "Book now"** opens it with that machine preselected in step 1.
3. **Details dialog → "Book this machine"** still hands off (it closes, then opens booking after ~260ms).
4. **All four steps** run: equipment/dates → contact → review → success.
5. **The open animation still plays** — the dialog scales/fades in, it does not snap. This is the main regression risk of mounting a dialog already-open.
6. **Background scroll is locked** while open, and restored on close.
7. Close and reopen — still instant.

- [ ] **Step 4: Commit**

```bash
git add src/components/booking/booking-provider.tsx
git commit -m "perf(booking): load the booking dialog on first open

The dialog is the page's heaviest dependency and starts closed, but a
static import pulled react-day-picker, date-fns, zod and react-hook-form
into first paint regardless. It now mounts on first openBooking(), with
its chunk prefetched on idle so the first click still opens instantly.

Deferring the render was never enough — an always-rendered dynamic()
component still downloads. The mount gate is what defers the bytes."
```

---

### Task 2b: Remove the hidden search console's static import

**Added mid-execution.** Task 2 measured flat (1253.7 → 1255.7 KB) with `date-fns` and `react-day-picker` still in the initial payload. Root cause: a **third** entry point into the booking stack that this plan's §2.1 analysis missed — `fleet.tsx` statically imports `SearchBar`, which imports `DateRangePicker` → `react-day-picker` + `date-fns`. It is rendered inside `<div className="hidden">` (commit `f383381`), so it is CSS-hidden but fully bundled *and* hydrated.

The plan claimed two entry points. There are three. Task 2's implementation is correct and unchanged by this — the shared libraries simply cannot leave while `SearchBar` holds them.

**Decision (user, mid-execution):** remove the usage from `fleet.tsx`; leave `search-bar.tsx` on disk untouched. Nothing visible changes — it is `display:none` today — so the parity constraint holds. Re-enabling later means restoring the import and the block from `f383381`.

**Files:**
- Modify: `src/components/sections/fleet.tsx` — delete the `SearchBar` import (line 9) and the hidden `<div>` block wrapping it
- Do NOT modify: `src/components/sections/search-bar.tsx` (stays on disk for future re-enable)

- [ ] **Step 1: Remove the import and the hidden block**

In `src/components/sections/fleet.tsx`, delete the import on line 9:

```tsx
import { SearchBar, type ClassFilter } from "@/components/sections/search-bar";
```

`ClassFilter` is still used by this file's `classFilter` state and the `ANY` constant, so re-import the type only, from the same module:

```tsx
import type { ClassFilter } from "@/components/sections/search-bar";
```

Then delete the hidden block and the fragment that only existed to host it:

```tsx
      {/* Search console hidden for now — re-enable by removing the `hidden` wrapper. */}
      <div className="hidden">
        <SearchBar
          onSearch={(cat, cls) => {
            setCategory(cat);
            setClassFilter(cls);
            scrollToFleet();
          }}
          onAdvanced={scrollToFleet}
        />
      </div>
```

Removing it leaves `scrollToFleet` with no caller — if so, remove it and the now-unused `useLenis` import too. `pnpm exec eslint src` will tell you; do not leave dead code behind.

Leave a comment where the block was, so the next reader knows the console exists and why it is not here:

```tsx
      {/* The search console lives in search-bar.tsx but is not mounted: it was
          parked in f383381, and importing it drags react-day-picker + date-fns
          into first paint. Restore the import and block from f383381 to re-enable. */}
```

- [ ] **Step 2: Re-measure — expect green**

```bash
pnpm build && pnpm measure:js
```

Expected: `PASS`, exit 0 — all four libraries gone, given Task 3 has already deferred the contact form. If run before Task 3, expect `zod` + `react-hook-form` still listed and `date-fns` + `react-day-picker` gone.

- [ ] **Step 3: Verify the fleet section still works**

```bash
pnpm dev
```

The search console is invisible today, so nothing should look different. Confirm: category tabs still filter, tabs still scroll sideways at phone width, and the fleet grid still renders all 8 machines.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/fleet.tsx
git commit -m "perf(fleet): drop the hidden search console's static import

The console was parked behind \`display:none\` in f383381 but still
imported, bundled and hydrated — dragging react-day-picker and date-fns
into first paint for UI nobody can see. Deferring the booking dialog
could not evict them while this held the door open.

search-bar.tsx stays on disk; restore the import and block from f383381
to bring it back."
```

---

### Task 3: Defer the contact form

`contact.tsx` is a Server Component, so `ssr: false` cannot live there. This task adds the thin client wrapper that can own it.

**Files:**
- Create: `src/components/sections/contact-form-lazy.tsx`
- Modify: `src/components/sections/contact.tsx:4` (import) and `:82` (usage)

**Interfaces:**
- Consumes: `ContactForm` (named export, no props) from `src/components/sections/contact-form.tsx` — unchanged by this task.
- Produces: `ContactFormLazy` (named export, no props), a drop-in replacement for `<ContactForm />`.

- [ ] **Step 1: Create `contact-form-lazy.tsx`**

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

/**
 * The form drags zod + react-hook-form (~hundreds of KB) into the page, and it
 * sits at the very bottom — most visitors never reach it. It is loaded when it
 * comes near the viewport instead of on page load.
 *
 * The section's heading, phone, email and address stay server-rendered in
 * contact.tsx; only the fields are deferred.
 */
const ContactForm = dynamic(
  () => import("@/components/sections/contact-form").then((m) => m.ContactForm),
  { ssr: false, loading: () => <ContactFormSkeleton /> },
);

/**
 * Mirrors ContactForm's grid structure — same columns, gaps, and control
 * heights — so the swap doesn't shift the page. Verify against the real form
 * rather than trusting these numbers: the submit button is `h-auto` (its height
 * comes from padding), so it can't be derived from the class list alone.
 */
function ContactFormSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-1 gap-3.5 min-[520px]:grid-cols-2"
    >
      {/* name, company, email, phone */}
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="grid content-start gap-2">
          <div className="h-3.5 w-24 rounded bg-mist" />
          <div className="h-11 rounded-md border border-line bg-mist" />
        </div>
      ))}
      {/* message */}
      <div className="grid content-start gap-2 min-[520px]:col-span-2">
        <div className="h-3.5 w-20 rounded bg-mist" />
        <div className="min-h-[120px] rounded-md border border-line bg-mist" />
      </div>
      {/* footer note + submit */}
      <div className="flex flex-col gap-3 min-[520px]:col-span-2 min-[520px]:flex-row min-[520px]:items-center min-[520px]:justify-between">
        <div className="h-3.5 w-64 max-w-full rounded bg-mist" />
        <div className="h-[45px] w-full rounded-lg bg-mist min-[520px]:w-[150px]" />
      </div>
    </div>
  );
}

export function ContactFormLazy() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No IntersectionObserver (rare/legacy): just load it. Scheduled via
    // setTimeout rather than a synchronous setState in the effect body, which
    // react-hooks/set-state-in-effect forbids (same pattern as Reveal).
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(t);
    }

    // Generous rootMargin: start fetching before the form is on screen, so the
    // skeleton is usually already replaced by the time it is looked at.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{inView ? <ContactForm /> : <ContactFormSkeleton />}</div>;
}
```

- [ ] **Step 2: Point `contact.tsx` at the wrapper**

In `src/components/sections/contact.tsx`, replace the import on line 4:

```tsx
import { ContactFormLazy } from "@/components/sections/contact-form-lazy";
```

and the usage on line 82:

```tsx
            <ContactFormLazy />
```

Change nothing else in the file — the heading, copy, and `CHANNELS` list must stay server-rendered.

- [ ] **Step 3: Re-measure — expect green**

```bash
pnpm build && pnpm measure:js
```

Expected: `PASS — no booking/validation libraries in the initial payload.` Exit code 0.

If `zod` or `react-hook-form` still appear, a third importer exists. Find it: `grep -rln "zod\|react-hook-form" src/components src/app`. Note `src/app/api/*/route.ts` importing zod is fine — server routes are not in the client payload.

- [ ] **Step 4: Verify no layout shift, and that the form works**

```bash
pnpm dev
```

1. Load `http://localhost:3000` and scroll slowly to the contact section. **The card must not jump** as the skeleton is replaced. If it does, measure both and reconcile — in DevTools, `$0.scrollHeight` on the skeleton's wrapper `div`, then again once the form has mounted. Adjust the skeleton's heights (most likely the `h-[45px]` submit placeholder) until they match.
2. Submit the form with valid values → success state renders.
3. Submit with an empty required field → validation messages appear.
4. Hard-reload directly at `#contact` (form starts in view) → it loads without the skeleton sticking.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/contact-form-lazy.tsx src/components/sections/contact.tsx
git commit -m "perf(contact): load the enquiry form when it scrolls into view

The form pulls zod + react-hook-form into first paint while sitting at
the bottom of the page. It now mounts on approach behind a height-matched
skeleton. contact.tsx is a Server Component and cannot hold ssr:false, so
the gate lives in a thin client wrapper.

Contact details stay server-rendered; only the fields need JS."
```

---

### Task 4: Convert source images to WebP

**Files:**
- Create: `scripts/optimize-images.mjs`
- Modify: `package.json` (add `sharp` to `devDependencies` + a script)
- Modify: `src/components/sections/hero.tsx:30`
- Modify: `src/components/sections/promos.tsx:20` and `:54`
- Modify: `src/components/equipment/equipment-card.tsx:34`
- Modify: `src/components/equipment/equipment-details-dialog.tsx:95`
- Modify: `src/components/booking/step-equipment.tsx:61`
- Delete (Step 6, only after review): `public/images/*.png`, `public/images/fleet/*.png`

That is **6 references across 5 files** (`promos.tsx` has two). The spec says "5 references"; it meant 5 files. Six is correct.

**Interfaces:**
- Produces: `public/images/**/*.webp` at the same basenames, so the `/images/fleet/${id}.webp` lookup convention survives unchanged.

- [ ] **Step 1: Install sharp as a dev dependency**

```bash
pnpm add -D sharp
```

`sharp@0.34.5` is already in the pnpm store — it is an `optionalDependency` of Next itself. The expectation going in was that this would download nothing, but unpinned `pnpm add -D sharp` resolved to the latest `^0.35.3` instead of matching the store's `0.34.5`, so it *did* download a second copy (plus duplicate `@img/sharp-*` platform binaries) rather than reusing what was already there. It is needed anyway because pnpm only symlinks *direct* dependencies into `node_modules/`, so `import sharp from "sharp"` does not currently resolve from a project script. Pin to `^0.34.5` explicitly (`pnpm add -D sharp@^0.34.5`) to dedupe against Next's own copy instead.

Dev-only is correct and does not weaken production image optimization: Next pulls its own copy through that optional dependency regardless of what this project declares.

- [ ] **Step 2: Write the conversion script**

Note it does **not** delete the PNGs — quality gets reviewed first (Step 4).

```js
#!/usr/bin/env node
/**
 * Converts public/images/**\/*.png to WebP at the same dimensions.
 *
 * These are photographs stored losslessly, which is the worst case for PNG.
 * Deliberately does not delete the originals — review the output first, then
 * remove them in a separate step.
 */
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.join("public", "images");
const QUALITY = 82;

async function* pngs(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* pngs(full);
    else if (entry.name.endsWith(".png")) yield full;
  }
}

let before = 0;
let after = 0;

for await (const png of pngs(ROOT)) {
  const webp = png.replace(/\.png$/, ".webp");
  const { size: b } = await stat(png);
  await sharp(png).webp({ quality: QUALITY }).toFile(webp);
  const { size: a } = await stat(webp);
  before += b;
  after += a;
  console.log(
    `${png.padEnd(38)} ${(b / 1048576).toFixed(2)} MB → ${(a / 1024).toFixed(0)} KB`,
  );
}

console.log(
  `\nTOTAL ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(2)} MB`,
);
```

- [ ] **Step 3: Add the npm script and run it**

In `package.json` `"scripts"`:

```json
    "optimize:images": "node scripts/optimize-images.mjs"
```

```bash
pnpm optimize:images
```

Expected: 11 lines, each ~2 MB → roughly 100–300 KB, and a total dropping from ~21 MB to under ~3 MB.

- [ ] **Step 4: Review quality before deleting anything**

Open the largest few at full size — `public/images/hero-excavator.webp`, `fleet/jcb3cx.webp`, `promo-project.webp` — against their `.png` originals. Look at the machines' edges and any sky gradients (banding shows there first). If any look degraded, re-run with `QUALITY = 90` and compare again. **Do not proceed until satisfied** — the originals are about to be deleted.

- [ ] **Step 5: Update the 6 references**

`src/components/sections/hero.tsx:30`:

```tsx
          src="/images/hero-excavator.webp"
```

`src/components/sections/promos.tsx:20`:

```tsx
                src="/images/promo-booking.webp"
```

`src/components/sections/promos.tsx:54`:

```tsx
                src="/images/promo-project.webp"
```

`src/components/equipment/equipment-card.tsx:34`:

```tsx
          src={`/images/fleet/${equipment.id}.webp`}
```

`src/components/equipment/equipment-details-dialog.tsx:95`:

```tsx
              src={`/images/fleet/${equipment.id}.webp`}
```

`src/components/booking/step-equipment.tsx:61`:

```tsx
              src={`/images/fleet/${selected.id}.webp`}
```

Verify none were missed — this must print nothing:

```bash
grep -rn "\.png" src --include=*.tsx --include=*.ts
```

- [ ] **Step 6: Delete the PNGs**

```bash
git rm public/images/*.png public/images/fleet/*.png
du -sh public
```

Expected: `public` is now a few MB rather than 21 MB.

- [ ] **Step 7: Verify every image still renders**

```bash
pnpm dev
```

Check all four surfaces — a missed reference shows as a broken image, and each of these reads from a different call site:
1. **Hero** photo renders, and still parallaxes on scroll.
2. **Both promo cards** render their backgrounds.
3. **Every fleet card** thumbnail renders (all 8 — switch category tabs to see them).
4. **Details dialog** photo, and the **booking modal's** step-1 thumbnail.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "perf(images): convert source photos from PNG to WebP

Eleven photographs were stored losslessly at ~2 MB each. WebP at q82 cuts
public/ from 21 MB to a few MB at the same dimensions.

Worth doing regardless of where this lands: next/image would convert these
at request time on a Node host, but on a static export the optimizer never
runs and the raw PNGs would go straight to the browser.

The PNG blobs remain in history (2b9a1b8); this shrinks the tree and the
deploy, not the clone."
```

---

### Task 5: Final verification and report

Turns the spec's acceptance criteria into a recorded result rather than a claim.

**Files:**
- Modify: `docs/superpowers/specs/2026-07-17-performance-optimization.md` (append a Results section)

- [ ] **Step 1: Run the full gate**

```bash
pnpm exec tsc --noEmit && pnpm exec eslint src && pnpm build && pnpm measure:js && du -sh public
```

Expected: no TypeScript errors, no lint errors, a successful build, `PASS` from the measurement (exit 0), and a `public` well under 21 MB. Every one must pass — investigate rather than explain away any failure.

- [ ] **Step 2: Drive the whole app once more**

```bash
pnpm dev
```

A single pass over everything the change put at risk:
1. Hero parallax on scroll; fleet cards reveal as they enter view.
2. Booking dialog opens from header and from a card; all 4 steps complete.
3. Details dialog opens, hands off to booking.
4. Contact form loads on scroll without shifting the page; submits.
5. At a phone width: tabs scroll sideways, dialogs keep their margins, the burger menu opens.

- [ ] **Step 3: Append measured results to the spec**

Add to `docs/superpowers/specs/2026-07-17-performance-optimization.md`, filling in the real numbers from Step 1:

```markdown
## 8. Results (measured 2026-07-17)

| | before | after |
|---|---|---|
| Initial JS (chunks referenced by `index.html`) | 1254.0 KB | _<measured>_ |
| Booking libs in initial payload | zod, react-hook-form, date-fns, react-day-picker | none |
| `public/` | 21 MB | _<measured>_ |

Measured via `pnpm measure:js` and `du -sh public`, both against a production
build. Verified by driving the app: booking flow, details hand-off, contact form,
hero parallax, and the mobile layouts.
```

If the JS reduction came in materially below expectation, say so plainly in that section and note what still dominates — an honest smaller number is worth more than a flattering one.

- [ ] **Step 4: Commit**

```bash
git add docs/superpowers/specs/2026-07-17-performance-optimization.md
git commit -m "docs(perf): record measured results of the performance pass"
```

---

## Notes for the implementer

- **If the dialog's open animation is lost** (Task 2, Step 3.5): Radix sets `data-state="open"` on mount and the `animate-in` classes are CSS-driven, so it should play. If it does not, mount first and flip `open` on the next frame (`requestAnimationFrame`) rather than in the same commit — do not reach for a timeout.
- **Chunk hashes change every build.** Never hard-code them; the script rediscovers them from the HTML each run.
- **Do not "fix" the `.superpowers/` directory or `.next/`** — both are gitignored.
- The `mounted` latch in Task 2 and the `inView` latch in Task 3 are both one-way by design. Resetting either on close/exit would re-introduce the download.
