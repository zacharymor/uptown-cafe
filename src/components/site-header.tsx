import Image from "next/image";
import Link from "next/link";
import { siteLogo } from "@/lib/assets";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-stone-200/80 bg-warm-white/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="#hero"
          className="inline-flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <Image
            src={siteLogo}
            alt=""
            width={790}
            height={784}
            className="h-11 w-auto shrink-0 sm:h-12"
            priority
          />
          <span className="font-serif text-base font-semibold leading-tight tracking-tight text-charcoal sm:text-lg">
            {site.name}
          </span>
        </Link>
        <nav
          className="flex flex-1 justify-end gap-1 overflow-x-auto sm:gap-6"
          aria-label="Primary"
        >
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:bg-cream hover:text-charcoal sm:px-0 sm:py-0 sm:hover:bg-transparent"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
