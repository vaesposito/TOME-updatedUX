/** @jest-environment jsdom */

import { fireEvent, render, screen } from "@testing-library/react";

import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import { ChristmasLights, ChristmasSnow } from "@/components/season/ChristmasDecor";
import { SeasonButton } from "@/components/season/SeasonButton";
import { readSeason, SEASON_KEY, writeSeason } from "@/components/season/season";

describe("the seasonal look", () => {
  beforeEach(() => {
    window.localStorage.removeItem(SEASON_KEY);
  });

  it("wears Christmas in December until a choice is saved", () => {
    expect(readSeason(new Date("2026-12-03T12:00:00Z"))).toBe("christmas");
    expect(readSeason(new Date("2026-06-03T12:00:00Z"))).toBe("off");

    window.localStorage.setItem(SEASON_KEY, "nope");
    expect(readSeason(new Date("2026-12-03T12:00:00Z"))).toBe("christmas");

    writeSeason("off");
    expect(readSeason(new Date("2026-12-03T12:00:00Z"))).toBe("off");
  });

  it("puts a hat on the portrait when the header button is on", async () => {
    writeSeason("christmas");
    render(
      <>
        <SeasonButton />
        <WelcomeAvatar id="rune" className="h-8 w-8" />
        <ChristmasLights />
        <ChristmasSnow />
      </>,
    );

    expect(await screen.findByRole("button", { name: "Christmas look on" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "Christmas look on" })).toHaveTextContent("Christmas");
    expect(screen.getByTestId("season-hat")).toBeInTheDocument();
    expect(screen.getByTestId("christmas-lights")).toBeInTheDocument();
    expect(screen.getByTestId("christmas-snow")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Christmas look on" }));

    expect(screen.getByRole("button", { name: "Christmas look" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(screen.queryByTestId("season-hat")).not.toBeInTheDocument();
    expect(screen.queryByTestId("christmas-lights")).not.toBeInTheDocument();
    expect(screen.queryByTestId("christmas-snow")).not.toBeInTheDocument();
  });
});
