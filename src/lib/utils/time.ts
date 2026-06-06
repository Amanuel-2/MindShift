/**
 * Time utility functions for the reminder scheduler.
 */

/**
 * Subtract 5 minutes from a "HH:mm" time string and return the result
 * as "HH:mm". Handles midnight wrap-around (e.g., "00:02" → "23:57").
 */
export function getReminderTime(time: string): string {
  const [hoursStr, minutesStr] = time.split(":");
  let hours = parseInt(hoursStr, 10);
  let minutes = parseInt(minutesStr, 10);

  if (isNaN(hours) || isNaN(minutes)) {
    return time; // return unchanged if parsing fails
  }

  minutes -= 5;

  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }

  if (hours < 0) {
    hours += 24;
  }

  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
}

/**
 * Get the current time as "HH:mm" in a given IANA timezone.
 * Falls back to UTC if the timezone is invalid.
 */
export function getCurrentTime(timezone: string = "UTC"): string {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: timezone,
    });
    return formatter.format(now);
  } catch {
    // Fallback to UTC if timezone is invalid
    const now = new Date();
    const hours = now.getUTCHours().toString().padStart(2, "0");
    const minutes = now.getUTCMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  }
}

/**
 * Get today's date string in "YYYY-MM-DD" format for a given timezone.
 */
export function getTodayDateString(timezone: string = "UTC"): string {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-CA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: timezone,
    });
    return formatter.format(now);
  } catch {
    return new Date().toISOString().split("T")[0];
  }
}
