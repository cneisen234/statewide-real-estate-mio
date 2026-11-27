import type { Metadata } from "next";
import { Suspense } from "react";
import ListingsBrowser, { ListingsFallback } from "@/components/ListingsBrowser";
import AppointmentBand from "@/components/AppointmentBand";
import { allListings, typesInUse } from "@/lib/listings";
import { statewide } from "@/lib/statewide";

export const metadata: Metadata = {
  title: "Listings",
  description: `Cabins, homes, waterfront, acreage, lots and businesses for sale in ${statewide.county}.`,
};

// Their site lists newest first; sold listings go to the end.
const ordered = [...allListings].sort((a, b) => Number(a.status === "Sold") - Number(b.status === "Sold") || b.id - a.id);
const types = typesInUse().map(({ type, count }) => ({ type, count }));

export default function ListingsPage() {
  return (
    <>
      <section className="survey-grid pb-10 pt-16 md:pt-20">
        <div className="wrap relative">
          <div className="label">{statewide.county}</div>
          <h1 className="display mt-3 text-[52px] text-ink md:text-[72px]">Listings</h1>
        </div>
      </section>

      <section className="pb-24">
        <div className="wrap">
          <Suspense fallback={<ListingsFallback listings={ordered} types={types} />}>
            <ListingsBrowser listings={ordered} types={types} />
          </Suspense>
        </div>
      </section>

      <AppointmentBand />
    </>
  );
}
