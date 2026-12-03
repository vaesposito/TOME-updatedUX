"use client";

import { safePhoto, UPLOAD_AVATAR } from "@/components/projects/welcome";
import { SantaHat } from "@/components/season/SantaHat";
import { useSeason } from "@/components/season/use-season";
import { IllustratedAvatar } from "@/components/tome/marks";

/**
 * One of the greeting portraits, drawn rather than loaded.
 *
 * An uploaded picture is accepted only after it has been redrawn as a small
 * JPEG, so the header never points at a file the reader handed over whole.
 */
export function WelcomeAvatar({
  id,
  photo,
  className,
}: {
  id: string;
  photo?: string | null;
  className?: string;
}) {
  const christmas = useSeason() === "christmas";
  const hat = christmas ? (
    <g data-testid="season-hat" transform="translate(16,0) scale(0.62)">
      <SantaHat />
    </g>
  ) : null;
  const uploaded = id === UPLOAD_AVATAR ? safePhoto(photo) : null;
  if (uploaded) {
    return (
      <span className={`relative inline-flex ${className ?? ""}`}>
        <img src={uploaded} alt="" className="h-full w-full rounded-full object-cover" />
        {christmas ? (
          <svg
            viewBox="0 0 88 72"
            data-testid="season-hat"
            className="pointer-events-none absolute left-1/2 top-0 h-[58%] w-[84%] -translate-x-1/2 -translate-y-[8%]"
            aria-hidden="true"
          >
            <SantaHat />
          </svg>
        ) : null}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <IllustratedAvatar id={id} />
      {hat}
    </svg>
  );
}
