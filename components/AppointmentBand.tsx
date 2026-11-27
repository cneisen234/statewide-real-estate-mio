import Link from "next/link";
import Sunrise from "@/components/Sunrise";
import { statewide } from "@/lib/statewide";

// Closing band: the Sunrise over their own appointment line, with call and
// Find Us buttons.
export default function AppointmentBand() {
  return (
    <section className="on-night bg-night text-white">
      <Sunrise height={110} />
      <div className="wrap flex flex-col items-start justify-between gap-8 py-20 md:flex-row md:items-center">
        <p className="heading max-w-[560px] text-[26px] leading-snug md:text-[30px]">{statewide.appointmentLine}</p>
        <div className="flex flex-wrap gap-5 pl-2">
          <a href={statewide.phoneHref} className="btn btn-primary">
            {statewide.phone}
          </a>
          <Link href="/find-us" className="btn btn-outline">
            Find Us
          </Link>
        </div>
      </div>
    </section>
  );
}
