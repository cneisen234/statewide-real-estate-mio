import Image from "next/image";
import Link from "next/link";
import { formatPrice, listingFacts, type Listing } from "@/lib/listings";

export default function ListingCard({ listing }: { listing: Listing }) {
  const facts = listingFacts(listing);
  return (
    <Link
      href={`/listings/${listing.slug}`}
      className="group block overflow-hidden rounded-[20px] bg-white shadow-[0_1px_2px_rgba(11,29,46,0.06)] transition-shadow hover:shadow-[0_24px_44px_-24px_rgba(11,29,46,0.35)]"
    >
      <div className="relative aspect-[4/3]">
        <Image
          src={`/photos/${listing.photo}`}
          alt={listing.photoAlt}
          fill
          sizes="(max-width: 860px) 100vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {listing.status && <span className="rider absolute bottom-[-14px] left-4 z-10">{listing.status}</span>}
      </div>
      <div className="px-6 pb-6 pt-7">
        <div className="label">{listing.type}</div>
        <h3 className="heading mt-1.5 text-[21px] leading-snug text-ink">{listing.title}</h3>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="display text-[30px] text-navy">{formatPrice(listing.price)}</span>
          {facts.length > 0 && <span className="text-sm text-slate">{facts.join(" · ")}</span>}
        </div>
      </div>
    </Link>
  );
}
