"use client";

import { useSyncExternalStore } from "react";
import { openStatus, type OpenStatus as Status } from "@/lib/time";

// Re-checks once a minute. The server snapshot is null so the first render
// matches the HTML, then the live status fills in after hydration.
function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
}
const minuteNow = () => Math.floor(Date.now() / 60_000);
const serverSnapshot = () => null;

export function useOpenStatus(): Status | null {
  const minute = useSyncExternalStore(subscribe, minuteNow, serverSnapshot);
  return minute === null ? null : openStatus(new Date(minute * 60_000));
}

// Header chip: a dot and today's hours.
export function OpenChip() {
  const status = useOpenStatus();
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-white px-3.5 py-1.5 text-[13px] font-bold text-navy">
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${status?.open ? "bg-[#2E8B57] shadow-[0_0_0_3px_#2E8B5722]" : "bg-slate"}`}
      />
      {status ? `${status.label} · ${status.detail}` : "Open 7 Days a Week"}
    </span>
  );
}

// The yard-sign rider: the hero's open/closed sign.
export function OpenRider() {
  const status = useOpenStatus();
  return <span className="rider block text-center">{status ? status.label : "Open 7 Days"}</span>;
}

// Find Us page: today's status, large.
export function OpenStatusLine() {
  const status = useOpenStatus();
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`h-3 w-3 rounded-full ${status?.open ? "bg-[#2E8B57] shadow-[0_0_0_4px_#2E8B5722]" : "bg-slate"}`}
      />
      <span className="display text-[30px] text-ink">{status ? status.label : "Open 7 Days a Week"}</span>
      {status && <span className="text-slate">{status.detail}</span>}
    </div>
  );
}
