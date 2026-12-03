"use client";

import Image from "next/image";

import { SantaHat } from "@/components/season/SantaHat";
import { ChristmasSprig } from "@/components/season/ChristmasDecor";
import { useSeason } from "@/components/season/use-season";
import { config } from "@/lib/config";

/** The product mark. At Christmas a hat sits on it. */
export function SeasonalLogo({
  className,
  height,
  width,
}: {
  className?: string;
  height: number;
  width: number;
}) {
  const christmas = useSeason() === "christmas";

  return (
    <span className="relative inline-flex shrink-0 items-center">
      <Image
        alt=""
        aria-hidden="true"
        className={className}
        height={height}
        src={config.logoUrl}
        unoptimized
        width={width}
      />
      {christmas ? (
        <svg
          viewBox="0 0 88 72"
          data-testid="season-hat"
          className="pointer-events-none absolute left-1/2 top-0 h-1/2 w-2/3 -translate-x-1/2 -translate-y-1/4"
          aria-hidden="true"
        >
          <SantaHat />
        </svg>
      ) : null}
      <ChristmasSprig className="pointer-events-none absolute -bottom-1 -right-1 h-5 w-6" />
    </span>
  );
}
