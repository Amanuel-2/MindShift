"use client";

import { useEffect, useState, useTransition } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getTelegramStatus, disconnectTelegram } from "@/actions/telegram";
import { MessageCircle, ExternalLink, CheckCircle2, Loader2, Unlink } from "lucide-react";

const BOT_USERNAME = process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME;

export function TelegramConnectCard() {
  const [status, setStatus] = useState<{
    connected: boolean;
    userId: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    getTelegramStatus().then((data) => {
      setStatus(data);
      setLoading(false);
    });
  }, []);

  function handleDisconnect() {
    startTransition(async () => {
      const result = await disconnectTelegram();
      if (result.success && status) {
        setStatus({ ...status, connected: false });
      }
    });
  }

  const deepLink = status?.userId && BOT_USERNAME
    ? `https://t.me/${BOT_USERNAME}?start=${status.userId}`
    : null;

  if (loading) {
    return (
      <Card className="border-border/60">
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/60">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg font-medium">
          <MessageCircle className="h-5 w-5 text-[#229ED9]" />
          Telegram Notifications
        </CardTitle>
        <CardDescription>
          Get reminders 5 minutes before your high-risk times
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {status?.connected ? (
          <>
            <div className="flex items-center gap-2 rounded-lg bg-accent/60 px-3 py-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              <span className="text-sm font-medium text-foreground">
                Telegram connected
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              You&apos;ll receive reminders before each high-risk window. Make sure
              notifications are enabled in Telegram.
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDisconnect}
              disabled={isPending}
              className="text-destructive hover:text-destructive"
            >
              {isPending ? (
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
              ) : (
                <Unlink className="mr-1.5 h-3.5 w-3.5" />
              )}
              Disconnect
            </Button>
          </>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              Connect your Telegram account to receive proactive reminders
              before your trigger times.
            </p>
            {deepLink ? (
              <Button asChild className="w-full gap-2 bg-[#229ED9] hover:bg-[#1d8abf] text-white">
                <a href={deepLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Connect Telegram
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                </a>
              </Button>
            ) : (
              <p className="text-sm text-destructive">
                Telegram bot is not configured. Please contact support.
              </p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
