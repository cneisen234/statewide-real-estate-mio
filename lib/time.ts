// Office hours and open/closed status, always in Mio's time zone (never the
// visitor's).
// Hours: statewidemio.com "Find Us" page lists Mon-Sat 8:30-6:00 and
// Sun 10:00-3:00. Their banner says "Open 7 Days a Week" and directories say
// M-F 9-5, so this is a best guess for the demo. Confirm with the office.

export const TIME_ZONE = "America/Detroit";

type Day = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sunday

// Minutes after midnight.
const HOURS: Record<Day, { open: number; close: number }> = {
  0: { open: 10 * 60, close: 15 * 60 },
  1: { open: 8 * 60 + 30, close: 18 * 60 },
  2: { open: 8 * 60 + 30, close: 18 * 60 },
  3: { open: 8 * 60 + 30, close: 18 * 60 },
  4: { open: 8 * 60 + 30, close: 18 * 60 },
  5: { open: 8 * 60 + 30, close: 18 * 60 },
  6: { open: 8 * 60 + 30, close: 18 * 60 },
};

export const hoursList = [
  { days: "Monday – Saturday", short: "Mon – Sat", time: "8:30 – 6:00" },
  { days: "Sunday", short: "Sun", time: "10:00 – 3:00" },
];

const DAY_INDEX: Record<string, Day> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

function mioNow(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: DAY_INDEX[get("weekday")], minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function clock(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, "0")}` : `${h12}:00`;
}

export type OpenStatus = { open: boolean; label: string; detail: string };

export function openStatus(date: Date): OpenStatus {
  const { day, minutes } = mioNow(date);
  const today = HOURS[day];
  if (minutes >= today.open && minutes < today.close) {
    return { open: true, label: "Open Now", detail: `Open until ${clock(today.close)}` };
  }
  if (minutes < today.open) {
    return { open: false, label: "Closed", detail: `Opens at ${clock(today.open)}` };
  }
  const tomorrow = HOURS[((day + 1) % 7) as Day];
  return { open: false, label: "Closed", detail: `Opens tomorrow at ${clock(tomorrow.open)}` };
}
