"use client";

import { useState, useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { submitCheckInAction } from "@/actions/checkin";
import { CHECK_IN_STATUSES, type CheckInStatus } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CheckInFormProps {
  todayCheckIn?: {
    status: CheckInStatus;
    note?: string;
  } | null;
}

export function CheckInForm({ todayCheckIn }: CheckInFormProps) {
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState<CheckInStatus | null>(
    todayCheckIn?.status ?? null
  );
  const [note, setNote] = useState(todayCheckIn?.note ?? "");

  const [state, formAction, pending] = useActionState(submitCheckInAction, {
    success: false,
  });

  useEffect(() => {
    if (state.success) {
      router.refresh();
    }
  }, [state.success, router]);

  const hasCheckedIn = !!todayCheckIn;

  return (
    <Card className="border-border/60">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Today&apos;s check-in</CardTitle>
        <CardDescription>
          {hasCheckedIn
            ? "You can update how you're feeling today"
            : "How are you doing today?"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <input type="hidden" name="status" value={selectedStatus ?? ""} />
          <input type="hidden" name="note" value={note} />
          <div className="grid gap-3 sm:grid-cols-3">
            {CHECK_IN_STATUSES.map((status) => (
              <button
                key={status.id}
                type="button"
                onClick={() => setSelectedStatus(status.id)}
                className={cn(
                  "rounded-xl border p-4 text-left transition-all",
                  selectedStatus === status.id
                    ? "border-primary bg-accent shadow-sm"
                    : "border-border hover:border-primary/40"
                )}
              >
                <p className="font-medium text-foreground">{status.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{status.description}</p>
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <label htmlFor="note" className="text-sm text-muted-foreground">
              Optional reflection
            </label>
            <Textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What's on your mind today?"
              rows={2}
            />
          </div>
          {state.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
          <Button type="submit" disabled={!selectedStatus || pending}>
            {pending ? "Saving..." : hasCheckedIn ? "Update check-in" : "Save check-in"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
