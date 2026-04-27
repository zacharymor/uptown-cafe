import { About } from "@/components/about";
import { FinalCta } from "@/components/final-cta";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { HoursLocation } from "@/components/hours-location";
import { MenuProvider } from "@/components/menu-provider";
import { MenuPreview } from "@/components/menu-preview";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { Reservations } from "@/components/reservations";
import { SectionDivider } from "@/components/section-divider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SocialProof } from "@/components/social-proof";

export default function Home() {
  return (
    <MenuProvider>
      <SiteHeader />
      <main className="pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
        <Hero />
        <SectionDivider index={0} />
        <SocialProof />
        <About />
        <MenuPreview />
        <Gallery />
        <HoursLocation />
        <Reservations />
        <FinalCta />
      </main>
      <SectionDivider index={1} />
      <SiteFooter />
      <MobileCtaBar />
    </MenuProvider>
  );
}
