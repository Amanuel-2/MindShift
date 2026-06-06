"use server";

import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";

/**
 * Get the current user's Telegram connection status.
 * Returns { connected, telegramBotUsername, userId } for building the deep link.
 */
export async function getTelegramStatus() {
  const session = await auth();
  if (!session?.user?.id) return null;

  await connectDB();

  const user = await User.findById(session.user.id)
    .select("isTelegramConnected telegramChatId")
    .lean();

  if (!user) return null;

  return {
    connected: user.isTelegramConnected === true && !!user.telegramChatId,
    userId: session.user.id,
  };
}

/**
 * Disconnect Telegram from the current user's account.
 */
export async function disconnectTelegram(): Promise<{ success: boolean; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "Not authenticated" };
  }

  await connectDB();

  await User.findByIdAndUpdate(session.user.id, {
    telegramChatId: null,
    isTelegramConnected: false,
  });

  return { success: true };
}
