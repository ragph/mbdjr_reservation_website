import { MapPin, Phone } from "lucide-react";
import { CONTACT, SOCIALS, UTILITY_NAV } from "@/lib/site";
import { SocialIcon } from "@/components/layout/social-icons";

export function UtilityBar() {
  return (
    <div className="bg-ink text-[12.5px] text-[#c4cddb]">
      <div className="mx-auto flex h-10 max-w-site items-center justify-between px-6">
        <div className="flex gap-[22px]">
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-[7px] transition-colors hover:text-white"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            <span className="max-nav:hidden">{CONTACT.phone}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-[7px] transition-colors hover:text-white"
          >
            <MapPin className="size-3.5" aria-hidden="true" />
            <span className="max-nav:hidden">{CONTACT.yardShort}</span>
          </a>
        </div>

        <div className="flex items-center gap-5">
          <nav className="flex gap-[18px] max-nav:hidden" aria-label="Utility">
            {UTILITY_NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-3" aria-label="Social links">
            {SOCIALS.map((s) => (
              <a
                key={s.key}
                href={s.href}
                aria-label={s.label}
                className="text-[#9aa6b7] transition-colors hover:text-white"
              >
                <SocialIcon name={s.key} size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
