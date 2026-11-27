import type { Metadata } from "next";
import Link from "next/link";
import Sunrise from "@/components/Sunrise";

export const metadata: Metadata = { title: "Not found" };

// A missing page: the 404 sits on a yard sign with a "Not Found" rider, the
// same sign that stands in front of every listing.
export default function NotFound() {
  return (
    <>
      <section className="survey-grid py-24 md:py-32">
        <div className="wrap relative flex flex-col items-center text-center">
          <div className="-rotate-2 drop-shadow-[0_18px_22px_rgba(11,29,46,0.25)]">
            <div className="rounded-[18px] border-[3px] border-navy bg-white px-12 py-6">
              <span className="display block text-[96px] leading-none text-navy md:text-[128px]">404</span>
            </div>
            <div className="mx-4 mt-1.5">
              <span className="rider block text-center">Not Found</span>
            </div>
            <div aria-hidden="true" className="flex justify-between px-12">
              <i className="h-10 w-1.5 rounded-b bg-night" />
              <i className="h-10 w-1.5 rounded-b bg-night" />
            </div>
          </div>
          <h1 className="display mt-12 text-[40px] text-ink md:text-[52px]">Page not found.</h1>
          <div className="mt-9 flex flex-wrap justify-center gap-5 pl-2">
            <Link href="/listings" className="btn btn-primary">
              See Listings
            </Link>
            <Link href="/" className="btn btn-outline">
              Home
            </Link>
          </div>
        </div>
      </section>
      <Sunrise />
    </>
  );
}
