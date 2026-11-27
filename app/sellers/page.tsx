import type { Metadata } from "next";
import AppointmentBand from "@/components/AppointmentBand";
import MarketAnalysisForm from "@/components/MarketAnalysisForm";
import { statewide } from "@/lib/statewide";

export const metadata: Metadata = {
  title: "Sellers",
  description: `Request a free, no obligation market analysis from ${statewide.name}.`,
};

export default function SellersPage() {
  return (
    <>
      <section className="survey-grid pb-24 pt-16 md:pt-20">
        <div className="wrap relative grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <div className="label">Sellers</div>
            <p className="accent mt-5 text-[26px] md:text-[30px]">{statewide.marketAnalysisCall}</p>
            <h1 className="display mt-2 text-[52px] text-ink md:text-[68px]">
              Free Market <span className="text-red">Analysis</span>
            </h1>
            <p className="mt-6 max-w-[440px] text-[19px] text-slate">{statewide.marketAnalysisLine}</p>
            <a href={statewide.phoneHref} className="heading mt-8 inline-block text-[28px] text-navy">
              {statewide.phone}
            </a>
          </div>
          <MarketAnalysisForm />
        </div>
      </section>
      <AppointmentBand />
    </>
  );
}
