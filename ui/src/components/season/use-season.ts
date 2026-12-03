"use client";

import { useEffect, useState } from "react";

import { readSeason, SEASON_EVENT, type Season } from "@/components/season/season";

/** The seasonal look, after the page has mounted so the server markup can match. */
export function useSeason(): Season {
  const [season, setSeason] = useState<Season>("off");

  useEffect(() => {
    const sync = () => setSeason(readSeason());
    sync();
    window.addEventListener(SEASON_EVENT, sync);
    return () => window.removeEventListener(SEASON_EVENT, sync);
  }, []);

  return season;
}
