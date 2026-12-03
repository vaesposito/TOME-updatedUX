import type { TourStep } from "@/components/tour/tour";

/**
 * By function, read on the page itself.
 *
 * The page is the explanation: a function, a category, and a subject, in
 * the same shape as BHAG → Area → T3. Sources reach a T3 by being tagged
 * to it. Nothing is opened over the page.
 */
export const FUNCTIONS_TOUR: readonly TourStep[] = [
  {
    id: "shape",
    anchor: "hub-tab-functions",
    route: () => "/projects?tab=functions",
    title: "Function, category, subject",
    body:
      "A function, such as Marketing, holds a category, such as Events, and that holds a subject, such as Shift forward. The way of working is the same as BHAG → Area → T3. Sources can be tagged so they are part of a T3.",
  },
];
