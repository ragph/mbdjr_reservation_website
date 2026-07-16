import { Mail, MapPin, Phone } from "lucide-react";
import {
  COMPANY,
  CONTACT,
  FOOTER_LEGAL,
  FOOTER_LINKS,
  SOCIALS,
  YARD_HOURS,
} from "@/lib/site";
import { BrandLogo } from "@/components/layout/brand-logo";
import { SocialIcon } from "@/components/layout/social-icons";
import { BookingButton } from "@/components/booking/booking-button";

export function SiteFooter() {
  return (
    <footer id="contact" className="relative bg-ink pt-14 text-[#aeb8c6]">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-red to-transparent"
      />
      <div className="mx-auto max-w-site px-6">
        <div className="grid grid-cols-1 gap-8 nav:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          {/* Brand + blurb + socials */}
          <div>
            <BrandLogo variant="footer" />
            <p className="my-4 max-w-[280px] text-[13.5px] text-[#8b95a3]">
              {COMPANY.blurb}
            </p>
            <div className="flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  aria-label={s.label}
                  className="flex size-[38px] items-center justify-center rounded-[9px] border border-ink-700 text-[#aeb8c6] transition-colors hover:border-red hover:text-white"
                >
                  <SocialIcon name={s.key} size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-white">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[13.5px] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <BookingButton
                  variant="link"
                  className="h-auto cursor-pointer p-0 text-[13.5px] font-normal text-[#aeb8c6] hover:text-white hover:no-underline"
                >
                  Request Booking
                </BookingButton>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-white">
              Contact
            </h4>
            <ul className="flex flex-col gap-3 text-[13.5px] text-[#8b95a3]">
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-[#7fa8dc]" aria-hidden="true" />
                <span>
                  <a href={CONTACT.phoneHref} className="font-semibold text-white">
                    {CONTACT.phone}
                  </a>
                  <br />
                  {CONTACT.phoneHours}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-[#7fa8dc]" aria-hidden="true" />
                <a href={CONTACT.emailHref} className="font-semibold text-white">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[#7fa8dc]" aria-hidden="true" />
                <span>
                  <b className="font-semibold text-white">{CONTACT.yardLabel}</b>
                  <br />
                  {CONTACT.yardAddress}
                </span>
              </li>
            </ul>
          </div>

          {/* Yard hours */}
          <div>
            <h4 className="mb-4 font-display text-[13px] font-extrabold uppercase tracking-[0.06em] text-white">
              Yard Hours
            </h4>
            {YARD_HOURS.map((row) => (
              <div
                key={row.day}
                className="flex justify-between border-b border-ink-700 py-1.5 text-[13px]"
              >
                <span>{row.day}</span>
                <b className="font-semibold text-white">{row.hours}</b>
              </div>
            ))}
            <div className="mt-4">
              <BookingButton
                variant="red"
                size="brandSm"
                className="w-full justify-center"
              >
                Reserve Now
              </BookingButton>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-11 border-t border-ink-700 py-5 text-[12.5px] text-[#7a8494]">
        <div className="mx-auto flex max-w-site flex-wrap justify-between gap-3 px-6">
          <span>{COMPANY.copyright}</span>
          <span className="flex items-center gap-2">
            {FOOTER_LEGAL.map((item, i) => (
              <span key={item.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">•</span>}
                <a href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </a>
              </span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
