import { FUNCTIONS_TOUR } from "../functions-tour";

describe("the functions walkthrough", () => {
  it("stays on By function and opens nothing over the page", () => {
    expect(FUNCTIONS_TOUR.map((entry) => entry.id)).toEqual(["shape"]);
    const step = FUNCTIONS_TOUR[0];
    expect(step.anchor).toBe("hub-tab-functions");
    expect(step.route?.({ slug: null, pagePath: null, otherSlug: null })).toBe(
      "/projects?tab=functions",
    );
    expect(step.opens).toBeUndefined();
    expect(step.body).toMatch(/Marketing/);
    expect(step.body).toMatch(/Events/);
    expect(step.body).toMatch(/Shift forward/);
    expect(step.body).toMatch(/BHAG → Area → T3/);
    expect(step.body).toMatch(/tagged/);
  });
});
