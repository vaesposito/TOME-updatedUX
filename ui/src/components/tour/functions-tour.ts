import type { TourStep, TourSubject } from "@/components/tour/tour";

const NO_PAGE =
  "This step needs a page in a subject, and there is not one to borrow yet.";

const NO_T3 =
  "This step needs a project (a T3), and there is not one here yet.";

function subjectPage(subject: TourSubject): string | null {
  if (!subject.subjectSlug || !subject.subjectPagePath) return null;
  const path = subject.subjectPagePath.split("/").map(encodeURIComponent).join("/");
  return `/projects/${subject.subjectSlug}/tome/wiki/${path}`;
}

function projectRelated(subject: TourSubject): string | null {
  return subject.t3Slug ? `/projects/${subject.t3Slug}/tome/related` : null;
}

/**
 * Function, then subject, then project, inside the creation flow.
 *
 * Add subject opens the flow on the function the subject is filed under.
 * Continue shows the sources that a run writes into the subject's pages.
 * Add project opens the same flow for a project. A page tagged to that
 * project is what carries the subject's knowledge across. The tour opens
 * the flow and the tag control. It does not create a space, start a run,
 * or save a tag.
 */
export const FUNCTIONS_TOUR: readonly TourStep[] = [
  {
    id: "function",
    anchor: "hub-function",
    waitingAnchor: "hub-tab-functions",
    hint: "Open By function. The first function is the team this walk starts from.",
    route: () => "/projects?tab=functions",
    title: "First, the function",
    body:
      "By function reads the organisation as Function → Category → Subject. A function is the team. The categories under it divide the knowledge that team keeps. A subject is filed under one of these when you make it.",
  },
  {
    id: "subject",
    anchor: "create-function",
    waitingAnchor: "create-kind",
    opens: ["hub-add-subject"],
    hint: "Choose Add subject. The flow opens on the function this subject is filed under.",
    route: () => "/projects?tab=functions",
    title: "Then a subject, in the creation flow",
    body:
      "Add subject opens this flow. The function is where the subject is filed, and a subject is what the flow makes. The sources on the next step are what a run reads, and the run writes them into the subject's pages — the knowledge TOME keeps.",
  },
  {
    id: "sources",
    anchor: "create-sources",
    waitingAnchor: "create-next",
    opens: ["hub-add-subject", "create-next"],
    hint: "Choose Continue. Connect sources is where this subject chooses what it reads.",
    route: () => "/projects?tab=functions",
    title: "The selected sources are what gets written",
    body:
      "A repository, a wiki space, or a room. What you add here is what the next run writes into this subject. A source left off this list is left out of the knowledge.",
  },
  {
    id: "project",
    anchor: "create-kind",
    opens: ["hub-create"],
    route: () => "/projects",
    title: "Then the project",
    body:
      "Add project opens the same flow on the other axis. A project keeps its own pages from the sources selected in that flow. A subject's knowledge reaches this project when a page is tagged to it.",
  },
  {
    id: "tag",
    anchor: "page-tags",
    waitingAnchor: "page-edit",
    opens: ["page-edit", "page-tags"],
    hint: "Choose Edit. Connect to a space sits with the page's own details.",
    route: subjectPage,
    unavailable: NO_PAGE,
    title: "Tag the page to populate the T3",
    body:
      "Connect to a space and choose the project. The page stays in the subject, where the sources wrote it, and the tag also places it in that T3. For one passage, type # in the editor and pick the project there.",
  },
  {
    id: "landed",
    anchor: "space-related-list",
    route: projectRelated,
    unavailable: NO_T3,
    title: "The tagged page is now in the project",
    body:
      "Related content is the list of pages tagged toward this T3. They were generated on the subject from its sources. The tag is how they populate the project, including the knowledge its agent can read.",
  },
];
