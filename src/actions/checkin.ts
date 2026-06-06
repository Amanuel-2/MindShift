"use server";

import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { CheckIn } from "@/models/CheckIn";
import { checkInSchema } from "@/lib/validations/profile";
import type { ActionResult } from "@/actions/auth";

function getTodayString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function submitCheckInAction(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "Not authenticated" };
  }

  const raw = {
    status: formData.get("status"),
    note: formData.get("note") || undefined,
  };

  const parsed = checkInSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  await connectDB();

  const today = getTodayString();
  const existing = await CheckIn.findOne({
    userId: session.user.id,
    date: today,
  });

  if (existing) {
    existing.status = parsed.data.status;
    if (parsed.data.note) existing.note = parsed.data.note;
    await existing.save();
  } else {
    await CheckIn.create({
      userId: session.user.id,
      date: today,
      status: parsed.data.status,
      note: parsed.data.note,
    });
  }

  return { success: true };
}

export async function getCheckIns(days = 30) {
  const session = await auth();
  if (!session?.user?.id) return [];

  await connectDB();

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  const startStr = `${startDate.getFullYear()}-${String(startDate.getMonth() + 1).padStart(2, "0")}-${String(startDate.getDate()).padStart(2, "0")}`;

  const checkIns = await CheckIn.find({
    userId: session.user.id,
    date: { $gte: startStr },
  })
    .sort({ date: -1 })
    .lean();

  return checkIns.map((c) => ({
    date: c.date,
    status: c.status as "success" | "struggle" | "relapse",
    note: c.note,
  }));
}

export async function getTodayCheckIn() {
  const session = await auth();
  if (!session?.user?.id) return null;

  await connectDB();

  const today = getTodayString();
  const checkIn = await CheckIn.findOne({
    userId: session.user.id,
    date: today,
  }).lean();

  if (!checkIn) return null;

  return {
    date: checkIn.date,
    status: checkIn.status as "success" | "struggle" | "relapse",
    note: checkIn.note,
  };
}
