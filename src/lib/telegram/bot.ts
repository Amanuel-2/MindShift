import TelegramBot from "node-telegram-bot-api";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || process.env.BOT_TOKEN;

let pollingBot: TelegramBot | null = null;

/**
 * Initialize the Telegram bot with polling.
 * This should be called ONCE at application startup (via instrumentation).
 *
 * The bot uses deep-link based account connection:
 *   https://t.me/<BOT_USERNAME>?start=<USER_ID>
 *
 * When the user opens that link, Telegram sends "/start <USER_ID>"
 * and we link the chat to the MongoDB user document.
 *
 * NO email/password is ever requested inside Telegram.
 */
export function initTelegramBot(): void {
  if (!BOT_TOKEN) {
    console.warn("[Telegram Bot] BOT_TOKEN not set — skipping bot initialization.");
    return;
  }

  if (pollingBot) {
    console.warn("[Telegram Bot] Already initialized — skipping.");
    return;
  }

  pollingBot = new TelegramBot(BOT_TOKEN, { polling: true });

  console.log("[Telegram Bot] 🤖 Bot started and polling for messages.");

  // ── /start command with deep-link payload ──────────────────────
  // Telegram sends: "/start <payload>" when user opens t.me/bot?start=<payload>
  pollingBot.onText(/\/start(?:\s+(.+))?/, async (msg, match) => {
    const chatId = msg.chat.id;
    const userId = match?.[1]?.trim();

    // If no userId payload, user opened the bot directly without a deep link
    if (!userId) {
      pollingBot!.sendMessage(
        chatId,
        "Welcome to MindShift 👋\n\nTo connect your Telegram, use the \"Connect Telegram\" button on your MindShift dashboard.\n\nhttps://localhost:3000/dashboard"
      );
      return;
    }

    // Validate that userId looks like a MongoDB ObjectId (24 hex chars)
    if (!/^[a-f0-9]{24}$/i.test(userId)) {
      pollingBot!.sendMessage(
        chatId,
        "❌ Invalid link. Please use the \"Connect Telegram\" button on your MindShift dashboard."
      );
      return;
    }

    try {
      await connectDB();

      const user = await User.findById(userId);

      if (!user) {
        pollingBot!.sendMessage(
          chatId,
          "❌ No MindShift account found.\nPlease sign up at the MindShift web app first, then use the \"Connect Telegram\" button."
        );
        return;
      }

      // Link Telegram chat ID to user
      user.telegramChatId = String(chatId);
      user.isTelegramConnected = true;
      await user.save();

      pollingBot!.sendMessage(
        chatId,
        `✅ Telegram successfully connected to MindShift!\n\nWelcome, ${user.name}! We will now send you reminders 5 minutes before your trigger time. 💪`
      );

      console.log(`[Telegram Bot] Linked user ${user.email} → chatId ${chatId}`);
    } catch (error) {
      console.error("[Telegram Bot] Error linking user:", error);
      pollingBot!.sendMessage(
        chatId,
        "⚠️ Something went wrong. Please try again later."
      );
    }
  });

  // ── Any other text message ─────────────────────────────────────
  pollingBot.on("message", (msg) => {
    const text = msg.text?.trim();

    // Ignore commands (handled by onText) and empty messages
    if (!text || text.startsWith("/")) return;

    pollingBot!.sendMessage(
      msg.chat.id,
      "👋 To connect your account, use the \"Connect Telegram\" button on your MindShift dashboard.\n\nIf you're already connected, you'll receive reminders automatically before your high-risk times."
    );
  });

  // ── Global error handlers to prevent crashes ───────────────────
  pollingBot.on("polling_error", (error) => {
    console.error("[Telegram Bot] Polling error:", error.message);
  });

  pollingBot.on("error", (error) => {
    console.error("[Telegram Bot] Error:", error.message);
  });
}
