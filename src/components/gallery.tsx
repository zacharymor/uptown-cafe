import Image from "next/image";
import { DarkTextureSurface } from "@/components/dark-texture-surface";
import { site } from "@/lib/site";

export function Gallery() {
  return (
    <DarkTextureSurface
      as="section"
      id="gallery"
      aria-labelledby="gallery-heading"
      overlayOpacity={0.55}
      className="border-t border-white/10 py-14 sm:py-20 text-warm-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="gallery-heading"
          className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          The room, the table, the meal
        </h2>
        <p className="mt-3 max-w-xl text-stone-300">
          Light, laughter, and food worth lingering over.
        </p>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {site.gallery.map((img) => (
            <li
              key={img.src}
              className="relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-white/20 md:aspect-square"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </DarkTextureSurface>
  );
}
