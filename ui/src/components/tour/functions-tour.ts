import type { TourStep, TourSubject } from "@/components/tour/tour";

const NO_PAGE =
  "This step needs a page in a subject, and there is not one to borrow yet.";

const NO_T3 = "This step needs a project, and there is not one here yet.";

function subjectPage(subject: TourSubject): string | null {
  if (!subject.subjectSlug || !subject.subjectPagePath) return null;
  const path = subject.subjectPagePath.split("/").map(encodeURIComponent).join("/");
  return `/projects/${subject.subjectSlug}/tome/wiki/${path}`;
}

function projectIngest(subject: TourSubject): string | null {
  return subject.t3Slug ? `/projects/${subject.t3Slug}/tome/ingest` : null;
}

/**
 * Function, then subject, then project, inside the creation flow.
 *
 * Add subject opens the flow on the function the subject is filed under.
 * Continue shows the sources that a run writes into the subject's pages.
 * Add project opens the same flow for a project. A link places a page in
 * that project, and an ingest writes the project's own sources into it.
 * The tour opens the flow and the link control. It leaves Run ingest
 * unpressed, and it does not create a space or save a link.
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
      "Add project opens the same flow on the other axis. A project is populated two ways: a link brings in a page written elsewhere, and an ingest writes the sources selected here into its own pages.",
  },
  {
    id: "link",
    anchor: "page-tags",
    waitingAnchor: "page-edit",
    opens: ["page-edit", "page-tags"],
    hint: "Choose Edit. Connect to a space sits with the page's own details.",
    route: subjectPage,
    unavailable: NO_PAGE,
    title: "Link a page into the project",
    body:
      "Connect to a space and choose the project. The page stays in the subject, where the sources wrote it, and the link also places it in the project, including what that project's agent can read. For one passage, type # in the editor and pick the project there.",
  },
  {
    id: "ingest",
    anchor: "ingest-run",
    route: projectIngest,
    unavailable: NO_T3,
    title: "Ingest fills the project from its sources",
    body:
      "Run ingest reads every source selected for this project and writes those pages here. A link brings in a page from a subject. An ingest fills the project from its own sources.",
  },
];
