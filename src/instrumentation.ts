/**
 * Next.js Instrumentation — runs once when the server starts.
 * Used to initialize the Telegram bot (polling) and the cron reminder scheduler.
 */
export async function register() {
  // Only run on the Node.js server runtime, not Edge
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { initTelegramBot } = await import("@/lib/telegram/bot");
    const { startReminderScheduler } = await import("@/lib/cron/reminderScheduler");

    initTelegramBot();
    startReminderScheduler();
  }
}
