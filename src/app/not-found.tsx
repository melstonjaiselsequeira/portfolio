import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#060204] bg-editorial-grid px-4 text-center">
      <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#FDA4AF]">
        Error 404
      </p>
      <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-white sm:text-7xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-sm text-stone-400">
        The route you requested doesn&apos;t exist in this portfolio. Head back
        to inspect the projects and engineering case studies.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#060204] transition-colors hover:bg-rose-50"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </main>
  );
}
