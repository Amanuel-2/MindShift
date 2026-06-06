import type { CheckInStatus } from "@/models/CheckIn";

export interface CheckInRecord {
  date: string;
  status: CheckInStatus;
}

function parseDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getTodayString(): string {
  return formatDate(new Date());
}

function getDaysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return formatDate(date);
}

function buildDateRange(days: number): string[] {
  const dates: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    dates.push(getDaysAgo(i));
  }
  return dates;
}

function getCheckInMap(checkIns: CheckInRecord[]): Map<string, CheckInStatus> {
  return new Map(checkIns.map((c) => [c.date, c.status]));
}

export function calculateCurrentStreak(checkIns: CheckInRecord[]): number {
  const map = getCheckInMap(checkIns);
  let streak = 0;
  const today = getTodayString();

  const current = parseDate(today);
  const todayStatus = map.get(today);

  if (todayStatus === "relapse") return 0;
  if (todayStatus !== "success") {
    current.setDate(current.getDate() - 1);
  }

  while (true) {
    const dateStr = formatDate(current);
    const status = map.get(dateStr);

    if (status === "success") {
      streak++;
      current.setDate(current.getDate() - 1);
    } else if (status === "struggle") {
      current.setDate(current.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

export function calculateLongestStreak(checkIns: CheckInRecord[]): number {
  if (checkIns.length === 0) return 0;

  const sorted = [...checkIns].sort((a, b) => a.date.localeCompare(b.date));
  let longest = 0;
  let current = 0;

  const startDate = parseDate(sorted[0].date);
  const endDate = parseDate(getTodayString());
  const map = getCheckInMap(checkIns);

  const cursor = new Date(startDate);
  while (cursor <= endDate) {
    const dateStr = formatDate(cursor);
    const status = map.get(dateStr);

    if (status === "success") {
      current++;
      longest = Math.max(longest, current);
    } else if (status === "struggle") {
      // struggle doesn't break streak
    } else {
      current = 0;
    }

    cursor.setDate(cursor.getDate() + 1);
  }

  return longest;
}

export function getSuccessRate(checkIns: CheckInRecord[], days: number): number {
  const range = buildDateRange(days);
  const map = getCheckInMap(checkIns);

  const withCheckIn = range.filter((d) => map.has(d));
  if (withCheckIn.length === 0) return 0;

  const successes = withCheckIn.filter((d) => map.get(d) === "success").length;
  return Math.round((successes / withCheckIn.length) * 100);
}

export interface DailyCheckInSummary {
  date: string;
  status: CheckInStatus | null;
  label: string;
}

export function groupCheckInsByDate(
  checkIns: CheckInRecord[],
  days: number
): DailyCheckInSummary[] {
  const map = getCheckInMap(checkIns);
  const range = buildDateRange(days);

  return range.map((date) => ({
    date,
    status: map.get(date) ?? null,
    label: formatShortDate(date),
  }));
}

function formatShortDate(dateStr: string): string {
  const date = parseDate(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function getEncouragingMessage(streak: number): string {
  if (streak === 0) return "Every journey starts with awareness. You've got this.";
  if (streak === 1) return "One day strong. That's how every streak begins.";
  if (streak < 7) return `${streak} days of growth. Keep building momentum.`;
  if (streak < 30) return `${streak} days strong. You're creating real change.`;
  return `${streak} days! Your consistency is inspiring.`;
}

export function getStatusCounts(checkIns: CheckInRecord[], days: number) {
  const range = buildDateRange(days);
  const map = getCheckInMap(checkIns);

  let success = 0;
  let struggle = 0;
  let relapse = 0;

  for (const date of range) {
    const status = map.get(date);
    if (status === "success") success++;
    else if (status === "struggle") struggle++;
    else if (status === "relapse") relapse++;
  }

  return { success, struggle, relapse };
}
