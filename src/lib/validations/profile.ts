import { z } from "zod";

const triggerHourSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Invalid time format");

export const onboardingSchema = z.object({
  habit: z.string().min(1, "Please select a habit"),
  customHabitLabel: z.string().optional(),
  triggerTimes: z
    .array(triggerHourSchema)
    .min(1, "Add at least one trigger hour"),
  triggerContexts: z.array(z.string()).min(1, "Select at least one trigger context"),
  alternatives: z.array(z.string()).min(1, "Select at least one alternative activity"),
  timezone: z.string().default("UTC"),
});

export const profileUpdateSchema = onboardingSchema;

export const checkInSchema = z.object({
  status: z.enum(["success", "struggle", "relapse"]),
  note: z.string().max(500).optional(),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;
export type CheckInInput = z.infer<typeof checkInSchema>;
