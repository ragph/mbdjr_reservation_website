import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";
import { ContactFormLazy } from "@/components/sections/contact-form-lazy";

const CHANNELS = [
  {
    icon: Phone,
    label: "Call the yard",
    value: CONTACT.phone,
    href: CONTACT.phoneHref,
    detail: CONTACT.phoneHours,
  },
  {
    icon: Mail,
    label: "Email us",
    value: CONTACT.email,
    href: CONTACT.emailHref,
    detail: "Quotes, availability, and project inquiries",
  },
  {
    icon: MapPin,
    label: CONTACT.yardLabel,
    value: CONTACT.yardAddress,
    detail: "Visits welcome during yard hours",
  },
] as const;

export function Contact() {
  return (
    <section id="contact" className="bg-white py-section">
      <div className="mx-auto max-w-site px-6">
        <div className="grid grid-cols-1 items-start gap-12 nav:grid-cols-[1fr_1.2fr] nav:gap-16">
          {/* Intro + direct channels */}
          <Reveal>
            <span className="eyebrow mb-2.5 inline-flex items-center gap-3 before:h-0.5 before:w-[34px] before:bg-red">
              Contact Us
            </span>
            <h2 className="text-[clamp(26px,4vw,38px)] font-black uppercase tracking-[-0.02em] text-ink">
              Tell Us About Your Project
            </h2>
            <p className="mt-2.5 max-w-[440px] text-muted-ink">
              Send the details and a rental coordinator will get back to you
              with availability and a confirmed quote — within one business
              hour, Mon–Sat.
            </p>

            <ul className="mt-8 flex flex-col gap-5">
              {CHANNELS.map((ch) => (
                <li key={ch.label} className="flex gap-3.5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-blue-050 text-blue">
                    <ch.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-muted-ink">
                    <span className="block font-display text-[11px] font-extrabold uppercase tracking-[0.1em] text-muted-2">
                      {ch.label}
                    </span>
                    {"href" in ch && ch.href ? (
                      <a
                        href={ch.href}
                        className="font-semibold text-ink transition-colors hover:text-blue"
                      >
                        {ch.value}
                      </a>
                    ) : (
                      <span className="font-semibold text-ink">{ch.value}</span>
                    )}
                    <span className="block text-[12.5px] text-muted-2">
                      {ch.detail}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Form card */}
          <Reveal
            delay={120}
            className="rounded-xl border border-line bg-white p-6 min-[520px]:p-8"
          >
            <ContactFormLazy />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
