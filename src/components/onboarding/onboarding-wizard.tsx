"use client";

import { useState, useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { SelectionChip } from "@/components/onboarding/selection-chip";
import { completeOnboardingAction } from "@/actions/profile";
import {
  HABITS,
  TRIGGER_TIMES,
  TRIGGER_CONTEXTS,
  ALTERNATIVES,
} from "@/lib/constants";

const STEPS = [
  { title: "Choose your habit", subtitle: "What would you like to improve?" },
  { title: "When do urges happen?", subtitle: "Select the times you're most vulnerable" },
  { title: "What triggers urges?", subtitle: "Understanding context helps you prepare" },
  { title: "Pick alternatives", subtitle: "Activities you'd enjoy instead" },
];

export function OnboardingWizard() {
  const router = useRouter();
  const { update } = useSession();
  const [step, setStep] = useState(0);
  const [habit, setHabit] = useState("");
  const [customHabitLabel, setCustomHabitLabel] = useState("");
  const [triggerTimes, setTriggerTimes] = useState<string[]>([]);
  const [triggerContexts, setTriggerContexts] = useState<string[]>([]);
  const [alternatives, setAlternatives] = useState<string[]>([]);
  const [timezone] = useState(
    typeof window !== "undefined"
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : "UTC"
  );

  const [state, formAction, pending] = useActionState(completeOnboardingAction, {
    success: false,
  });

  useEffect(() => {
    if (state.success) {
      update({ onboardingComplete: true }).then(() => {
        router.push("/dashboard");
        router.refresh();
      });
    }
  }, [state.success, update, router]);

  function toggleItem(list: string[], id: string, setter: (v: string[]) => void) {
    setter(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  }

  function canProceed(): boolean {
    switch (step) {
      case 0:
        return habit !== "" && (habit !== "other" || customHabitLabel.trim() !== "");
      case 1:
        return triggerTimes.length > 0;
      case 2:
        return triggerContexts.length > 0;
      case 3:
        return alternatives.length > 0;
      default:
        return false;
    }
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-8">
        <Progress value={progress} className="h-2" />
        <p className="mt-2 text-sm text-muted-foreground">
          Step {step + 1} of {STEPS.length}
        </p>
      </div>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">{STEPS[step].title}</h1>
        <p className="mt-1 text-muted-foreground">{STEPS[step].subtitle}</p>
      </div>

      {step === 0 && (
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
          {habit === "other" && (
            <div className="col-span-full mt-2 space-y-2">
              <Label htmlFor="customHabit">Describe your habit</Label>
              <Input
                id="customHabit"
                value={customHabitLabel}
                onChange={(e) => setCustomHabitLabel(e.target.value)}
                placeholder="What habit would you like to change?"
              />
            </div>
          )}
        </div>
      )}

      {step === 1 && (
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
      )}

      {step === 2 && (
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
      )}

      {step === 3 && (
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
      )}

      <div className="mt-10 flex justify-between">
        <Button
          variant="outline"
          onClick={() => setStep((s) => s - 1)}
          disabled={step === 0}
        >
          Back
        </Button>

        {step < STEPS.length - 1 ? (
          <Button onClick={() => setStep((s) => s + 1)} disabled={!canProceed()}>
            Continue
          </Button>
        ) : (
          <form action={formAction}>
            <input type="hidden" name="habit" value={habit} />
            <input type="hidden" name="customHabitLabel" value={customHabitLabel} />
            <input type="hidden" name="triggerTimes" value={JSON.stringify(triggerTimes)} />
            <input type="hidden" name="triggerContexts" value={JSON.stringify(triggerContexts)} />
            <input type="hidden" name="alternatives" value={JSON.stringify(alternatives)} />
            <input type="hidden" name="timezone" value={timezone} />
            {state.error && (
              <p className="mb-2 text-sm text-destructive">{state.error}</p>
            )}
            <Button type="submit" disabled={!canProceed() || pending}>
              {pending ? "Setting up..." : "Complete setup"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
