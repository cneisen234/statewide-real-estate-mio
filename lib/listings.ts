// Listings for the demo.
// The data mirrors the fields of the listing script their current site runs
// (PHPJabbers "pjListings" at statewidemio.com/listings2): title, price, type,
// area, beds, baths, address, description and photos. Every listing in
// data/listings.json is copied from their live site (2026-11-26).
//
// REAL FEED: when this goes live, replace `allListings` with a fetch from
// their listing system (or an MLS/IDX feed) mapped to the `Listing` type.
// Nothing else needs to change.

import data from "@/data/listings.json";

// Their eight categories, in the order their site lists them.
export const LISTING_TYPES = [
  "Exceptional",
  "Cabins",
  "Homes",
  "Waterfront",
  "Golf",
  "Acreage",
  "Lots",
  "Businesses",
] as const;

export type ListingType = (typeof LISTING_TYPES)[number];

export type Listing = {
  id: number;
  slug: string;
  title: string;
  price: number;
  type: ListingType;
  // Their own status words ("REDUCED!!!!", "SOLD!!!!" in their listings).
  status?: "Reduced" | "Sold";
  sqft?: number;
  beds?: number;
  baths?: number;
  acres?: number;
  address: string;
  description: string;
  photo: string;
  photoAlt: string;
  // Full photo set from their listing page, in their order (public/photos/listings).
  photos: string[];
  listingNumber?: string;
  yearBuilt?: number;
  featured?: boolean;
};

export const allListings = data as Listing[];

export function featuredListings() {
  return allListings.filter((l) => l.featured);
}

// Only the types that currently have listings, so no empty choices show.
export function typesInUse() {
  return LISTING_TYPES.filter((t) => allListings.some((l) => l.type === t)).map((type) => ({
    type,
    count: allListings.filter((l) => l.type === type).length,
    cover: allListings.find((l) => l.type === type)!,
  }));
}

export function formatPrice(price: number) {
  return `$${price.toLocaleString("en-US")}`;
}

export function listingFacts(l: Listing) {
  const facts: string[] = [];
  if (l.beds) facts.push(`${l.beds} bd`);
  if (l.baths) facts.push(`${l.baths} ba`);
  if (l.sqft) facts.push(`${l.sqft.toLocaleString("en-US")} sq ft`);
  if (l.acres) facts.push(`${l.acres} ${l.acres === 1 ? "acre" : "acres"}`);
  return facts;
}

export function listingBySlug(slug: string) {
  return allListings.find((l) => l.slug === slug);
}

// Other listings to show under a listing: same type first, then the newest.
export function moreListings(current: Listing, n = 3) {
  const others = allListings.filter((l) => l.id !== current.id && l.status !== "Sold");
  const same = others.filter((l) => l.type === current.type);
  const rest = others.filter((l) => l.type !== current.type).sort((a, b) => b.id - a.id);
  return [...same, ...rest].slice(0, n);
}
