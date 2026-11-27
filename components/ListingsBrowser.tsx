"use client";

// The listings grid with their category filter. The chosen type lives in the
// URL (?type=cabins) so the home page's category tiles can link straight in.

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import ListingCard from "@/components/ListingCard";
import type { Listing, ListingType } from "@/lib/listings";

type TypeCount = { type: ListingType; count: number };

export function ListingsGrid({ listings }: { listings: Listing[] }) {
  return (
    <div className="grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </div>
  );
}

function FilterBar({ types, active, total, onPick }: { types: TypeCount[]; active: string | null; total: number; onPick: (t: string | null) => void }) {
  const row = useRef<HTMLDivElement>(null);
  // On phones the row scrolls sideways: keep the chosen type in view.
  useEffect(() => {
    const el = row.current;
    const on = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (el && on) el.scrollTo({ left: on.offsetLeft - el.clientWidth / 2 + on.clientWidth / 2, behavior: "smooth" });
  }, [active]);
  const pill = (on: boolean) =>
    `inline-flex shrink-0 items-center gap-2 rounded-full border-2 px-4 py-2 text-[15px] font-bold transition-colors ${
      on ? "border-navy bg-navy text-white" : "border-rule bg-white text-ink hover:border-navy"
    }`;
  return (
    <div ref={row} role="group" aria-label="Filter by type" className="relative -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
      <button type="button" aria-pressed={active === null} onClick={() => onPick(null)} className={pill(active === null)}>
        All <span className={active === null ? "text-white/70" : "text-slate"}>{total}</span>
      </button>
      {types.map((t) => {
        const key = t.type.toLowerCase();
        const on = active === key;
        return (
          <button key={t.type} type="button" aria-pressed={on} onClick={() => onPick(key)} className={pill(on)}>
            {t.type} <span className={on ? "text-white/70" : "text-slate"}>{t.count}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function ListingsBrowser({ listings, types }: { listings: Listing[]; types: TypeCount[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const asked = params.get("type");
  const active = types.some((t) => t.type.toLowerCase() === asked) ? asked : null;
  const shown = active ? listings.filter((l) => l.type.toLowerCase() === active) : listings;

  const pick = (t: string | null) => {
    router.replace(t ? `${pathname}?type=${t}` : pathname, { scroll: false });
  };

  return (
    <>
      <FilterBar types={types} active={active} total={listings.length} onPick={pick} />
      <div className="mt-10">
        <ListingsGrid listings={shown} />
      </div>
    </>
  );
}

// Shown while the URL is read: the full list, unfiltered.
export function ListingsFallback({ listings, types }: { listings: Listing[]; types: TypeCount[] }) {
  return (
    <>
      <FilterBar types={types} active={null} total={listings.length} onPick={() => {}} />
      <div className="mt-10">
        <ListingsGrid listings={listings} />
      </div>
    </>
  );
}
