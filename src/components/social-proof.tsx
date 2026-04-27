import { site } from "@/lib/site";
import { StarRating } from "@/components/star-rating";

export function SocialProof() {
  return (
    <section
      id="reviews"
      className="border-b border-stone-200 bg-warm-white py-10 sm:py-14 md:py-16"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="reviews-heading"
              className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl"
            >
              Guests say
            </h2>
            <p className="mt-2 text-sm text-muted">
              Real words from guests—thank you for visiting our table.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2 sm:mt-0">
            <StarRating rating={5} />
            <span className="text-sm font-medium text-charcoal">Google reviews</span>
          </div>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {site.testimonials.map((t) => (
            <li
              key={t.attribution}
              className="rounded-2xl border border-stone-100 bg-cream/60 p-6 motion-safe:animate-fade-up"
            >
              <StarRating rating={t.rating} />
              <blockquote className="mt-4 text-base leading-relaxed text-charcoal">
                “{t.quote}”
              </blockquote>
              <p className="mt-4 text-sm font-medium text-muted">— {t.attribution}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
