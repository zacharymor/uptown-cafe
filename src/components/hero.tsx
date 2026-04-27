import Image from "next/image";
import { heroBackground } from "@/lib/assets";
import { HeroActions } from "@/components/hero-actions";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate h-[100dvh] min-h-[100dvh] max-h-[100dvh] w-full shrink-0 overflow-hidden"
    >
      <Image
        src={heroBackground}
        alt="UpTown Cafe & Bakery building in Bedford, Pennsylvania"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/45 to-charcoal/25"
        aria-hidden
      />
      <div className="relative flex h-full min-h-0 flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20">
        <div className="mx-auto w-full max-w-6xl motion-safe:animate-fade-up">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-warm-white/80">
            {site.city}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight tracking-tight text-warm-white sm:text-5xl md:text-6xl">
            {site.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-warm-white/90 sm:text-xl">
            {site.tagline}
          </p>
          <div className="mt-6 w-full max-w-2xl">
            <HeroActions />
          </div>
        </div>
      </div>
    </section>
  );
}
