import { zonedTimeToInstant } from "./timing";

/** The webinars' own time zone. */
export const WEBINAR_ZONE = "Africa/Johannesburg";

/**
 * "+03:00": the zone's offset on a date ("YYYY-MM-DD") at a time ("HH:MM")
 * there, with summer time when it applies. Browser-safe.
 */
export function zoneOffset(date: string, time: string): string {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const wall = Date.UTC(year, month - 1, day, hour, minute);
  // Not a date: the caller's own check refuses the whole value.
  if (!Number.isFinite(wall)) return "+00:00";
  const instant = zonedTimeToInstant(
    { year, month, day, hour, minute, second: 0 },
    WEBINAR_ZONE,
  );
  const minutes = Math.round((wall - instant.getTime()) / 60_000);
  const size = Math.abs(minutes);
  const pad = (value: number) => String(Math.floor(value)).padStart(2, "0");
  return `${minutes < 0 ? "-" : "+"}${pad(size / 60)}:${pad(size % 60)}`;
}
