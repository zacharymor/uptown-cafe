import { DarkTextureSurface } from "@/components/dark-texture-surface";
import { directionsUrl, site } from "@/lib/site";

export function MobileCtaBar() {
  const dir = directionsUrl(site.address.mapsQuery);

  return (
    <DarkTextureSurface
      overlayOpacity={0.55}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden backdrop-blur-[2px]"
    >
      <div className="mx-auto flex max-w-lg gap-3 px-3 py-3">
        <a
          href={`tel:${site.phoneTel}`}
          className="flex flex-1 items-center justify-center rounded-full bg-accent py-3 text-sm font-semibold text-warm-white shadow-sm"
        >
          Call
        </a>
        <a
          href={dir}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center rounded-full border border-warm-white/40 bg-white/10 py-3 text-sm font-semibold text-warm-white backdrop-blur-sm"
        >
          Directions
        </a>
      </div>
    </DarkTextureSurface>
  );
}
