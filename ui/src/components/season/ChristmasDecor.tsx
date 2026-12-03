"use client";

import { Holly } from "@/components/season/SantaHat";
import { useSeason } from "@/components/season/use-season";

const BULB_COLORS = ["#E23B4A", "#3D9A62", "#F6D7A2", "#7EB6FF"] as const;

const FLAKES: ReadonlyArray<{
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
}> = [
  { left: "4%", top: "8%", size: 14, delay: "0s", duration: "18s", opacity: 0.7 },
  { left: "12%", top: "28%", size: 10, delay: "-4s", duration: "22s", opacity: 0.45 },
  { left: "21%", top: "14%", size: 16, delay: "-9s", duration: "20s", opacity: 0.55 },
  { left: "33%", top: "42%", size: 11, delay: "-2s", duration: "24s", opacity: 0.4 },
  { left: "41%", top: "18%", size: 18, delay: "-12s", duration: "19s", opacity: 0.6 },
  { left: "52%", top: "36%", size: 12, delay: "-6s", duration: "21s", opacity: 0.5 },
  { left: "63%", top: "10%", size: 15, delay: "-15s", duration: "17s", opacity: 0.65 },
  { left: "71%", top: "48%", size: 9, delay: "-3s", duration: "23s", opacity: 0.4 },
  { left: "78%", top: "22%", size: 17, delay: "-8s", duration: "20s", opacity: 0.55 },
  { left: "88%", top: "16%", size: 12, delay: "-11s", duration: "18s", opacity: 0.6 },
  { left: "94%", top: "40%", size: 14, delay: "-5s", duration: "22s", opacity: 0.45 },
  { left: "17%", top: "62%", size: 10, delay: "-14s", duration: "25s", opacity: 0.35 },
  { left: "57%", top: "68%", size: 13, delay: "-7s", duration: "19s", opacity: 0.4 },
  { left: "84%", top: "72%", size: 11, delay: "-1s", duration: "21s", opacity: 0.35 },
];

function Snowflake({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

/** A string of lights along the header. */
export function ChristmasLights() {
  if (useSeason() !== "christmas") return null;
  return (
    <div
      data-testid="christmas-lights"
      className="pointer-events-none absolute inset-x-0 -bottom-1.5 z-40 h-4"
      aria-hidden="true"
    >
      <div className="absolute inset-x-3 top-0 h-px bg-[#2C4A32]" />
      <div className="flex h-full items-start justify-between px-3">
        {Array.from({ length: 22 }, (_, index) => {
          const color = BULB_COLORS[index % BULB_COLORS.length];
          return (
            <span
              key={index}
              className="mt-0.5 h-2 w-2 rounded-full"
              style={{ background: color, boxShadow: `0 0 6px ${color}` }}
            />
          );
        })}
      </div>
    </div>
  );
}

/** Snow across the page. It holds still when motion is reduced. */
export function ChristmasSnow() {
  if (useSeason() !== "christmas") return null;
  return (
    <div
      data-testid="christmas-snow"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {FLAKES.map((flake) => (
        <span
          key={`${flake.left}-${flake.top}`}
          className="tome-snowflake absolute text-[#F4F7FB]"
          style={{
            left: flake.left,
            top: flake.top,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            ["--snow-delay" as string]: flake.delay,
            ["--snow-duration" as string]: flake.duration,
          }}
        >
          <Snowflake className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}

/** A sprig for a corner of the header or the mark. */
export function ChristmasSprig({ className }: { className?: string }) {
  if (useSeason() !== "christmas") return null;
  return (
    <svg
      viewBox="0 0 64 48"
      data-testid="christmas-sprig"
      className={className}
      aria-hidden="true"
    >
      <Holly />
    </svg>
  );
}
