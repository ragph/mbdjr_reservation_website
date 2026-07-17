import { BookingProvider } from "@/components/booking/booking-provider";
import { UtilityBar } from "@/components/layout/utility-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/sections/hero";
import { Fleet } from "@/components/sections/fleet";
import { Trust } from "@/components/sections/trust";
import { Promos } from "@/components/sections/promos";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Brands } from "@/components/sections/brands";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <BookingProvider>
      <UtilityBar />
      <SiteHeader />
      <main className="flex-1">
        <span id="top" className="sr-only" aria-hidden="true" />
        <Hero />
        <Fleet />
        <Trust />
        <Promos />
        <HowItWorks />
        <Brands />
        <Contact />
      </main>
      <SiteFooter />
    </BookingProvider>
  );
}
