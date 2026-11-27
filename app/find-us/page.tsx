import type { Metadata } from "next";
import { OpenStatusLine } from "@/components/OpenStatus";
import Sunrise from "@/components/Sunrise";
import { directionsHref, mapEmbedSrc, statewide, weekendNote } from "@/lib/statewide";
import { hoursList } from "@/lib/time";

export const metadata: Metadata = {
  title: "Find Us",
  description: `${statewide.address.corner} in Mio, Michigan. ${statewide.hoursLine}.`,
};

export default function FindUsPage() {
  const { address } = statewide;
  return (
    <>
      <section className="survey-grid pb-24 pt-16 md:pt-20">
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <div className="label">Find Us</div>
            <h1 className="display mt-3 text-[48px] text-ink md:text-[66px]">
              Corner of <span className="text-red">M-33 and M-72</span>
            </h1>
            <p className="mt-6 text-[19px] text-slate">
              {address.street}
              <br />
              {address.city}, {address.state} {address.zip}
            </p>
            <div className="mt-9 flex flex-wrap gap-5 pl-2">
              <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Directions
              </a>
              <a href={statewide.phoneHref} className="btn btn-outline">
                {statewide.phone}
              </a>
            </div>
          </div>
          <div className="mat">
            <iframe
              src={mapEmbedSrc}
              title={`Map of ${statewide.name}, ${address.street}, ${address.city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/3] w-full rounded-[14px] border-0"
            />
          </div>
        </div>
      </section>

      <section className="bg-haze py-24">
        <div className="wrap grid gap-7 md:grid-cols-2">
          <div className="rounded-[22px] bg-white p-8 md:p-10">
            <div className="label">Office Hours</div>
            <div className="mt-5">
              <OpenStatusLine />
            </div>
            <dl className="mt-7 border-t border-rule">
              {hoursList.map((h) => (
                <div key={h.days} className="flex justify-between gap-6 border-b border-rule py-3.5">
                  <dt className="font-bold text-ink">{h.days}</dt>
                  <dd className="text-ink">{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 rounded-[14px] bg-haze px-5 py-4 text-[16px] text-ink">{weekendNote}</p>
          </div>

          <div className="rounded-[22px] bg-white p-8 md:p-10">
            <div className="label">Contact</div>
            <dl className="mt-5 divide-y divide-rule border-y border-rule">
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3.5">
                <dt className="text-slate">Phone</dt>
                <dd>
                  <a href={statewide.phoneHref} className="font-bold text-navy">
                    {statewide.phone}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3.5">
                <dt className="text-slate">Email</dt>
                <dd>
                  <a href={`mailto:${statewide.email}`} className="font-bold text-navy">
                    {statewide.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3.5">
                <dt className="text-slate">Physical location</dt>
                <dd className="font-bold text-ink">{address.corner} in Mio</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3.5">
                <dt className="text-slate">Street address</dt>
                <dd className="font-bold text-ink">{address.street}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3.5">
                <dt className="text-slate">Mailing address</dt>
                <dd className="font-bold text-ink">
                  {address.poBox}, {address.city}, MI {address.zip}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <Sunrise />
    </>
  );
}
