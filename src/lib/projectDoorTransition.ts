// Shared in-memory SPA transition state between `/` (#projects doors) and `/projects/[slug]`.
// In-memory state is synchronous (immune to popstate listener ordering and storage restrictions)
// and automatically resets on hard page reloads so stale transitions never replay.

interface DoorExitState {
  slug: string | null;
  returnToProjects: boolean;
}

const state: DoorExitState = {
  slug: null,
  returnToProjects: false,
};

/** Called while a project detail room is mounted so even Browser Back knows which door to exit from. */
export function setActiveProjectRoom(slug: string) {
  state.slug = slug;
  state.returnToProjects = true;
}

/** Called explicitly by BackToDoorsButton before navigating back to `/`. */
export function setExplicitDoorExit(slug: string, animate: boolean) {
  state.returnToProjects = true;
  state.slug = animate ? slug : null;
}

/** Read current pending return/exit state without clearing it (safe for Navbar + ProjectsSection + StrictMode). */
export function getPendingDoorExit(): Readonly<DoorExitState> {
  return state;
}

/** Clear after the ProjectsSection exit animation has been scheduled on the next frame. */
export function clearPendingDoorExit() {
  state.slug = null;
  state.returnToProjects = false;
}
