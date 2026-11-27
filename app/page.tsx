import Image from "next/image";
import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import Sunrise from "@/components/Sunrise";
import { OpenRider } from "@/components/OpenStatus";
import { allListings, featuredListings, formatPrice, typesInUse } from "@/lib/listings";
import { statewide } from "@/lib/statewide";

export default function Home() {
  const heroListing = allListings.find((l) => l.id === 522)!;
  const featured = featuredListings().filter((l) => l.id !== heroListing.id).slice(0, 3);
  const types = typesInUse();

  return (
    <>
      {/* Hero: their name, their pitch, and their yard sign standing in a listing's front yard. */}
      <section className="survey-grid overflow-hidden pb-28 pt-16 md:pb-32 md:pt-20">
        <div className="wrap relative grid items-center gap-16 lg:grid-cols-[1fr_1.02fr]">
          <div>
            <p className="accent text-[26px] md:text-[30px]">{statewide.county}</p>
            <h1 className="display mt-2 text-[52px] text-ink sm:text-[64px] xl:text-[76px]">
              State Wide Real Estate <span className="text-red">of Mio.</span>
            </h1>
            <p className="mt-6 max-w-[470px] text-[19px] text-slate">{statewide.appointmentLine}</p>
            <div className="mt-9 flex flex-wrap gap-5 pl-2">
              <Link href="/listings" className="btn btn-primary">
                See Listings
              </Link>
              <Link href="/sellers" className="btn btn-outline">
                Free Market Analysis
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[600px] pb-10 pl-6 lg:pl-0">
            <Link href={`/listings/${heroListing.slug}`} className="mat block" aria-label={heroListing.title}>
              <div className="relative aspect-[4/3.1] overflow-hidden rounded-[14px]">
                <Image
                  src={`/photos/${heroListing.photo}`}
                  alt={heroListing.photoAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 580px"
                  className="object-cover"
                />
              </div>
            </Link>

            {/* Price tag pinned over the photo's corner. */}
            <div className="absolute bottom-16 right-2 max-w-[180px] rounded-[14px] bg-white px-4 py-3 shadow-[0_18px_36px_-18px_rgba(11,29,46,0.45)] sm:bottom-auto sm:-right-5 sm:top-8 sm:max-w-[230px] sm:px-5 sm:py-4">
              {heroListing.status && <div className="label !text-red">{heroListing.status}</div>}
              <div className="display text-[24px] text-navy sm:text-[30px]">{formatPrice(heroListing.price)}</div>
              <div className="heading mt-1 hidden text-[16px] leading-snug sm:block">{heroListing.title}</div>
            </div>

            {/* Their yard sign, standing in the yard. The rider is the live open/closed sign. */}
            <div className="absolute -bottom-6 left-0 w-[150px] -rotate-3 drop-shadow-[0_18px_22px_rgba(11,29,46,0.3)] sm:-left-10 sm:w-[200px]">
              <div className="rounded-[14px] border-[3px] border-navy bg-white p-3.5">
                <Image src="/brand/statewide-logo.png" alt="" width={197} height={78} className="h-auto w-full" />
              </div>
              <div className="mx-2 mt-1.5">
                <OpenRider />
              </div>
              <div aria-hidden="true" className="flex justify-between px-8 sm:px-9">
                <i className="h-8 w-1.5 rounded-b bg-night" />
                <i className="h-8 w-1.5 rounded-b bg-night" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Sunrise />

      {/* Featured properties */}
      <section className="bg-haze py-24">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="display text-[40px] text-ink md:text-[48px]">Featured Properties</h2>
            <Link href="/listings" className="btn btn-outline btn-sm">
              All Listings
            </Link>
          </div>
          <div className="grid gap-7 md:grid-cols-3">
            {featured.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </div>
      </section>

      {/* Their categories, as photos */}
      <section className="py-24">
        <div className="wrap">
          <h2 className="display text-[40px] text-ink md:text-[48px]">Listings</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {types.map((t, i) => (
              <Link
                key={t.type}
                href={`/listings?type=${t.type.toLowerCase()}`}
                className={`group relative overflow-hidden rounded-[18px] ${i === 0 ? "col-span-2 row-span-2 min-h-[300px] md:min-h-[420px]" : "min-h-[150px] md:min-h-[200px]"}`}
              >
                <Image
                  src={`/photos/${t.cover.photo}`}
                  alt=""
                  fill
                  sizes={i === 0 ? "(max-width: 768px) 100vw, 600px" : "(max-width: 768px) 50vw, 290px"}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[rgba(0,25,46,0.78)] via-[rgba(0,25,46,0.15)] to-transparent" />
                <span className="absolute bottom-4 left-5 right-4 flex items-baseline justify-between gap-2 text-white">
                  <span className={`display ${i === 0 ? "text-[38px]" : "text-[24px]"}`}>{t.type}</span>
                  <span className="text-sm font-bold opacity-90">{t.count}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Free market analysis: their main pitch */}
      <section className="on-night relative overflow-hidden bg-night text-white">
        <Sunrise height={70} />
        <div className="wrap py-24 md:py-28">
          <div className="max-w-[640px]">
            <p className="accent text-[28px] !text-[#9EC3E3]">{statewide.marketAnalysisCall}</p>
            <h2 className="display mt-3 text-[48px] md:text-[60px]">Free Market Analysis</h2>
            <p className="mt-4 max-w-[480px] text-[19px] text-[var(--sky-text)]">{statewide.marketAnalysisLine}</p>
            <div className="mt-10 pl-2">
              <Link href="/sellers" className="btn btn-primary">
                Request a Free Market Analysis
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
