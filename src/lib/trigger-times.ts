const HOUR_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

export function isValidTriggerHour(value: string): boolean {
  return HOUR_REGEX.test(value);
}

export function formatTriggerHour(value: string): string {
  if (!isValidTriggerHour(value)) return value;

  const [hours, minutes] = value.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function sortTriggerHours(times: string[]): string[] {
  return [...times].sort((a, b) => {
    if (!isValidTriggerHour(a) || !isValidTriggerHour(b)) return a.localeCompare(b);
    return a.localeCompare(b);
  });
}
