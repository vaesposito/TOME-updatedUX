/**
 * The seasonal look, kept in this browser.
 *
 * Only the known seasons are accepted. Anything else is ignored, and
 * December wears Christmas until the reader says otherwise.
 */

export const SEASON_KEY = "tome.season";
export const SEASON_EVENT = "tome-season";

export type Season = "christmas" | "off";

function known(value: string | null): Season | null {
  if (value === "christmas" || value === "off") return value;
  return null;
}

export function readSeason(now: Date = new Date()): Season {
  if (typeof window !== "undefined") {
    try {
      const stored = known(window.localStorage.getItem(SEASON_KEY));
      if (stored) return stored;
    } catch {
      // A window that refuses storage still follows the month.
    }
  }
  return now.getMonth() === 11 ? "christmas" : "off";
}

export function writeSeason(season: Season): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SEASON_KEY, season);
  } catch {
    // The look still changes for this visit through the event.
  }
  window.dispatchEvent(new Event(SEASON_EVENT));
}
