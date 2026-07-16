import { cn } from "@/lib/utils";
import type { EquipmentSvgKey } from "@/types/booking";

/**
 * Duotone equipment marks, ported verbatim from reference/prototype.html.
 * Brand hexes are swapped for CSS custom properties (var(--red) etc.) so the
 * marks re-theme with the design tokens; incidental highlight tints
 * (glass #BFE0FF, steel #3A4A63 / #2B3A55 / #2E6BC0) are kept literal.
 */
const MARKS: Record<EquipmentSvgKey, string> = {
  excavator: `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet"><rect x="70" y="150" width="140" height="26" rx="13" fill="var(--ink-800)"/><circle cx="90" cy="163" r="8" fill="var(--ink)"/><circle cx="190" cy="163" r="8" fill="var(--ink)"/><rect x="90" y="158" width="100" height="10" fill="var(--ink)"/><path d="M90 150 L90 122 Q90 116 96 116 L200 116 Q210 116 210 126 L210 150 Z" fill="var(--blue)"/><path d="M100 116 L108 88 Q109 82 116 82 L150 82 Q157 82 157 90 L157 116 Z" fill="var(--red)"/><rect x="112" y="90" width="34" height="18" rx="3" fill="#BFE0FF"/><path d="M198 116 L210 116 L214 145 L198 150 Z" fill="var(--blue-700)"/><path d="M158 108 L232 66 L244 78 L176 122 Z" fill="var(--blue)"/><path d="M232 66 L272 100 L260 112 L220 78 Z" fill="#2E6BC0"/><path d="M268 96 Q292 104 288 128 L272 130 Q272 114 258 110 Z" fill="var(--red)"/></svg>`,
  loader: `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet"><path d="M120 150 L120 118 Q120 108 132 108 L210 108 Q224 108 224 122 L224 150 Z" fill="var(--blue)"/><path d="M150 108 L156 84 Q158 78 166 78 L200 78 Q208 78 208 86 L208 108 Z" fill="var(--red)"/><rect x="162" y="86" width="36" height="18" rx="3" fill="#BFE0FF"/><circle cx="150" cy="156" r="24" fill="var(--ink-800)"/><circle cx="150" cy="156" r="10" fill="#3A4A63"/><circle cx="212" cy="156" r="24" fill="var(--ink-800)"/><circle cx="212" cy="156" r="10" fill="#3A4A63"/><path d="M120 130 L70 130 L60 168 L60 150 Q60 140 72 138 L120 132 Z" fill="var(--blue-700)"/><path d="M58 150 L58 174 L92 174 L92 168 Z" fill="var(--red)"/></svg>`,
  dumptruck: `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet"><path d="M40 152 L40 118 Q40 110 50 110 L86 110 L104 88 L128 88 L128 152 Z" fill="var(--blue)"/><rect x="94" y="96" width="26" height="20" rx="3" fill="#BFE0FF"/><path d="M132 152 L132 96 L262 82 L262 152 Z" fill="var(--red)"/><path d="M132 96 L262 82 L262 96 L132 108 Z" fill="var(--red-600)"/><circle cx="90" cy="158" r="20" fill="var(--ink-800)"/><circle cx="90" cy="158" r="8" fill="#3A4A63"/><circle cx="200" cy="158" r="20" fill="var(--ink-800)"/><circle cx="200" cy="158" r="8" fill="#3A4A63"/><circle cx="238" cy="158" r="20" fill="var(--ink-800)"/><circle cx="238" cy="158" r="8" fill="#3A4A63"/></svg>`,
  dozer: `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet"><rect x="96" y="146" width="150" height="28" rx="14" fill="var(--ink-800)"/><circle cx="118" cy="160" r="9" fill="var(--ink)"/><circle cx="224" cy="160" r="9" fill="var(--ink)"/><rect x="118" y="154" width="106" height="12" fill="var(--ink)"/><path d="M118 146 L118 116 Q118 108 128 108 L226 108 Q238 108 238 120 L238 146 Z" fill="var(--blue)"/><path d="M150 108 L156 82 Q158 76 166 76 L206 76 Q214 76 214 84 L214 108 Z" fill="var(--red)"/><rect x="162" y="84" width="44" height="18" rx="3" fill="#BFE0FF"/><path d="M96 100 L84 100 L84 172 L96 172 Z" fill="var(--blue-700)"/><path d="M78 96 L96 100 L96 176 L78 180 Z" fill="var(--red)"/><line x1="118" y1="130" x2="90" y2="120" stroke="var(--ink)" stroke-width="5"/></svg>`,
  crane: `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet"><path d="M40 150 L40 126 Q40 118 50 118 L150 118 Q160 118 160 128 L160 150 Z" fill="var(--blue)"/><path d="M52 118 L58 96 Q60 90 68 90 L96 90 Q104 90 104 98 L104 118 Z" fill="var(--red)"/><rect x="62" y="98" width="34" height="16" rx="3" fill="#BFE0FF"/><circle cx="70" cy="156" r="18" fill="var(--ink-800)"/><circle cx="130" cy="156" r="18" fill="var(--ink-800)"/><circle cx="70" cy="156" r="7" fill="#3A4A63"/><circle cx="130" cy="156" r="7" fill="#3A4A63"/><path d="M120 118 L250 44 L258 56 L128 130 Z" fill="var(--red)"/><g stroke="var(--blue-700)" stroke-width="3"><line x1="130" y1="120" x2="250" y2="50"/><line x1="145" y1="110" x2="160" y2="128"/><line x1="175" y1="92" x2="190" y2="110"/><line x1="205" y1="74" x2="220" y2="92"/></g><line x1="252" y1="50" x2="252" y2="96" stroke="var(--ink)" stroke-width="3"/><rect x="244" y="96" width="16" height="12" fill="var(--ink)"/></svg>`,
  backhoe: `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet"><path d="M110 148 L110 116 Q110 108 122 108 L188 108 Q200 108 200 120 L200 148 Z" fill="var(--blue)"/><path d="M138 108 L142 84 Q144 78 152 78 L182 78 Q190 78 190 86 L190 108 Z" fill="var(--red)"/><rect x="148" y="86" width="34" height="18" rx="3" fill="#BFE0FF"/><circle cx="132" cy="156" r="16" fill="var(--ink-800)"/><circle cx="132" cy="156" r="6" fill="#3A4A63"/><circle cx="190" cy="158" r="22" fill="var(--ink-800)"/><circle cx="190" cy="158" r="9" fill="#3A4A63"/><path d="M110 128 L74 128 L64 150 L64 136 Q64 130 74 130 L110 130 Z" fill="var(--blue-700)"/><path d="M62 138 L62 158 L92 158 L92 152 Z" fill="var(--red)"/><path d="M198 116 L242 96 L248 106 L206 128 Z" fill="#2E6BC0"/><path d="M240 94 L264 118 L254 126 L232 102 Z" fill="var(--red)"/></svg>`,
  roller: `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet"><path d="M110 140 L110 112 Q110 104 122 104 L200 104 Q212 104 212 116 L212 140 Z" fill="var(--blue)"/><path d="M140 104 L146 80 Q148 74 156 74 L192 74 Q200 74 200 82 L200 104 Z" fill="var(--red)"/><rect x="152" y="82" width="42" height="18" rx="3" fill="#BFE0FF"/><circle cx="86" cy="150" r="34" fill="var(--ink-800)"/><circle cx="86" cy="150" r="20" fill="#2B3A55"/><circle cx="220" cy="156" r="22" fill="var(--ink-800)"/><circle cx="220" cy="156" r="9" fill="#3A4A63"/><path d="M110 128 L86 128 L86 116 L110 120 Z" fill="var(--blue-700)"/></svg>`,
  mixer: `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet"><path d="M34 150 L34 116 Q34 108 44 108 L80 108 L98 86 L122 86 L122 150 Z" fill="var(--blue)"/><rect x="88" y="94" width="26" height="20" rx="3" fill="#BFE0FF"/><path d="M132 150 Q126 96 176 92 L246 100 Q262 128 240 150 Z" fill="var(--red)"/><path d="M150 104 L232 112 M142 122 L246 128 M150 140 L232 146" stroke="var(--red-600)" stroke-width="5" fill="none"/><circle cx="84" cy="158" r="18" fill="var(--ink-800)"/><circle cx="84" cy="158" r="7" fill="#3A4A63"/><circle cx="190" cy="160" r="18" fill="var(--ink-800)"/><circle cx="190" cy="160" r="7" fill="#3A4A63"/><circle cx="228" cy="160" r="18" fill="var(--ink-800)"/><circle cx="228" cy="160" r="7" fill="#3A4A63"/></svg>`,
};

interface EquipmentSvgProps {
  name: EquipmentSvgKey;
  className?: string;
}

/** Keyed equipment mark. Decorative — the machine name is provided as text nearby. */
export function EquipmentSvg({ name, className }: EquipmentSvgProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block [&>svg]:h-full [&>svg]:w-full",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: MARKS[name] }}
    />
  );
}

const HERO_EXCAVATOR = `<svg viewBox="0 0 520 340" role="img" aria-label="Hydraulic excavator illustration"><defs><linearGradient id="mbd-hero-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E6BC0"/><stop offset="1" stop-color="var(--blue)"/></linearGradient></defs><line x1="20" y1="300" x2="500" y2="300" stroke="var(--line-strong)" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/><rect x="120" y="255" width="230" height="46" rx="23" fill="var(--ink-800)"/><circle cx="150" cy="278" r="14" fill="var(--ink)"/><circle cx="150" cy="278" r="6" fill="#3A4A63"/><circle cx="320" cy="278" r="14" fill="var(--ink)"/><rect x="150" y="270" width="170" height="16" fill="var(--ink)"/><g fill="#2B3A55"><rect x="170" y="269" width="6" height="18"/><rect x="195" y="269" width="6" height="18"/><rect x="220" y="269" width="6" height="18"/><rect x="245" y="269" width="6" height="18"/><rect x="270" y="269" width="6" height="18"/><rect x="295" y="269" width="6" height="18"/></g><path d="M150 255 L150 220 Q150 210 160 210 L330 210 Q345 210 345 225 L345 255 Z" fill="url(#mbd-hero-body)"/><path d="M165 210 L175 168 Q177 160 186 160 L245 160 Q254 160 254 170 L254 210 Z" fill="var(--red)"/><rect x="185" y="172" width="55" height="30" rx="4" fill="#BFE0FF" opacity=".85"/><path d="M330 210 L345 210 L352 250 L330 255 Z" fill="var(--blue-700)"/><path d="M258 200 L360 120 L378 138 L286 220 Z" fill="url(#mbd-hero-body)"/><path d="M360 120 L430 175 L415 192 L346 138 Z" fill="#2E6BC0"/><path d="M425 170 Q460 178 458 210 L436 214 Q436 196 415 190 Z" fill="var(--red)"/><path d="M436 214 L458 210 L452 224 L440 224 Z" fill="var(--ink)"/><line x1="270" y1="205" x2="345" y2="150" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/></svg>`;

/** Large hero excavator illustration (labelled for screen readers). */
export function HeroExcavator({ className }: { className?: string }) {
  return (
    <span
      className={cn("block [&>svg]:h-auto [&>svg]:w-full", className)}
      dangerouslySetInnerHTML={{ __html: HERO_EXCAVATOR }}
    />
  );
}
