export default function ProjectLoading() {
  // Seamless dark doorway void matching the ProjectsSection portal veil (#060204)
  // so navigating through a door never flashes the root "Loading Portfolio" spinner.
  return <div className="min-h-screen bg-[#060204]" aria-hidden="true" />;
}
