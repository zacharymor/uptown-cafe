"use client";

import Image from "next/image";
import { menuSectionBackground } from "@/lib/assets";
import { useMenuDialog } from "@/components/menu-provider";
import { site } from "@/lib/site";

const MENU_W = 2048;
const MENU_H = 3072;

export function MenuPreview() {
  const { openMenu } = useMenuDialog();

  return (
    <section
      id="menu"
      className="relative overflow-hidden border-y border-stone-200 bg-warm-white py-14 sm:py-20 md:bg-transparent"
      aria-labelledby="menu-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 hidden md:block bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${menuSectionBackground})`,
        }}
      />

      <div className="relative z-0 mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="menu-heading"
          className="font-serif text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl md:inline-block md:rounded-2xl md:bg-warm-white/85 md:px-6 md:py-4 md:shadow-sm md:backdrop-blur-sm"
        >
          Menu
        </h2>

        <div className="mt-8 w-full sm:mt-10 md:mx-auto md:w-4/5">
          <div>
            <button
              type="button"
              onClick={openMenu}
              className="group relative w-full overflow-hidden rounded-2xl ring-1 ring-stone-200/90 shadow-lg transition hover:ring-accent/40 focus-visible:outline focus-visible:ring-2 focus-visible:ring-accent md:shadow-xl"
            >
              <Image
                src={site.menuBoard.src}
                alt={site.menuBoard.alt}
                width={MENU_W}
                height={MENU_H}
                className="h-auto w-full bg-warm-white object-contain"
                sizes="(min-width: 768px) 80vw, 100vw"
              />
              <span className="absolute bottom-4 right-4 rounded-full bg-charcoal/85 px-4 py-2 text-sm font-semibold text-warm-white backdrop-blur-sm sm:bottom-6 sm:right-6">
                Tap to enlarge
              </span>
            </button>
          </div>

          {site.features.onlineOrdering && (
            <p className="mt-8 text-sm text-muted">Online ordering coming soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}
