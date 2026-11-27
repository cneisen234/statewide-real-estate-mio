import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AppointmentBand from "@/components/AppointmentBand";
import ListingCard from "@/components/ListingCard";
import ListingGallery from "@/components/ListingGallery";
import { allListings, formatPrice, listingBySlug, moreListings } from "@/lib/listings";
import { statewide } from "@/lib/statewide";

export function generateStaticParams() {
  return allListings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/listings/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = listingBySlug(slug);
  if (!l) return {};
  return { title: l.title, description: `${formatPrice(l.price)} · ${l.type} · ${l.address}` };
}

// The listing depends on the URL, so it streams in behind Suspense and the
// page shell shows at once on navigation (Next 16 instant navigation).
export default function ListingPage({ params }: PageProps<"/listings/[slug]">) {
  return (
    <Suspense fallback={<div className="survey-grid min-h-[80vh]" aria-busy="true" />}>
      <Listing params={params} />
    </Suspense>
  );
}

async function Listing({ params }: { params: PageProps<"/listings/[slug]">["params"] }) {
  const { slug } = await params;
  const listing = listingBySlug(slug);
  if (!listing) notFound();

  const photos = listing.photos.map((src, i) => ({
    src: `/photos/${src}`,
    alt: i === 0 ? listing.photoAlt : `${listing.title}, photo ${i + 1}`,
  }));

  const facts: [string, string][] = [["Type", listing.type]];
  if (listing.beds) facts.push(["Bedrooms", String(listing.beds)]);
  if (listing.baths) facts.push(["Bathrooms", String(listing.baths)]);
  if (listing.sqft) facts.push(["Floor area", `${listing.sqft.toLocaleString("en-US")} sq ft`]);
  if (listing.acres) facts.push(["Acres", String(listing.acres)]);
  if (listing.yearBuilt) facts.push(["Year built", String(listing.yearBuilt)]);
  if (listing.listingNumber) facts.push(["Listing", listing.listingNumber]);

  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listing.address)}`;
  const more = moreListings(listing);

  return (
    <>
      <section className="survey-grid pb-20 pt-10 md:pt-14">
        <div className="wrap relative">
          <Link href="/listings" className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy hover:underline underline-offset-4">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 19l-7-7 7-7" />
            </svg>
            All Listings
          </Link>

          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
            <ListingGallery photos={photos} status={listing.status} />

            <aside>
              <div className="label">{listing.type}</div>
              <h1 className="heading mt-2 text-[32px] leading-[1.15] text-ink md:text-[38px]">{listing.title}</h1>
              <div className="display mt-5 text-[46px] text-navy">{formatPrice(listing.price)}</div>
              <p className="mt-2 text-slate">{listing.address}</p>

              <dl className="mt-7 border-t border-rule">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-rule py-3">
                    <dt className="text-slate">{k}</dt>
                    <dd className="font-bold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-5 pl-2">
                <a href={statewide.phoneHref} className="btn btn-primary">
                  Call {statewide.phone}
                </a>
                <a href={mapHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  Map
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div>
            <h2 className="display text-[36px] text-ink md:text-[42px]">Description</h2>
            <div className="mt-6 max-w-[680px] space-y-5 text-[18px] leading-relaxed text-ink">
              {listing.description.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="bg-haze py-24">
          <div className="wrap">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <h2 className="display text-[36px] text-ink md:text-[42px]">More Listings</h2>
              <Link href="/listings" className="btn btn-outline btn-sm">
                All Listings
              </Link>
            </div>
            <div className="grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((l) => (
                <ListingCard key={l.id} listing={l} />
              ))}
            </div>
          </div>
        </section>
      )}

      <AppointmentBand />
    </>
  );
}
