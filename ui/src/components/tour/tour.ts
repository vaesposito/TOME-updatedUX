/**
 * What every walkthrough is made of.
 *
 * A tour is a list of steps, each naming a control that is really on the
 * screen, and the runner in TourRunner.tsx walks them. The tours themselves
 * are listed in tour-catalog.ts: a reader chooses the one they want rather
 * than being given the only one we wrote.
 */

/** Where a step can be anchored. Elements carry `data-tour="<id>"`. */
export type TourAnchor =
  | "notifications-bell"
  | "notifications-following"
  | "watch-toggle"
  | "page-notify"
  | "page-edit"
  | "page-cancel"
  | "page-delete"
  | "page-kind"
  | "wiki-arrange"
  | "wiki-new-page"
  | "project-home"
  | "space-related"
  | "space-related-list"
  | "hub-tabs"
  | "hub-search"
  | "hub-create"
  | "create-flow"
  | "create-function"
  | "create-kind"
  | "create-sources"
  | "create-next"
  | "create-back"
  | "create-dismiss"
  | "hub-mcp"
  | "hub-tab-projects"
  | "hub-tab-functions"
  | "hub-function"
  | "hub-tab-overview"
  | "hub-tab-digest"
  | "hub-add-subject"
  | "hub-digest"
  | "hub-digest-configure"
  | "digest-topic"
  | "digest-schedule"
  | "digest-webex"
  | "digest-back"
  | "editor-mode"
  | "custom-prompts"
  | "page-tags"
  | "ask-tome"
  | "ask-webex"
  | "ask-webex-note"
  | "ask-history"
  | "ask-new-window"
  | "home-ask"
  | "webex-settings"
  | "sources-tab"
  | "sources-connect"
  | "sources-run"
  | "ingest-run"
  | "section-overview"
  | "section-wiki"
  | "section-meetings"
  | "section-sources"
  | "section-notes"
  | "section-worklogs"
  | "section-settings"
  | "profile-look"
  | "profile-streak"
  | "profile-medal"
  | "profile-role"
  | "profile-save"
  | "notification-reactions"
  | "notification-amplify"
  | "home-followers"
  | "page-author"
  | "page-impressions"
  | "page-impressions-toggle"
  | "page-reactions"
  | "hub-push-app"
  | "custom-webhook"
  | "custom-api";

/**
 * What a tour had to look up before it could run.
 *
 * Steps about a project depend on the reader: a tour borrows the first one
 * they can actually read rather than shipping a slug that only exists in one
 * deployment.
 */
export interface TourSubject {
  /** A project the reader can read, or null if they can read none. */
  slug: string | null;
  /** A page in that project, for steps about one. */
  pagePath: string | null;
  /**
   * A second project, for the steps that are about two.
   *
   * A connection has two ends, and the walkthrough about making one has to
   * show the other: the page is written here and turns up over there. One
   * project could not say where over there is.
   *
   * The next one the reader can read after the one the rest of the tour
   * borrowed, so that the two are never the same space — which would make
   * the point of the tour impossible to see — and null in a deployment where
   * they can read only one.
   */
  otherSlug: string | null;
  /**
   * The BHAG, area and project (T3) this walk is about.
   *
   * Filled when the borrowed space can be placed in the hierarchy. A project
   * carries its parents; a BHAG or an area carries itself and a project
   * beneath it, when there is one. Absent on a subject, which sits on the
   * other axis, and on a lookup that could not read the space.
   */
  bhagSlug?: string | null;
  areaSlug?: string | null;
  t3Slug?: string | null;
  /**
   * A subject on the function axis, and a page in it.
   *
   * The project steps borrow a project. A subject is a different record, so
   * the functions walkthrough looks one up on its own.
   */
  subjectSlug?: string | null;
  subjectPagePath?: string | null;
}

export interface TourStep {
  id: string;
  title: string;
  body: string;
  /**
   * The element this step is about.
   *
   * Left out for a step that explains an idea rather than a control — what
   * an edge is, say. Those are shown in the middle of the window straight
   * away, rather than after the wait a missing anchor is given.
   */
  anchor?: TourAnchor;
  /**
   * Anchored here instead while `anchor` is absent, with `hint` for the body.
   *
   * For steps whose subject only exists in a particular state — the save-time
   * notification menu appears once a page is being edited — so the step can
   * point at the way in rather than at nothing.
   */
  waitingAnchor?: TourAnchor;
  /** What to do to bring `anchor` into existence. */
  hint?: string;
  /**
   * Controls the runner presses on arrival, in the order given.
   *
   * A step whose subject is a panel behind a button — the bell's list, the
   * Notifications menu, the agent — used to ring the closed button and ask
   * the reader to open it. It opens it for them, so what the step describes
   * is on the screen while they read about it. The last one is usually the
   * step's own `anchor`, since what is being explained is what it opens.
   *
   * Each is put back when the step is left, however the reader leaves it, so
   * that a tour cannot change anything by being walked. Three ways, and the
   * control chooses which by what it says about itself in the DOM:
   *
   * - `data-tour-undo="<anchor>"` names what undoes it. Edit says
   *   `page-cancel`, because pressing Edit again is not a thing you can do:
   *   the button is replaced by the cluster that ends the edit.
   * - `data-tour-undo=""` says it cannot be undone right now, and the runner
   *   does not press it at all. Edit says this when the page has a draft of
   *   the reader's, which Cancel would throw away.
   * - Anything else is put back by being pressed again — a popover shuts, a
   *   tab hands back to the tab that was chosen before it.
   *
   * Steps in a row that name the same control keep it open between them
   * rather than shutting it and pressing it again, and a step that cannot
   * have its control pressed falls back to `waitingAnchor` and `hint` and
   * waits for the reader.
   */
  opens?: readonly TourAnchor[];
  /**
   * Where the anchor lives, or null when it is on every page.
   *
   * A query string counts: the catalogue's four readings are one path with
   * different tabs, so a step about the Digest asks for `?tab=digest`.
   */
  route?: (subject: TourSubject) => string | null;
  /** Shown when `route` comes back empty, naming what is missing. */
  unavailable?: string;
}

/**
 * Which shelf of the library a walkthrough sits on.
 *
 * Four, and no more: a newcomer, the inside of one project, the pages in
 * it, and the ways the reader hears about any of it. A fifth shelf would be
 * a label for a single tour.
 */
export type TourCategory = "start" | "project" | "pages" | "keeping-up";

/** A walkthrough, as the chooser lists it. */
export interface Tour {
  id: string;
  category: TourCategory;
  /** What the chooser calls it. */
  name: string;
  /** One line on what it covers, so the choice can be made without taking it. */
  blurb: string;
  steps: readonly TourStep[];
}

/**
 * Where a tour keeps its place.
 *
 * In `sessionStorage` because a tour walks between routes, and a full page
 * load must not drop the reader back at step one. Per tab, and gone when the
 * tab is — an unfinished tour is not something to be reminded of next week.
 *
 * One key for all of them, holding which tour it belongs to: only one tour
 * can be running, and a key each meant a half-finished one waking up weeks
 * later in a tab that had never been closed.
 */
export const TOUR_STATE_KEY = "grid.tour";

/** Dispatched on `window` to start a tour. `detail.id` names which one. */
export const TOUR_START_EVENT = "grid.tour:start";

/** Ask for a tour by id, from anywhere in the app. */
export function startTour(id: string): void {
  window.dispatchEvent(new CustomEvent(TOUR_START_EVENT, { detail: { id } }));
}

/** Which tour a start event asked for, or null if it did not say. */
export function requestedTourId(event: Event): string | null {
  const detail = (event as CustomEvent<{ id?: unknown }>).detail;
  return typeof detail?.id === "string" ? detail.id : null;
}

/**
 * Whether a walkthrough is part-way through.
 *
 * For anything that opens itself on arrival to check before it does. A tour
 * navigates into projects and pages, and a first-run dialog that greeted it
 * there would cover the step the reader is in the middle of.
 */
export function isTourRunning(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(TOUR_STATE_KEY) !== null;
  } catch {
    return false;
  }
}

/**
 * The project a path is inside, or null if it is not inside one.
 *
 * So a tour started from a project is about that project, rather than about
 * whichever one it would have borrowed from a reader standing on the
 * catalogue.
 */
export function projectSlugFromPath(path: string | null | undefined): string | null {
  const slug = /^\/projects\/([^/?#]+)/.exec(path ?? "")?.[1];
  // `/projects/admin` is TOME's own settings page, not a project.
  if (!slug || slug === "admin") return null;
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

/**
 * Where the borrowed page is, or null if there is none to borrow.
 *
 * Encoded a segment at a time, because a page path holds slashes that are
 * part of the address and may hold spaces that are not.
 */
export function wikiPageRoute(subject: TourSubject): string | null {
  if (!subject.slug || !subject.pagePath) return null;
  const path = subject.pagePath.split("/").map(encodeURIComponent).join("/");
  return `/projects/${subject.slug}/tome/wiki/${path}`;
}

/**
 * Whether two locations name the same place, path and query alike.
 *
 * Compared decoded, because a wiki path is pushed encoded but read back from
 * the router in whichever form the browser settled on. Comparing the raw
 * strings would leave the two disagreeing forever, and the step would push
 * its own route on every render.
 *
 * The query counts: the catalogue's tabs live in one, and a step asking for
 * `?tab=digest` while standing on a bare `/projects` has not arrived yet.
 *
 * A trailing slash does not: `/wiki/page.md` and `/wiki/page.md/` are the
 * same page. Steps are written without one, and a host that serves pages as
 * directories answers with one — so comparing them literally left the step
 * convinced it had not arrived, pushing its route again, being redirected
 * back to the slashed form, and never showing itself at all.
 */
export function samePath(a: string, b: string): boolean {
  const settled = (location: string) => {
    const [path = "", query] = location.split("?");
    // Only a trailing one, and never the whole of the root path.
    const trimmed = path.length > 1 ? path.replace(/\/$/, "") : path;
    const whole = query ? `${trimmed}?${query}` : trimmed;
    try {
      return decodeURIComponent(whole);
    } catch {
      return whole;
    }
  };
  return settled(a) === settled(b);
}
