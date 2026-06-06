import TelegramBot from "node-telegram-bot-api";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || process.env.BOT_TOKEN;

let botInstance: TelegramBot | null = null;

/**
 * Get or create a TelegramBot instance for sending messages.
 * This instance does NOT poll — it's only used for sending.
 */
function getSendBot(): TelegramBot {
  if (!BOT_TOKEN) {
    throw new Error("TELEGRAM_BOT_TOKEN (or BOT_TOKEN) is not defined in environment variables");
  }

  if (!botInstance) {
    botInstance = new TelegramBot(BOT_TOKEN, { polling: false });
  }

  return botInstance;
}

/**
 * Send a text message to a Telegram chat.
 * Returns true on success, false on failure (logs error).
 */
export async function sendTelegramMessage(
  chatId: string,
  message: string
): Promise<boolean> {
  try {
    const bot = getSendBot();
    await bot.sendMessage(chatId, message, { parse_mode: "Markdown" });
    return true;
  } catch (error) {
    console.error(`[Telegram] Failed to send message to chat ${chatId}:`, error);
    return false;
  }
}

/**
 * Build the reminder message that gets sent 5 minutes before trigger time.
 */
export function buildReminderMessage(): string {
  return [
    "⚠️ *MindShift Reminder*",
    "",
    "Your high-risk time is coming in 5 minutes.",
    "",
    "Stay in control 💪",
    "",
    "Instead of falling into habit, try:",
    "• Take a short walk",
    "• Drink water",
    "• Do 10 pushups",
    "• Read 1 page",
    "• Breathe for 2 minutes",
    "",
    "Your streak matters 🔥",
  ].join("\n");
}
