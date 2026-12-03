import type { TourStep, TourSubject } from "@/components/tour/tour";

const NO_SUBJECT =
  "This step needs a subject, and there is not one yet.";

const NO_PAGE =
  "This step needs a page in a subject, and there is not one to borrow yet.";

const NO_T3 =
  "This step needs a project (a T3), and there is not one here yet.";

function subjectHome(subject: TourSubject): string | null {
  return subject.subjectSlug ? `/projects/${subject.subjectSlug}/tome` : null;
}

function subjectSources(subject: TourSubject): string | null {
  return subject.subjectSlug
    ? `/projects/${subject.subjectSlug}/tome/settings?tab=sources`
    : null;
}

function subjectPage(subject: TourSubject): string | null {
  if (!subject.subjectSlug || !subject.subjectPagePath) return null;
  const path = subject.subjectPagePath.split("/").map(encodeURIComponent).join("/");
  return `/projects/${subject.subjectSlug}/tome/wiki/${path}`;
}

function projectHome(subject: TourSubject): string | null {
  return subject.t3Slug ? `/projects/${subject.t3Slug}/tome` : null;
}

function projectRelated(subject: TourSubject): string | null {
  return subject.t3Slug ? `/projects/${subject.t3Slug}/tome/related` : null;
}

/**
 * Function, then subject, then project.
 *
 * A subject is filled by the sources selected for it. A run writes those
 * into its pages, which is the knowledge TOME keeps. A T3 receives that
 * knowledge when a page is tagged to the project. The tour opens the tag
 * control and then the project's related content. It does not start a run,
 * and it does not save a tag.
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
      "By function reads the organisation as Function → Category → Subject. A function is the team. The categories under it divide the knowledge that team keeps. The catalogue's projects are a different list.",
  },
  {
    id: "subject",
    anchor: "project-home",
    route: subjectHome,
    unavailable: NO_SUBJECT,
    title: "Then a subject, which holds the knowledge",
    body:
      "A subject is a space on this axis. Home is the knowledge TOME keeps for it: the pages a run writes from the sources selected for this subject.",
  },
  {
    id: "sources",
    anchor: "sources-connect",
    waitingAnchor: "sources-tab",
    hint: "Open Settings, then Sources. That is where the subject chooses what it reads.",
    route: subjectSources,
    unavailable: NO_SUBJECT,
    title: "The selected sources are what gets written",
    body:
      "A repository, a wiki space, or a room. Attaching one records it here. The next run reads the sources you selected and writes them into this subject's pages. A source left unattached is not in the knowledge.",
  },
  {
    id: "project",
    anchor: "project-home",
    route: projectHome,
    unavailable: NO_T3,
    title: "Then the project, which is the T3",
    body:
      "On the other axis the levels are BHAG → Area → Project. The project is the T3. It keeps its own pages from its own sources. A subject's knowledge reaches this project when a page is tagged to it.",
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
