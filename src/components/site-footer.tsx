import Image from "next/image";
import Link from "next/link";
import { DarkTextureSurface } from "@/components/dark-texture-surface";
import { siteLogo } from "@/lib/assets";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <DarkTextureSurface
      as="footer"
      overlayOpacity={0.2}
      className="text-warm-white"
    >
      {/* Full-bleed half-transparent black — edge to edge */}
      <div className="w-full bg-black/50 py-9 backdrop-blur-[2px] sm:py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:flex-row sm:justify-between sm:px-6">
          <div>
            <Link
              href="#hero"
              className="inline-flex"
              aria-label={`${site.name} — home`}
            >
              <Image
                src={siteLogo}
                alt=""
                width={790}
                height={784}
                className="h-20 w-auto brightness-0 invert sm:h-24"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-stone-200">{site.tagline}</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-200/90">
              Hours
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {site.hours.map((h) => (
                <li
                  key={h.label}
                  className="flex justify-between gap-6 text-stone-200"
                >
                  <span className="text-warm-white">{h.label}</span>
                  <span
                    className={
                      h.value === "Closed"
                        ? "text-stone-400"
                        : "tabular-nums text-warm-white"
                    }
                  >
                    {h.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-200/90">
              Social
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-warm-white underline-offset-4 hover:text-white hover:underline"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-warm-white underline-offset-4 hover:text-white hover:underline"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-4 text-center text-xs text-stone-300 sm:px-6 sm:text-left">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </DarkTextureSurface>
  );
}
