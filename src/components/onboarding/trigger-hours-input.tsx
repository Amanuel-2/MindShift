"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { X, Plus } from "lucide-react";
import { getTriggerTimeLabel } from "@/lib/constants";
import { sortTriggerHours } from "@/lib/trigger-times";

interface TriggerHoursInputProps {
  times: string[];
  onChange: (times: string[]) => void;
}

export function TriggerHoursInput({ times, onChange }: TriggerHoursInputProps) {
  const [newTime, setNewTime] = useState("");
  const [error, setError] = useState("");

  function addTime() {
    if (!newTime) return;

    if (times.includes(newTime)) {
      setError("You've already added this time");
      return;
    }

    setError("");
    onChange(sortTriggerHours([...times, newTime]));
    setNewTime("");
  }

  function removeTime(time: string) {
    onChange(times.filter((t) => t !== time));
  }

  return (
    <div className="space-y-4">
      {times.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {sortTriggerHours(times).map((time) => (
            <Badge key={time} variant="secondary" className="gap-1.5 px-3 py-1.5 text-sm">
              {getTriggerTimeLabel(time)}
              <button
                type="button"
                onClick={() => removeTime(time)}
                className="rounded-full p-0.5 hover:bg-muted-foreground/20"
                aria-label={`Remove ${getTriggerTimeLabel(time)}`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          No times added yet. Pick an hour below when urges usually hit.
        </p>
      )}

      <div className="space-y-2">
        <Label htmlFor="trigger-hour">Add a high-risk hour</Label>
        <div className="flex gap-2">
          <Input
            id="trigger-hour"
            type="time"
            value={newTime}
            onChange={(e) => {
              setNewTime(e.target.value);
              setError("");
            }}
            className="max-w-[160px]"
          />
          <Button type="button" variant="outline" onClick={addTime} disabled={!newTime}>
            <Plus className="h-4 w-4" />
            Add time
          </Button>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    </div>
  );
}
