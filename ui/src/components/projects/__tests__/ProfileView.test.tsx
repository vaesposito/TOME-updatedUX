/** @jest-environment jsdom */

import { render, screen } from "@testing-library/react";

import { ProfileView } from "../ProfileView";

describe("the profile", () => {
  it("shows the reader by name", () => {
    render(<ProfileView />);

    expect(screen.getByRole("heading", { name: "Avery Quinn" })).toBeInTheDocument();
    expect(screen.queryByText(/streak/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Silver/)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Save" })).not.toBeInTheDocument();
  });
});
