import Image from "next/image";
import { site } from "@/lib/site";

export function About() {
  return (
    <section
      id="about"
      className="py-14 sm:py-20"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 sm:items-center sm:gap-14 sm:px-6">
        <div className="order-2 sm:order-1">
          <h2
            id="about-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl"
          >
            {site.about.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            {site.about.body}
          </p>
        </div>
        <div className="order-1 grid gap-4 sm:order-2 sm:grid-cols-2">
          {site.about.images.map((img) => (
            <div
              key={img.src}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg ring-1 ring-stone-200/80 sm:aspect-[3/4]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 640px) 25vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
