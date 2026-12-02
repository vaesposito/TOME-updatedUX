/** @jest-environment jsdom */

import { render } from "@testing-library/react";

import { NotificationActor } from "../NotificationActor";

describe("a portrait on a notification", () => {
  it("stays off this site", () => {
    const named = render(<NotificationActor name="Jordan Bell" />);
    expect(named.container).toBeEmptyDOMElement();

    const unnamed = render(<NotificationActor name="TOME" />);
    expect(unnamed.container).toBeEmptyDOMElement();
  });
});
