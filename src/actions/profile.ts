"use server";

import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Profile } from "@/models/Profile";
import { onboardingSchema, profileUpdateSchema } from "@/lib/validations/profile";
import type { ActionResult } from "@/actions/auth";

export async function completeOnboardingAction(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "Not authenticated" };
  }

  const raw = {
    habit: formData.get("habit"),
    customHabitLabel: formData.get("customHabitLabel") || undefined,
    triggerTimes: JSON.parse((formData.get("triggerTimes") as string) || "[]"),
    triggerContexts: JSON.parse((formData.get("triggerContexts") as string) || "[]"),
    alternatives: JSON.parse((formData.get("alternatives") as string) || "[]"),
    timezone: (formData.get("timezone") as string) || "UTC",
  };

  const parsed = onboardingSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  if (parsed.data.habit === "other" && !parsed.data.customHabitLabel?.trim()) {
    return { success: false, error: "Please describe your habit" };
  }

  await connectDB();

  await Profile.findOneAndUpdate(
    { userId: session.user.id },
    {
      habit: parsed.data.habit,
      customHabitLabel: parsed.data.customHabitLabel,
      triggers: {
        times: parsed.data.triggerTimes,
        contexts: parsed.data.triggerContexts,
      },
      alternatives: parsed.data.alternatives,
      timezone: parsed.data.timezone,
      onboardingComplete: true,
    },
    { upsert: true }
  );

  return { success: true };
}

export async function updateProfileAction(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "Not authenticated" };
  }

  const raw = {
    habit: formData.get("habit"),
    customHabitLabel: formData.get("customHabitLabel") || undefined,
    triggerTimes: JSON.parse((formData.get("triggerTimes") as string) || "[]"),
    triggerContexts: JSON.parse((formData.get("triggerContexts") as string) || "[]"),
    alternatives: JSON.parse((formData.get("alternatives") as string) || "[]"),
    timezone: (formData.get("timezone") as string) || "UTC",
  };

  const parsed = profileUpdateSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  if (parsed.data.habit === "other" && !parsed.data.customHabitLabel?.trim()) {
    return { success: false, error: "Please describe your habit" };
  }

  await connectDB();

  await Profile.findOneAndUpdate(
    { userId: session.user.id },
    {
      habit: parsed.data.habit,
      customHabitLabel: parsed.data.customHabitLabel,
      triggers: {
        times: parsed.data.triggerTimes,
        contexts: parsed.data.triggerContexts,
      },
      alternatives: parsed.data.alternatives,
      timezone: parsed.data.timezone,
    }
  );

  return { success: true };
}

export async function getProfile() {
  const session = await auth();
  if (!session?.user?.id) return null;

  await connectDB();
  return Profile.findOne({ userId: session.user.id }).lean();
}
