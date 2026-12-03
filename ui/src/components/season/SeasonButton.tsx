"use client";

import { TreePine } from "lucide-react";

import { writeSeason } from "@/components/season/season";
import { useSeason } from "@/components/season/use-season";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Turns the Christmas look on and off.
 *
 * The word sits beside the tree so the control reads as a switch.
 * The choice stays in this browser.
 */
export function SeasonButton() {
  const on = useSeason() === "christmas";

  return (
    <Button
      type="button"
      variant="ghost"
      aria-pressed={on}
      aria-label={on ? "Christmas look on" : "Christmas look"}
      title={
        on
          ? "Christmas look on. The logo and your portrait wear it."
          : "Christmas look. The logo and your portrait wear it."
      }
      onClick={() => writeSeason(on ? "off" : "christmas")}
      className={cn(
        "h-8 gap-1.5 rounded-full border px-2.5 text-xs font-semibold",
        on
          ? "border-[#E23B4A]/60 bg-[#E23B4A]/15 text-[#E23B4A] hover:bg-[#E23B4A]/25 hover:text-[#E23B4A]"
          : "border-border text-foreground hover:bg-muted",
      )}
    >
      <TreePine className="h-4 w-4" aria-hidden="true" />
      Christmas
    </Button>
  );
}
