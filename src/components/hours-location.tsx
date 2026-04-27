import { mapsEmbedUrl, site } from "@/lib/site";

export function HoursLocation() {
  const embed = mapsEmbedUrl(site.address.mapsQuery);
  const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;

  return (
    <section
      id="visit"
      className="bg-cream py-14 sm:py-20"
      aria-labelledby="visit-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="visit-heading"
          className="font-serif text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl"
        >
          Hours & location
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          Easy to find, hard to leave hungry.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                Address
              </h3>
              <a
                href={site.address.googleMapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-lg font-medium text-charcoal underline-offset-4 hover:underline"
              >
                {fullAddress}
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                Hours
              </h3>
              <ul className="mt-3 max-w-md divide-y divide-stone-200/80 border-y border-stone-200/80">
                {site.hours.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-baseline justify-between gap-6 py-3"
                  >
                    <span className="font-medium text-charcoal">{row.label}</span>
                    <span
                      className={
                        row.value === "Closed"
                          ? "shrink-0 text-muted"
                          : "shrink-0 tabular-nums text-charcoal"
                      }
                    >
                      {row.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                Phone
              </h3>
              <a
                href={`tel:${site.phoneTel}`}
                className="mt-2 inline-block text-lg font-medium text-charcoal underline-offset-4 hover:underline"
              >
                {site.phoneDisplay}
              </a>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              <span className="font-medium text-charcoal">Parking: </span>
              {site.parkingNote}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl ring-1 ring-stone-200 shadow-lg">
            <iframe
              title={`Map showing ${site.name}`}
              src={embed}
              className="aspect-[4/3] h-64 w-full border-0 sm:h-80 lg:aspect-auto lg:h-full lg:min-h-[22rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
