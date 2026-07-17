"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";
import type Lenis from "lenis";

/**
 * Module-level reference count so overlapping dialogs (e.g. the details →
 * booking handoff, where one closes as the other opens in the same commit)
 * share ONE lock: styles are saved on the first acquire and restored on the
 * last release, regardless of effect ordering.
 */
let locks = 0;
let saved: { overflow: string; paddingRight: string } | null = null;
let cancelPendingRestore: (() => void) | null = null;

/**
 * OS scrollbar thickness measured on an isolated probe element. Never read
 * `innerWidth - clientWidth` at lock time: when dialogs overlap (or Radix's
 * own react-remove-scroll body lock is active) the page scrollbar is already
 * hidden and that reads a bogus 0, which is exactly the layout-shift bug.
 */
function scrollbarThickness(): number {
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:absolute;top:-9999px;left:-9999px;width:100px;height:100px;overflow:scroll;";
  document.body.appendChild(probe);
  const w = probe.offsetWidth - probe.clientWidth;
  probe.remove();
  return w;
}

function acquire(lenis: Lenis | undefined) {
  locks++;
  if (cancelPendingRestore) {
    cancelPendingRestore();
    cancelPendingRestore = null;
  }
  if (saved) return; // still locked from a pending restore — keep it
  const root = document.documentElement;
  // scrollHeight reports the full content height even under overflow:hidden,
  // so this stays correct while another lock is momentarily active.
  const scrollable = root.scrollHeight > root.clientHeight;
  const pad = scrollable ? scrollbarThickness() : 0;
  saved = {
    overflow: root.style.overflow,
    paddingRight: root.style.paddingRight,
  };
  lenis?.stop();
  root.style.overflow = "hidden";
  if (pad > 0) root.style.paddingRight = `${pad}px`;
}

function restore(lenis: Lenis | undefined) {
  const root = document.documentElement;
  root.style.overflow = saved?.overflow ?? "";
  root.style.paddingRight = saved?.paddingRight ?? "";
  saved = null;
  lenis?.start();
}

function release(lenis: Lenis | undefined) {
  if (--locks > 0) return;
  // Radix's own body lock (react-remove-scroll) stays applied until the
  // dialog's exit animation finishes, and it under-compensates when locks
  // overlap. Hold our padded lock until Radix lets go of <body>, so the
  // close never flashes an uncompensated hidden scrollbar.
  if (!document.body.hasAttribute("data-scroll-locked")) {
    restore(lenis);
    return;
  }
  const done = () => {
    observer.disconnect();
    clearTimeout(timer);
    cancelPendingRestore = null;
    restore(lenis);
  };
  const observer = new MutationObserver(() => {
    if (!document.body.hasAttribute("data-scroll-locked")) done();
  });
  // Known hazard (remote): on the details→booking hand-off, this 2000ms cap can
  // fire before the next lock's acquire() runs if the booking dialog's chunk is
  // cold and its fetch takes >2s — scroll would unlock mid-hand-off, then
  // re-lock once the dialog mounts, producing a brief visible scroll flash.
  // Requires a cold chunk + >2s fetch + landing inside the ~260ms hand-off
  // window, so it is rare; not restructured here — see final-review Fix notes.
  const timer = window.setTimeout(done, 2000); // fallback cap
  cancelPendingRestore = () => {
    observer.disconnect();
    clearTimeout(timer);
  };
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["data-scroll-locked"],
  });
}

/**
 * Fully lock page scrolling while a dialog is open. Two layers are needed:
 * Lenis must be stopped (it drives window scroll from its own wheel handler,
 * bypassing any overflow lock), and native overflow must be hidden on <html>
 * (with Lenis stopped, wheel events fall through to the native scroller).
 * Pads for the vanished scrollbar so the layout doesn't shift.
 */
export function useScrollLock(open: boolean) {
  const lenis = useLenis();
  useEffect(() => {
    if (!open) return;
    acquire(lenis);
    return () => release(lenis);
  }, [open, lenis]);
}
