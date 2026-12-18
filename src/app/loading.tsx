export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#060204]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-[#BE123C]" />
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-stone-400">
          Loading Portfolio
        </p>
      </div>
    </div>
  );
}
