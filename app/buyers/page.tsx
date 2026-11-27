import type { Metadata } from "next";
import Link from "next/link";
import AppointmentBand from "@/components/AppointmentBand";
import guide from "@/data/buying-process.json";

export const metadata: Metadata = {
  title: "Buyers",
  description: "The buying process with State Wide Real Estate of Mio, from your first showing to closing.",
};

type Step = {
  title: string;
  points?: string[];
  subpoints?: string[];
  after?: string[];
  note?: string;
  options?: string[];
  callout?: string;
  costs?: Record<string, string[]>;
};

// The step number sits on a small navy badge, the shape of their logo's badge.
function Badge({ n }: { n: number }) {
  return (
    <span className="display flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-navy text-[26px] text-white shadow-[-4px_4px_0_0_var(--mist),-6px_6px_0_0_var(--block-red)]">
      {n}
    </span>
  );
}

function StepBody({ step }: { step: Step }) {
  return (
    <div className="space-y-4 text-[17px] leading-relaxed text-ink">
      {step.callout && <p className="heading text-[26px] leading-snug text-navy md:text-[30px]">{step.callout}</p>}
      {step.points?.map((p) => <p key={p}>{p}</p>)}
      {step.subpoints && (
        <ul className="space-y-2 border-l-2 border-rule pl-5 text-slate">
          {step.subpoints.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {step.options && (
        <ul className="grid gap-3 sm:grid-cols-3">
          {step.options.map((o) => (
            <li key={o} className="rounded-[14px] border border-rule bg-white px-4 py-3.5 text-center font-bold text-navy">
              {o}
            </li>
          ))}
        </ul>
      )}
      {step.after?.map((p) => <p key={p}>{p}</p>)}
      {step.note && <p className="rounded-[14px] bg-haze px-5 py-4 text-[16px] text-ink">{step.note}</p>}
      {step.costs && (
        <div className="grid gap-4 pt-2 sm:grid-cols-2">
          {Object.entries(step.costs).map(([who, items]) => (
            <div key={who} className="rounded-[18px] border border-rule bg-white p-6">
              <div className="label">{who}</div>
              <ul className="mt-3 divide-y divide-rule">
                {items.map((i) => (
                  <li key={i} className="py-2.5">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function BuyersPage() {
  const steps = guide.steps as Step[];
  return (
    <>
      <section className="survey-grid pb-14 pt-16 md:pt-20">
        <div className="wrap relative grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <div className="label">Buyers</div>
            <h1 className="display mt-3 text-[52px] text-ink md:text-[72px]">{guide.title}</h1>
          </div>
          <Link href="/listings" className="btn btn-primary mb-2 ml-2 self-start md:self-end">
            See Listings
          </Link>
        </div>
      </section>

      <section className="pb-24">
        <div className="wrap">
          <ol className="relative mx-auto max-w-[860px]">
            {/* The line that runs down through the badges. */}
            <span aria-hidden="true" className="absolute bottom-10 left-[27px] top-10 w-[2px] bg-rule" />
            {steps.map((step, i) => (
              <li key={step.title} className="relative grid grid-cols-[56px_minmax(0,1fr)] gap-6 pb-14 last:pb-0 md:gap-10">
                <Badge n={i + 1} />
                <div className="pt-2">
                  <h2 className="heading text-[26px] leading-snug text-ink md:text-[30px]">{step.title}</h2>
                  {(step.points || step.options || step.costs || step.callout) && (
                    <div className="mt-5">
                      <StepBody step={step} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <AppointmentBand />
    </>
  );
}
