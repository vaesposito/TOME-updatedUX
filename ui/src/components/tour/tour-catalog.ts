import { AGENT_TOUR } from "@/components/tour/agent-tour";
import { DIGEST_TOUR } from "@/components/tour/digest-tour";
import { EDITING_TOUR } from "@/components/tour/editing-tour";
import { FUNCTIONS_TOUR } from "@/components/tour/functions-tour";
import { GENERAL_TOUR } from "@/components/tour/general-tour";
import { LINKING_TOUR } from "@/components/tour/linking-tour";
import { NOTIFICATION_TOUR } from "@/components/tour/notification-tour";
import { SECTIONS_TOUR } from "@/components/tour/sections-tour";
import { SOURCES_TOUR } from "@/components/tour/sources-tour";
import type { Tour, TourCategory } from "@/components/tour/tour";

/**
 * The shelves, in the order the library shows them.
 *
 * The general tour leads its shelf because it is the only one that assumes
 * nothing. The rest are grouped by what someone came to do, so a reader who
 * wants to write a page does not have to read past the digest to find it.
 */
export const TOUR_CATEGORIES: readonly { id: TourCategory; label: string }[] = [
  { id: "start", label: "Start here" },
  { id: "project", label: "A project" },
  { id: "pages", label: "Pages" },
  { id: "keeping-up", label: "Keeping up" },
];

/**
 * The walkthroughs on offer, in the order they are listed.
 *
 * One tour of the whole product was the wrong shape: most people arrive
 * wanting one thing — to write a page, to stop being notified about
 * everything, to get their coding agent reading the wiki — and sitting
 * through the other twenty steps to reach it is not a tour, it is a toll.
 *
 * The general one leads because it is the only one that assumes nothing.
 * The rest are ordered roughly by how soon someone needs them.
 */
export const TOURS: readonly Tour[] = [
  {
    id: "general",
    category: "start",
    name: "Getting around",
    blurb: "How little there is, both ways of reading it, and what a space holds.",
    steps: GENERAL_TOUR,
  },
  {
    id: "functions",
    category: "project",
    name: "Functions",
    blurb: "The creation flow: a function, a subject, a project, then a link and an ingest.",
    steps: FUNCTIONS_TOUR,
  },
  {
    id: "sections",
    category: "project",
    name: "Inside a project",
    blurb: "What each section of the rail is, and that a BHAG, an area and a T3 share it.",
    steps: SECTIONS_TOUR,
  },
  {
    id: "sources",
    category: "project",
    name: "Connect sources",
    blurb: "Attaching what a space reads, and running an ingest so it is actually read.",
    steps: SOURCES_TOUR,
  },
  {
    id: "editing",
    category: "pages",
    name: "Writing a page",
    blurb: "The page type and its custom prompt, then who hears about it and where it is tagged.",
    steps: EDITING_TOUR,
  },
  {
    id: "notifications",
    category: "keeping-up",
    name: "Notifications",
    blurb: "Where they arrive, and choosing what reaches you.",
    steps: NOTIFICATION_TOUR,
  },
  {
    id: "digest",
    category: "keeping-up",
    name: "The digest",
    blurb: "The week written out, then its schedule and delivery on Webex.",
    steps: DIGEST_TOUR,
  },
  {
    id: "linking",
    category: "pages",
    name: "Connecting spaces",
    blurb: "Connecting a page, then standing in the space it reaches.",
    steps: LINKING_TOUR,
  },
  {
    id: "agent",
    category: "keeping-up",
    name: "The agent and Webex",
    blurb: "Asking TOME, reaching it in Webex, and where else it is listed.",
    steps: AGENT_TOUR,
  },
];

/** The tour with this id, or undefined if it is not one of ours. */
export function findTour(id: string | null | undefined): Tour | undefined {
  return TOURS.find((tour) => tour.id === id);
}

/** The tour a button asks for when it does not name one. */
export const NOTIFICATIONS_TOUR_ID = "notifications";
