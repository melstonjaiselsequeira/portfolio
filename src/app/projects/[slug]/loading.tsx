export default function ProjectLoading() {
  // Transparent void over the persistent layout GlobalShaderLayer so route swaps never flash a spinner.
  return <div className="min-h-screen" aria-hidden="true" />;
}
