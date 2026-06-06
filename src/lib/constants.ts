import { formatTriggerHour } from "@/lib/trigger-times";

export const HABITS = [
  { id: "social_media", label: "Social Media", description: "Excessive scrolling and usage" },
  { id: "gaming", label: "Gaming", description: "Too much time gaming" },
  { id: "pornography", label: "Pornography", description: "Unwanted viewing habits" },
  { id: "smoking", label: "Smoking", description: "Tobacco or nicotine use" },
  { id: "gambling", label: "Gambling", description: "Betting or gambling urges" },
  { id: "procrastination", label: "Procrastination", description: "Avoiding important tasks" },
  { id: "other", label: "Other", description: "A habit not listed here" },
] as const;

export const TRIGGER_TIMES = [
  { id: "late_night", label: "Late Night" },
  { id: "morning", label: "Morning" },
  { id: "after_work", label: "After Work" },
  { id: "weekends", label: "Weekends" },
  { id: "lunch_break", label: "Lunch Break" },
  { id: "before_bed", label: "Before Bed" },
] as const;

export const TRIGGER_CONTEXTS = [
  { id: "stress", label: "Stress" },
  { id: "boredom", label: "Boredom" },
  { id: "loneliness", label: "Loneliness" },
  { id: "anxiety", label: "Anxiety" },
  { id: "fatigue", label: "Fatigue" },
  { id: "celebration", label: "Celebration" },
] as const;

export const ALTERNATIVES = [
  { id: "reading", label: "Reading", emoji: "📚" },
  { id: "coding", label: "Coding", emoji: "💻" },
  { id: "learning", label: "Learning", emoji: "🎓" },
  { id: "exercise", label: "Exercise", emoji: "🏃" },
  { id: "walking", label: "Walking", emoji: "🚶" },
  { id: "meditation", label: "Meditation", emoji: "🧘" },
  { id: "journaling", label: "Journaling", emoji: "📝" },
  { id: "music", label: "Music", emoji: "🎵" },
] as const;

export const CHECK_IN_STATUSES = [
  { id: "success", label: "Stayed strong", description: "You made it through today" },
  { id: "struggle", label: "Had a tough moment", description: "You faced urges but kept going" },
  { id: "relapse", label: "Let's learn from today", description: "Every day is a chance to grow" },
] as const;

export type HabitId = (typeof HABITS)[number]["id"];
export type TriggerTimeId = (typeof TRIGGER_TIMES)[number]["id"];
export type TriggerContextId = (typeof TRIGGER_CONTEXTS)[number]["id"];
export type AlternativeId = (typeof ALTERNATIVES)[number]["id"];
export type CheckInStatus = (typeof CHECK_IN_STATUSES)[number]["id"];

export function getHabitLabel(habitId: string, customLabel?: string): string {
  if (habitId === "other" && customLabel) return customLabel;
  return HABITS.find((h) => h.id === habitId)?.label ?? habitId;
}

export function getTriggerTimeLabel(id: string): string {
  if (/^([01]\d|2[0-3]):[0-5]\d$/.test(id)) {
    return formatTriggerHour(id);
  }
  return TRIGGER_TIMES.find((t) => t.id === id)?.label ?? id;
}

export function getTriggerContextLabel(id: string): string {
  return TRIGGER_CONTEXTS.find((t) => t.id === id)?.label ?? id;
}

export function getAlternativeLabel(id: string): string {
  return ALTERNATIVES.find((a) => a.id === id)?.label ?? id;
}
