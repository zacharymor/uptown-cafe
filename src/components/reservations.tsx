"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function Reservations() {
  const [status, setStatus] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const date = String(data.get("date") ?? "").trim();
    const party = String(data.get("party") ?? "").trim();
    const note = String(data.get("note") ?? "").trim();

    const subject = encodeURIComponent(`Table request — ${site.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Preferred date: ${date}`,
        `Party size: ${party}`,
        note ? `Note: ${note}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app…");
  }

  return (
    <section
      id="reserve"
      className="border-t border-stone-200 bg-warm-white py-14 sm:py-20"
      aria-labelledby="reserve-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="reserve-heading"
          className="font-serif text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl"
        >
          Reservations & contact
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          {site.features.reservations
            ? "Small parties—send a note and we’ll do our best to hold a table."
            : "Walk-ins welcome all open hours. Call if you’re bringing a larger group."}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-stone-100 bg-cream/60 p-6 sm:p-8">
            {site.features.reservations ? (
              <form onSubmit={onSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-charcoal">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-xl border border-stone-200 bg-warm-white px-3 py-2.5 text-charcoal outline-none ring-accent/0 transition focus:ring-2 focus:ring-accent/30"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-medium text-charcoal">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    className="mt-1.5 w-full rounded-xl border border-stone-200 bg-warm-white px-3 py-2.5 text-charcoal outline-none focus:ring-2 focus:ring-accent/30"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="date" className="text-sm font-medium text-charcoal">
                      Preferred day
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      className="mt-1.5 w-full rounded-xl border border-stone-200 bg-warm-white px-3 py-2.5 text-charcoal outline-none focus:ring-2 focus:ring-accent/30"
                    />
                  </div>
                  <div>
                    <label htmlFor="party" className="text-sm font-medium text-charcoal">
                      Party size
                    </label>
                    <input
                      id="party"
                      name="party"
                      type="number"
                      min={1}
                      max={20}
                      placeholder="e.g. 4"
                      className="mt-1.5 w-full rounded-xl border border-stone-200 bg-warm-white px-3 py-2.5 text-charcoal outline-none focus:ring-2 focus:ring-accent/30"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="note" className="text-sm font-medium text-charcoal">
                    Note <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <textarea
                    id="note"
                    name="note"
                    rows={3}
                    className="mt-1.5 w-full resize-y rounded-xl border border-stone-200 bg-warm-white px-3 py-2.5 text-charcoal outline-none focus:ring-2 focus:ring-accent/30"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center rounded-full bg-charcoal text-sm font-semibold text-warm-white transition hover:bg-stone-800 sm:w-auto sm:px-8"
                >
                  Request a table
                </button>
                {status && <p className="text-sm text-muted">{status}</p>}
              </form>
            ) : (
              <p className="text-lg leading-relaxed text-charcoal">
                Walk-ins welcome. For parties over eight, please call ahead—we&apos;d
                love to make room for you.
              </p>
            )}
          </div>

          <div className="flex flex-col justify-center space-y-6 rounded-2xl border border-stone-100 bg-cream/40 p-6 sm:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                Call
              </p>
              <a
                href={`tel:${site.phoneTel}`}
                className="mt-2 block text-2xl font-semibold text-charcoal"
              >
                {site.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                Email
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 block break-all text-lg font-medium text-charcoal underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
            </div>
            {site.features.loyaltySignup && (
              <p className="text-sm text-muted">
                Join our list for occasional news—no spam, ever.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
