export { cn } from "cn";

/**
 * Converts wind speed from meters per second to kilometers per hour.
 */
export function convertMpsToKmph(speedMps: number): number {
  return Math.round(speedMps * 3.6);
}

/**
 * Formats a Unix timestamp (in seconds) to a 12-hour clock string (e.g. "06:42 AM").
 * When timezoneOffsetSeconds is provided, formats in that city's local time.
 */
export function formatUnixTime(
  unixSeconds: number,
  timezoneOffsetSeconds?: number,
): string {
  if (timezoneOffsetSeconds !== undefined) {
    const shifted = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
    return shifted.toLocaleTimeString("en-US", {
      timeZone: "UTC",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return new Date(unixSeconds * 1000).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Formats a Unix timestamp (in seconds) to a short weekday + date label (e.g. "Wed, Dec 16").
 */
export function formatUnixDate(
  unixSeconds: number,
  timezoneOffsetSeconds?: number,
): string {
  if (timezoneOffsetSeconds !== undefined) {
    const shifted = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
    return shifted.toLocaleDateString("en-US", {
      timeZone: "UTC",
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  }

  return new Date(unixSeconds * 1000).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/**
 * Capitalizes the first letter of each word in a string.
 */
export function capitalizeWords(value: string): string {
  return value.replace(/\b\w/g, (char) => char.toUpperCase());
}
