import { directionsUrl, site } from "@/lib/site";

export function FinalCta() {
  const dir = directionsUrl(site.address.mapsQuery);

  return (
    <section
      id="cta"
      className="bg-charcoal py-16 text-center text-warm-white sm:py-20"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2
          id="cta-heading"
          className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {site.finalCta.line}
        </h2>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={`tel:${site.phoneTel}`}
            className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-sm font-semibold text-warm-white transition hover:bg-accent-hover"
          >
            Call
          </a>
          <a
            href={dir}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-warm-white/35 px-8 text-sm font-semibold text-warm-white transition hover:bg-warm-white/10"
          >
            Directions
          </a>
        </div>
      </div>
    </section>
  );
}
