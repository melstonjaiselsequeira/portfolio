// Shared synchronous SPA transition state between `/` (#projects doors) and `/projects/[slug]`.
// Stored on globalThis (window) so it is guaranteed shared across separate Turbopack/Webpack route chunks
// and Fast Refresh in dev mode, while automatically resetting on hard page reloads.

interface DoorExitState {
  slug: string | null;
  returnToProjects: boolean;
}

const GLOBAL_KEY = "__melstonProjectDoorExitState__";

function getStore(): DoorExitState {
  const g = globalThis as typeof globalThis & {
    [GLOBAL_KEY]?: DoorExitState;
  };
  if (!g[GLOBAL_KEY]) {
    g[GLOBAL_KEY] = {
      slug: null,
      returnToProjects: false,
    };
  }
  return g[GLOBAL_KEY];
}

/** Called while a project detail room is mounted so even Browser Back knows which door to exit from. */
export function setActiveProjectRoom(slug: string) {
  const store = getStore();
  store.slug = slug;
  store.returnToProjects = true;
}

/** Called explicitly by BackToDoorsButton before navigating back to `/`. */
export function setExplicitDoorExit(slug: string, animate: boolean) {
  const store = getStore();
  store.returnToProjects = true;
  store.slug = animate ? slug : null;
}

/** Read current pending return/exit state without clearing it (safe for Navbar + ProjectsSection + StrictMode). */
export function getPendingDoorExit(): Readonly<DoorExitState> {
  return getStore();
}

/** Clear after the ProjectsSection exit animation has started. */
export function clearPendingDoorExit() {
  const store = getStore();
  store.slug = null;
  store.returnToProjects = false;
}
