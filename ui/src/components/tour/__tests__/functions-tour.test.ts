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
      "link",
      "ingest",
    ]);
  });

  it("opens the creation flow, then links a page and shows ingest on the project", () => {
    expect(step("function").route?.(NOTHING)).toBe("/projects?tab=functions");
    expect(step("function").opens).toEqual(["hub-add-subject"]);
    expect(step("function").anchor).toBe("create-function");
    expect(step("subject").anchor).toBe("create-kind");
    expect(step("subject").opens).toEqual(["hub-add-subject"]);
    expect(step("sources").opens).toEqual(["hub-add-subject", "create-next"]);
    expect(step("project").route?.(NOTHING)).toBe("/projects");
    expect(step("project").opens).toEqual(["hub-create"]);
    expect(step("link").route?.(PLACED)).toBe(
      "/projects/incident-response/tome/wiki/overview.md",
    );
    expect(step("link").opens).toEqual(["page-edit", "page-tags"]);
    expect(step("ingest").route?.(PLACED)).toBe("/projects/build-pipeline/tome/ingest");
    expect(step("ingest").opens).toBeUndefined();
  });

  it("says what is missing when there is no page and no project", () => {
    expect(step("link").route?.(NOTHING)).toBeNull();
    expect(step("ingest").route?.(NOTHING)).toBeNull();
    expect(step("sources").anchor).toBe("create-sources");
  });
});
