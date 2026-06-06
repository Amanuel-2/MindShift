"use client";

import { useState, useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectionChip } from "@/components/onboarding/selection-chip";
import { updateProfileAction } from "@/actions/profile";
import {
  HABITS,
  TRIGGER_TIMES,
  TRIGGER_CONTEXTS,
  ALTERNATIVES,
} from "@/lib/constants";

interface ProfileFormProps {
  initial: {
    habit: string;
    customHabitLabel?: string;
    triggers: { times: string[]; contexts: string[] };
    alternatives: string[];
    timezone: string;
  };
}

export function ProfileForm({ initial }: ProfileFormProps) {
  const router = useRouter();
  const [habit, setHabit] = useState(initial.habit);
  const [customHabitLabel, setCustomHabitLabel] = useState(initial.customHabitLabel ?? "");
  const [triggerTimes, setTriggerTimes] = useState<string[]>(initial.triggers.times);
  const [triggerContexts, setTriggerContexts] = useState<string[]>(initial.triggers.contexts);
  const [alternatives, setAlternatives] = useState<string[]>(initial.alternatives);
  const [timezone, setTimezone] = useState(initial.timezone);

  const [state, formAction, pending] = useActionState(updateProfileAction, {
    success: false,
  });

  useEffect(() => {
    if (state.success) {
      router.refresh();
    }
  }, [state.success, router]);

  function toggleItem(list: string[], id: string, setter: (v: string[]) => void) {
    setter(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  }

  return (
    <form action={formAction} className="space-y-8">
      <section className="space-y-4">
        <h2 className="text-lg font-medium">Habit</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {HABITS.map((h) => (
            <SelectionChip
              key={h.id}
              label={h.label}
              description={h.description}
              selected={habit === h.id}
              onClick={() => setHabit(h.id)}
            />
          ))}
        </div>
        {habit === "other" && (
          <div className="space-y-2">
            <Label htmlFor="customHabit">Describe your habit</Label>
            <Input
              id="customHabit"
              value={customHabitLabel}
              onChange={(e) => setCustomHabitLabel(e.target.value)}
            />
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-medium">Trigger times</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {TRIGGER_TIMES.map((t) => (
            <SelectionChip
              key={t.id}
              label={t.label}
              selected={triggerTimes.includes(t.id)}
              onClick={() => toggleItem(triggerTimes, t.id, setTriggerTimes)}
            />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-medium">Trigger contexts</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {TRIGGER_CONTEXTS.map((t) => (
            <SelectionChip
              key={t.id}
              label={t.label}
              selected={triggerContexts.includes(t.id)}
              onClick={() => toggleItem(triggerContexts, t.id, setTriggerContexts)}
            />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-medium">Alternatives</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {ALTERNATIVES.map((a) => (
            <SelectionChip
              key={a.id}
              label={`${a.emoji} ${a.label}`}
              selected={alternatives.includes(a.id)}
              onClick={() => toggleItem(alternatives, a.id, setAlternatives)}
            />
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <Label htmlFor="timezone">Timezone</Label>
        <Input
          id="timezone"
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
          placeholder="e.g. America/New_York"
        />
      </section>

      <input type="hidden" name="habit" value={habit} />
      <input type="hidden" name="customHabitLabel" value={customHabitLabel} />
      <input type="hidden" name="triggerTimes" value={JSON.stringify(triggerTimes)} />
      <input type="hidden" name="triggerContexts" value={JSON.stringify(triggerContexts)} />
      <input type="hidden" name="alternatives" value={JSON.stringify(alternatives)} />
      <input type="hidden" name="timezone" value={timezone} />

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      {state.success && (
        <p className="text-sm text-primary">Profile updated successfully</p>
      )}

      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}
