// State Wide Real Estate of Mio: business facts.
// Source for each fact is noted beside it. This is a demo site: contact
// details are dummy values until go-live (flagged DEMO below) so their real
// phone and email aren't hosted on a preview.

export const statewide = {
  // statewidemio.com header and footer: "STATE WIDE REAL ESTATE OF MIO"
  name: "State Wide Real Estate of Mio",
  shortName: "State Wide Real Estate",

  // statewidemio.com sidebar: "Oscoda County Michigan"
  county: "Oscoda County Michigan",

  // statewidemio.com contact block
  address: {
    street: "102 West 8th Street",
    poBox: "PO Box 395",
    city: "Mio",
    state: "Michigan",
    zip: "48647",
    // statewidemio.com home page: "Corner of M-33 and M-72 Mio, Michigan"
    corner: "Corner of M-33 and M-72",
  },

  // DEMO: dummy contact values. Real ones: 989-826-3292, info@statewidemio.com
  phone: "989-555-0142",
  phoneHref: "tel:+19895550142",
  email: "office@example.com",

  // statewidemio.com banner: "Open 7 Days a Week"
  hoursLine: "Open 7 Days a Week",

  // statewidemio.com home page: "To make an appointment to see any of our
  // listings or to get more information, just contact our office"
  appointmentLine:
    "To make an appointment to see any of our listings or to get more information, just contact our office.",

  // statewidemio.com market.htm: "FOR YOUR FREE NO OBLIGATION MARKET ANALYSIS"
  marketAnalysisLine: "For your free, no obligation market analysis.",
  // Facebook cover photo: "Call Us Today For A Free Market Analysis!"
  marketAnalysisCall: "Call Us Today For A Free Market Analysis!",
} as const;

// statewidemio.com/services.html (Find Us), reworded for polish (Chris, 2026-11-27). Small office: no "sales team" wording.
// Theirs: "Weekends are extremely busy. It is always best to call ahead for an
// appointment to make sure one of the Sales Team has time for you."
export const weekendNote =
  "Weekends are our busiest days, so call ahead to set a time.";

// Keyless Google Maps embed of the office. The business name leads the query
// so the pin is labeled with their name, not just the street number.
export const mapEmbedSrc =
  "https://www.google.com/maps?q=State+Wide+Real+Estate,+102+W+8th+St,+Mio,+MI+48647&output=embed";

export const directionsHref =
  "https://www.google.com/maps/search/?api=1&query=State+Wide+Real+Estate,+102+W+8th+St,+Mio,+MI+48647";

// Header and footer links: four plain links (Kindling navigation rule). The
// "Free Market Analysis" button is the main action, not part of the menu.
export const NAV_LINKS = [
  { href: "/listings", label: "Listings" },
  { href: "/buyers", label: "Buyers" },
  { href: "/sellers", label: "Sellers" },
  { href: "/find-us", label: "Find Us" },
];
