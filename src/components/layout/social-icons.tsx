import type { SocialKey } from "@/lib/site";

/**
 * Brand social marks ported from the prototype (lucide deprecates brand icons,
 * so we keep the exact paths here). `currentColor` lets callers theme them.
 */
export function SocialIcon({
  name,
  size = 16,
}: {
  name: SocialKey;
  size?: number;
}) {
  switch (name) {
    case "facebook":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
        </svg>
      );
    case "instagram":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23 12s0-3.5-.45-5.18a2.62 2.62 0 0 0-1.85-1.85C19 4.5 12 4.5 12 4.5s-7 0-8.7.47A2.62 2.62 0 0 0 1.45 6.8C1 8.5 1 12 1 12s0 3.5.45 5.18a2.62 2.62 0 0 0 1.85 1.85C5 19.5 12 19.5 12 19.5s7 0 8.7-.47a2.62 2.62 0 0 0 1.85-1.85C23 15.5 23 12 23 12zM9.75 15.5v-7l6 3.5z" />
        </svg>
      );
  }
}
