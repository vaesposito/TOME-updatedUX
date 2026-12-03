import { FUNCTIONS_TOUR } from "../functions-tour";
import type { TourSubject } from "../tour";

const PLACED: TourSubject = {
  slug: "build-pipeline",
  pagePath: "overview.md",
  otherSlug: null,
  t3Slug: "build-pipeline",
  subjectSlug: "incident-response",
  subjectPagePath: "overview.md",
};

const NOTHING: TourSubject = { slug: null, pagePath: null, otherSlug: null };

function step(id: string) {
  const found = FUNCTIONS_TOUR.find((entry) => entry.id === id);
  if (!found) throw new Error(`no step ${id}`);
  return found;
}

describe("the functions walkthrough", () => {
  it("walks a function, then a subject, then a project", () => {
    expect(FUNCTIONS_TOUR.map((entry) => entry.id)).toEqual([
      "function",
      "subject",
      "sources",
      "project",
      "tag",
      "landed",
    ]);
  });

  it("opens the subject from its sources and shows the tag on its page", () => {
    expect(step("function").route?.(NOTHING)).toBe("/projects?tab=functions");
    expect(step("subject").route?.(PLACED)).toBe("/projects/incident-response/tome");
    expect(step("sources").route?.(PLACED)).toBe(
      "/projects/incident-response/tome/settings?tab=sources",
    );
    expect(step("project").route?.(PLACED)).toBe("/projects/build-pipeline/tome");
    expect(step("tag").route?.(PLACED)).toBe(
      "/projects/incident-response/tome/wiki/overview.md",
    );
    expect(step("landed").route?.(PLACED)).toBe("/projects/build-pipeline/tome/related");
    expect(step("tag").opens).toEqual(["page-edit", "page-tags"]);
  });

  it("says what is missing when there is no subject and no project", () => {
    expect(step("subject").route?.(NOTHING)).toBeNull();
    expect(step("subject").unavailable).toMatch(/subject/);
    expect(step("project").route?.(NOTHING)).toBeNull();
    expect(step("tag").route?.(NOTHING)).toBeNull();
    expect(step("sources").opens).toBeUndefined();
  });
});
