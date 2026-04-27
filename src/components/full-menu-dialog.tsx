"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

const MENU_W = 2048;
const MENU_H = 3072;

type Props = {
  open: boolean;
  onClose: () => void;
};

export function FullMenuDialog({ open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open) {
      if (!el.open) el.showModal();
    } else {
      el.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="backdrop:bg-charcoal/60 fixed inset-0 z-[60] m-auto max-h-[95dvh] w-[min(100%,56rem)] max-w-[calc(100vw-1rem)] rounded-2xl border border-stone-200 bg-warm-white p-0 text-foreground shadow-2xl open:flex open:flex-col"
      onClose={onClose}
    >
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-stone-200 px-4 py-3 sm:px-5">
        <div>
          <p className="font-serif text-xl font-semibold tracking-tight text-charcoal sm:text-2xl">
            {site.name} menu
          </p>
          <p className="mt-0.5 text-xs text-muted sm:text-sm">
            Scroll to see all sections. Items and prices may update—ask in store if
            unsure.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded-full border border-stone-200 bg-cream px-3 py-1.5 text-sm font-medium text-charcoal transition hover:bg-stone-100"
        >
          Close
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 sm:px-5">
        <Image
          src={site.menuBoard.src}
          alt={site.menuBoard.alt}
          width={MENU_W}
          height={MENU_H}
          className="h-auto w-full bg-cream"
          sizes="(min-width: 896px) 52rem, 100vw"
          priority={open}
        />
      </div>
    </dialog>
  );
}
