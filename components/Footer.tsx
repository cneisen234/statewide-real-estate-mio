import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, directionsHref, statewide } from "@/lib/statewide";
import { hoursList } from "@/lib/time";

export default function Footer() {
  const { address } = statewide;
  return (
    <footer className="on-night border-t border-white/10 bg-night text-[var(--sky-text)]">
      <div className="wrap grid gap-x-16 gap-y-14 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <span className="inline-block rounded-2xl bg-white p-3.5">
            <Image src="/brand/statewide-logo.png" alt="State Wide Real Estate" width={197} height={78} className="h-[56px] w-auto" />
          </span>
          <p className="accent mt-6 text-[26px] !text-[#9EC3E3]">{statewide.hoursLine}</p>
          <a href={statewide.phoneHref} className="heading mt-4 inline-block text-[24px] text-white">
            {statewide.phone}
          </a>
        </div>

        <div>
          <div className="label !text-[var(--sky-text)]">Explore</div>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white underline-offset-4 hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="label !text-[var(--sky-text)]">Find Us</div>
          <p className="mt-5 leading-relaxed">
            <span className="text-white">{address.corner}</span>
            <br />
            {address.street}
            <br />
            {address.city}, {address.state} {address.zip}
          </p>
          <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-white underline underline-offset-4">
            Directions
          </a>
        </div>

        <div>
          <div className="label !text-[var(--sky-text)]">Hours</div>
          <dl className="mt-5 space-y-3">
            {hoursList.map((h) => (
              <div key={h.days} className="flex justify-between gap-6 border-b border-white/10 pb-3">
                <dt className="text-white">{h.short}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-7 text-sm">© {statewide.name}</div>
      </div>
    </footer>
  );
}
