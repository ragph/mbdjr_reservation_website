import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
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
    <footer className="relative overflow-hidden bg-ink text-[#aeb8c6]">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-red to-transparent"
      />

      {/* CTA band */}
      <div className="mx-auto max-w-site px-6">
        <div className="border-b border-ink-700 py-12">
          <p className="eyebrow mb-2">Equipment &amp; crews on standby</p>
          <h2 className="max-w-[560px] font-display text-[clamp(26px,3.4vw,40px)] font-black leading-[1.08] tracking-[-0.02em] text-white">
            Have a project lined up?
            <span className="text-[#7fa8dc]"> Let&rsquo;s get iron on site.</span>
          </h2>
        </div>
      </div>

      {/* Link + info columns */}
      <div className="mx-auto max-w-site px-6 pt-12 pb-14">
        <div className="grid grid-cols-1 gap-10 nav:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          {/* Brand + blurb + socials */}
          <div>
            <BrandLogo variant="footer" />
            <p className="my-4 max-w-[280px] text-[13.5px] leading-relaxed text-[#8b95a3]">
              {COMPANY.blurb}
            </p>
            <div className="flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  aria-label={s.label}
                  className="flex size-[38px] items-center justify-center rounded-[9px] border border-ink-700 text-[#aeb8c6] transition-all duration-200 ease-standard hover:-translate-y-0.5 hover:border-red hover:bg-red hover:text-white"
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
                    className="group inline-flex items-center text-[13.5px] transition-colors hover:text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-red transition-all duration-300 ease-standard group-hover:mr-2 group-hover:w-3.5"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <BookingButton
                  variant="link"
                  className="group h-auto cursor-pointer p-0 text-[13.5px] font-normal text-[#aeb8c6] hover:text-white hover:no-underline"
                >
                  <span
                    aria-hidden="true"
                    className="h-px w-0 bg-red transition-all duration-300 ease-standard group-hover:mr-2 group-hover:w-3.5"
                  />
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
            <ul className="flex flex-col gap-4 text-[13.5px] text-[#8b95a3]">
              <li className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ink-800 text-[#7fa8dc] ring-1 ring-ink-700">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <a
                    href={CONTACT.phoneHref}
                    className="font-semibold text-white transition-colors hover:text-[#7fa8dc]"
                  >
                    {CONTACT.phone}
                  </a>
                  <br />
                  {CONTACT.phoneHours}
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ink-800 text-[#7fa8dc] ring-1 ring-ink-700">
                  <Mail className="size-4" aria-hidden="true" />
                </span>
                <a
                  href={CONTACT.emailHref}
                  className="self-center font-semibold text-white transition-colors hover:text-[#7fa8dc]"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ink-800 text-[#7fa8dc] ring-1 ring-ink-700">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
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
            <div className="rounded-xl bg-ink-800 p-4 ring-1 ring-ink-700">
              {YARD_HOURS.map((row, i) => (
                <div
                  key={row.day}
                  className={
                    "flex justify-between py-2 text-[13px]" +
                    (i > 0 ? " border-t border-ink-700" : "")
                  }
                >
                  <span>{row.day}</span>
                  <b className="font-semibold text-white">{row.hours}</b>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[12.5px] text-[#7a8494]">
              Deliveries scheduled up to one hour before closing.
            </p>
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="relative border-t border-ink-700 py-5 text-[12.5px] text-[#7a8494]">
        <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-3 px-6">
          <span>{COMPANY.copyright}</span>
          <span className="flex items-center gap-4">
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
            <a
              href="#top"
              aria-label="Back to top"
              className="flex size-9 items-center justify-center rounded-full border border-ink-700 text-[#aeb8c6] transition-all duration-200 ease-standard hover:-translate-y-0.5 hover:border-red hover:text-white"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </span>
        </div>
      </div>

      {/* Ghosted wordmark, cropped by the footer's bottom edge */}
      <div aria-hidden="true" className="pointer-events-none overflow-hidden select-none">
        <div className="mx-auto max-w-site translate-y-[30%] px-6 text-center font-display text-[clamp(88px,15vw,220px)] leading-none font-black tracking-[-0.04em] text-white/[0.04]">
          {COMPANY.name}
        </div>
      </div>
    </footer>
  );
}
