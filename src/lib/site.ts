/**
 * Site-wide content config — nav, contact, hours, brands.
 * Kept here (not hardcoded in components) so copy is easy to edit later.
 * Placeholders are intentional and clearly marked: (082) 000-0000,
 * rentals@mbd-jr.ph, and the Davao City yard.
 */

export interface NavItem {
  label: string;
  href: string;
}

export const COMPANY = {
  name: "MBD-JR",
  tagline: "CIVIL ENGINEERING CONSTRUCTION",
  established: "EST. 2004",
  ariaName: "MBD-JR Civil Engineering Construction, established 2004",
  blurb:
    "More than equipment rental — your civil works partner since 2004. Reliable iron, certified crews, and support that keeps Philippine projects moving.",
  copyright:
    "© 2004–2026 MBD-JR Civil Engineering Construction. All rights reserved.",
} as const;

/** Primary masthead nav. `id` mirrors the section id for scroll-spy. */
export const PRIMARY_NAV: (NavItem & { id: string })[] = [
  { label: "Home", href: "#top", id: "top" },
  { label: "Fleet", href: "#fleet", id: "fleet" },
  { label: "Categories", href: "#categories", id: "categories" },
  { label: "Rates", href: "#rates", id: "rates" },
  { label: "How It Works", href: "#how", id: "how" },
  { label: "Contact", href: "#contact", id: "contact" },
];

/** Section ids tracked by the scroll-spy, in document order. */
export const SCROLL_SPY_IDS = PRIMARY_NAV.map((n) => n.id);

export const UTILITY_NAV: NavItem[] = [
  { label: "Fleet", href: "#fleet" },
  { label: "Rates", href: "#rates" },
  { label: "Booking", href: "#how" },
  { label: "Contact", href: "#contact" },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "Full Fleet", href: "#fleet" },
  { label: "Categories", href: "#categories" },
  { label: "Rental Rates", href: "#rates" },
  { label: "How It Works", href: "#how" },
];

export const CONTACT = {
  // PLACEHOLDER contact details — replace before launch.
  phone: "(082) 000-0000",
  phoneHref: "tel:+6382000000",
  phoneHours: "Mon–Sat, 7:00 AM – 6:00 PM",
  email: "rentals@mbd-jr.ph",
  emailHref: "mailto:rentals@mbd-jr.ph",
  yardLabel: "Equipment Yard",
  yardShort: "Equipment Yard, Davao City, PH",
  yardAddress: "Davao City, Davao del Sur, PH",
} as const;

export interface HoursRow {
  day: string;
  hours: string;
}

export const YARD_HOURS: HoursRow[] = [
  { day: "Mon – Fri", hours: "7:00 – 18:00" },
  { day: "Saturday", hours: "7:00 – 15:00" },
  { day: "Sunday", hours: "By appointment" },
];

/** Machinery brands operated & maintained (logo strip is a placeholder). */
export const BRANDS: string[] = [
  "CATERPILLAR",
  "KOMATSU",
  "ISUZU",
  "JCB",
  "TADANO",
  "SAKAI",
  "HITACHI",
];

export type SocialKey = "facebook" | "instagram" | "youtube";

export const SOCIALS: { key: SocialKey; label: string; href: string }[] = [
  { key: "facebook", label: "Facebook", href: "#" },
  { key: "instagram", label: "Instagram", href: "#" },
  { key: "youtube", label: "YouTube", href: "#" },
];

export const FOOTER_LEGAL: NavItem[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Rental Terms", href: "#" },
  { label: "Safety", href: "#" },
];
