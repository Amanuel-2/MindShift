import cron from "node-cron";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { Profile } from "@/models/Profile";
import { sendTelegramMessage, buildReminderMessage } from "@/lib/telegram/sendMessage";
import { getReminderTime, getCurrentTime, getTodayDateString } from "@/lib/utils/time";

/**
 * Start the reminder scheduler.
 * Runs every minute, checks all users with a telegramChatId,
 * and sends a message 5 minutes before each trigger time.
 */
export function startReminderScheduler(): void {
  console.log("[Scheduler] ⏰ Reminder scheduler started (runs every minute).");

  cron.schedule("* * * * *", async () => {
    try {
      await connectDB();

      // Find all users that have linked their Telegram
      const users = await User.find({
        telegramChatId: { $ne: null, $exists: true },
      });

      if (users.length === 0) return;

      for (const user of users) {
        try {
          // Get this user's profile with trigger times
          const profile = await Profile.findOne({ userId: user._id });

          if (!profile || !profile.triggers?.times?.length) continue;

          // Get user's timezone (from profile)
          const timezone = profile.timezone || "UTC";
          const currentTime = getCurrentTime(timezone);
          const todayDate = getTodayDateString(timezone);

          // Check each trigger time
          for (const triggerTime of profile.triggers.times) {
            // Only process HH:mm formatted times (skip labels like "late_night")
            if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(triggerTime)) continue;

            const reminderTime = getReminderTime(triggerTime);

            if (currentTime !== reminderTime) continue;

            // ── Duplicate check ────────────────────────────────────
            // Only send once per day per trigger window.
            // We check if lastReminderSentAt falls on today in the user's timezone.
            if (user.lastReminderSentAt) {
              const lastSentDate = getTodayDateString(timezone);
              const lastSentFormatted = (() => {
                try {
                  const formatter = new Intl.DateTimeFormat("en-CA", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    timeZone: timezone,
                  });
                  return formatter.format(user.lastReminderSentAt);
                } catch {
                  return user.lastReminderSentAt.toISOString().split("T")[0];
                }
              })();

              // If we already sent a reminder today for this same trigger time window,
              // skip to avoid duplicates. We store the trigger time in a simple check:
              // if last sent was within the last 2 minutes, skip.
              const msSinceLast = Date.now() - user.lastReminderSentAt.getTime();
              if (lastSentFormatted === todayDate && msSinceLast < 2 * 60 * 1000) {
                continue;
              }
            }

            // ── Send the reminder ──────────────────────────────────
            const message = buildReminderMessage();
            const sent = await sendTelegramMessage(user.telegramChatId!, message);

            if (sent) {
              user.lastReminderSentAt = new Date();
              await user.save();
              console.log(
                `[Scheduler] ✅ Reminder sent to ${user.email} for trigger ${triggerTime} (reminder at ${reminderTime})`
              );
            }
          }
        } catch (userError) {
          console.error(`[Scheduler] Error processing user ${user.email}:`, userError);
          // Continue with next user — don't let one failure stop others
        }
      }
    } catch (error) {
      console.error("[Scheduler] Critical error in cron job:", error);
    }
  });
}
