import type { Metadata } from "next";
import { League_Spartan, Newsreader, Nothing_You_Could_Do, Nunito } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { statewide } from "@/lib/statewide";
import "./globals.css";

// Display: closest measured match to the logo's lettering.
const leagueSpartan = League_Spartan({ variable: "--font-league-spartan", subsets: ["latin"], weight: ["700"] });
// Heading: a warm serif partner to the heavy geometric display face.
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], weight: ["500"] });
// Hand-lettered accent, used sparingly.
const hand = Nothing_You_Could_Do({ variable: "--font-hand", subsets: ["latin"], weight: "400" });
// Shared body font.
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: { default: statewide.name, template: `%s · ${statewide.name}` },
  description: `Homes, cabins, waterfront, acreage and lots in Mio and ${statewide.county}. ${statewide.hoursLine}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${leagueSpartan.variable} ${newsreader.variable} ${hand.variable} ${nunito.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
