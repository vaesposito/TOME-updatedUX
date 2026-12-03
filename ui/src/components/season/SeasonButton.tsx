"use client";

import { TreePine } from "lucide-react";

import { writeSeason } from "@/components/season/season";
import { useSeason } from "@/components/season/use-season";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Turns the Christmas look on and off.
 *
 * The logo and the portrait wear the hat. The choice stays in this browser.
 */
export function SeasonButton() {
  const on = useSeason() === "christmas";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-pressed={on}
      aria-label={on ? "Christmas look on" : "Christmas look"}
      title={
        on
          ? "Christmas look on. The logo and your portrait wear it."
          : "Christmas look. The logo and your portrait wear it."
      }
      onClick={() => writeSeason(on ? "off" : "christmas")}
      className={cn("h-8 w-8", on ? "text-[#E23B4A]" : "text-muted-foreground hover:text-foreground")}
    >
      <TreePine className="h-4 w-4" aria-hidden="true" />
    </Button>
  );
}
