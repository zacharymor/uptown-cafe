"use client";

import { useMenuDialog } from "@/components/menu-provider";
import { directionsUrl, site } from "@/lib/site";

export function HeroActions() {
  const { openMenu } = useMenuDialog();
  const dir = directionsUrl(site.address.mapsQuery);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={openMenu}
          className="inline-flex h-12 items-center justify-center rounded-full bg-warm-white px-6 text-sm font-semibold text-charcoal shadow-sm transition hover:bg-cream"
        >
          View menu
        </button>
        <a
          href={`tel:${site.phoneTel}`}
          className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-warm-white shadow-sm transition hover:bg-accent-hover"
        >
          Call now
        </a>
      </div>
      <a
        href={dir}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 items-center justify-center rounded-full border border-warm-white/50 bg-transparent px-6 text-sm font-semibold text-warm-white transition hover:bg-warm-white/10"
      >
        Get directions
      </a>
    </div>
  );
}
