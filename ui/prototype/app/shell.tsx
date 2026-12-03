"use client";

/**
 * The application shell, with a function where the server used to be.
 *
 * Everything below this point is the real thing: the same navigation rail,
 * header, tours and screens the application renders. What differs is that
 * the API is answered from fixtures, the session is invented, and the
 * configuration a server would have injected is set here.
 */

import { SessionProvider } from "next-auth/react";
import { usePathname } from "next/navigation";
import * as React from "react";

import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/ui/toast";
import { ApplicationNavigationProvider } from "@/components/layout/ApplicationNavigationContext";
import { HeaderBreadcrumbSlotProvider } from "@/components/layout/HeaderBreadcrumbSlot";
import { ChristmasSnow } from "@/components/season/ChristmasDecor";
import { AppHeader } from "@/components/layout/AppHeader";
import {
  ApplicationNavigationDrawer,
  ApplicationNavigationRail,
} from "@/components/layout/ApplicationNavigation";
import { TourRunner } from "@/components/tour/TourRunner";
import { TomeWiki } from "@/components/tome/TomeWiki";

import { installMockApi, isSessionSpace } from "~/mock/api";
import { USER } from "~/mock/data";
import {
  repointRootAbsoluteAssets,
  seedBrowserState,
} from "~/mock/browser-state";
import { PROTOTYPE_THEME } from "~/mock/theme";

// Before the first render rather than in an effect: the screens fetch on
// mount, and a request that left during the first paint would have gone to a
// server that is not there.
if (typeof window !== "undefined") {
  installMockApi();
  seedBrowserState();
  repointRootAbsoluteAssets();
  const w = window as unknown as { __APP_CONFIG__?: Record<string, unknown> };
  w.__APP_CONFIG__ = {
    ...(w.__APP_CONFIG__ ?? {}),
    appName: "TOME",
    tagline: "The organisation, written down",
    description: "A prototype of the TOME interface",
    ssoEnabled: false,
    storageMode: "memory",
    tomeEnabled: true,
    workflowsEnabled: false,
    // Feedback is offered here the way it is in a deployment that has a
    // ticket provider configured. Both keys have to be named: the control
    // asks for the two together, and a deployment derives the second from
    // whichever provider it has, which a static export has none of.
    reportProblemEnabled: true,
    ticketEnabled: true,
    // The application reads this object instead of its own defaults rather
    // than on top of them, so anything left out here comes back undefined.
    // The appearance keys have to be named: the header's appearance hydrator
    // runs on every page and falls back to the system preference when it
    // cannot find a configured theme, which would undo the head script a
    // moment after the first paint.
    defaultTheme: PROTOTYPE_THEME,
    defaultFontFamily: "inter",
    defaultFontSize: "medium",
    defaultGradientTheme: "default",
    // Named from the same place the export's own rendering reads it, so the
    // two agree: the browser takes this object as it stands, and a mark that
    // differed from the one already written into the file would be a
    // mismatch.
    logoUrl: process.env.NEXT_PUBLIC_LOGO_URL ?? "/logo.svg",
    logoStyle: "default",
  };
}

const SESSION = {
  user: { name: USER.name, email: USER.email, image: null },
  expires: "2099-01-01T00:00:00.000Z",
};

/** The space named by a project href, ignoring the prototype's path prefix. */
function slugIn(href: string): string | null {
  let path = href;
  try {
    path = new URL(href, window.location.href).pathname;
  } catch {
    return null;
  }
  const base = process.env.NEXT_PUBLIC_PROTOTYPE_BASE_PATH ?? "";
  if (base && (path === base || path.startsWith(`${base}/`))) {
    path = path.slice(base.length) || "/";
  }
  const match = path.match(/^\/projects\/([^/]+)\/?/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

/**
 * A space created this visit has no exported file. Opening its link would
 * land on the prototype's not-found page, so the shell draws the project
 * itself and keeps the address under the prototype's prefix.
 */
function useCreatedSpace(): string | null {
  const pathname = usePathname();
  const [opened, setOpened] = React.useState<string | null>(null);
  React.useEffect(() => {
    // The address first. A client navigation to a slug that was never
    // exported can leave the router on its not-found route while the
    // address is the space that was just created.
    const slug = slugIn(window.location.href) ?? (pathname ? slugIn(pathname) : null);
    setOpened(slug && isSessionSpace(slug) ? slug : null);
  }, [pathname]);
  React.useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const slug = slugIn(anchor.href);
      if (!slug || !isSessionSpace(slug)) return;
      event.preventDefault();
      event.stopPropagation();
      const base = process.env.NEXT_PUBLIC_PROTOTYPE_BASE_PATH ?? "";
      window.history.pushState(null, "", `${base}/projects/${encodeURIComponent(slug)}/tome/`);
      setOpened(slug);
    };
    const onPop = () => {
      const slug = slugIn(window.location.href);
      setOpened(slug && isSessionSpace(slug) ? slug : null);
    };
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return opened;
}

export function PrototypeShell({ children }: { children: React.ReactNode }) {
  const created = useCreatedSpace();
  return (
    <SessionProvider session={SESSION as never} refetchInterval={0}>
      {/* The head script has normally settled the theme before this mounts,
          and the provider stands down when it finds it has. Naming the
          default here too is for the case where the script did not run: the
          page would otherwise fall back to the system preference of whatever
          machine it was opened on. */}
      <ThemeProvider defaultTheme={PROTOTYPE_THEME}>
        <ToastProvider>
          <ApplicationNavigationProvider initialCollapsed={false}>
            <HeaderBreadcrumbSlotProvider>
              {/* The whole shell waits for the browser, not just the screen
                  inside it.

                  Screens, the navigation rail, the header and the
                  walkthrough all read the query to know what they are
                  showing. The application answers that per request; an
                  exported file cannot, so anything reading it has to be
                  behind a boundary, and drawing the line around the shell
                  rather than around each reader means the next one does not
                  break the export. Nothing is lost by it: every screen here
                  is client-rendered anyway, and the theme is already settled
                  by the head script before this mounts. */}
              <React.Suspense fallback={null}>
                <div className="app-shell-canvas relative isolate flex h-dvh overflow-hidden bg-background noise-overlay">
                  <ChristmasSnow />
                  <ApplicationNavigationRail />
                  <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
                    <AppHeader />
                    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
                      {created ? <TomeWiki slug={created} /> : children}
                    </div>
                  </div>
                  <ApplicationNavigationDrawer />
                  <TourRunner />
                </div>
              </React.Suspense>
            </HeaderBreadcrumbSlotProvider>
          </ApplicationNavigationProvider>
        </ToastProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
