"use client";

import { cn } from "@/lib/utils";

interface SelectionChipProps {
  label: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
}

export function SelectionChip({ label, description, selected, onClick }: SelectionChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-xl border p-4 text-left transition-all",
        selected
          ? "border-primary bg-accent shadow-sm"
          : "border-border bg-card hover:border-primary/40 hover:bg-muted/50"
      )}
    >
      <span className="font-medium text-foreground">{label}</span>
      {description && (
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      )}
    </button>
  );
}
