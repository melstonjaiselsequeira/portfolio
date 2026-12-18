"use client";

import React from "react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#05050A] px-4 text-center">
      <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-rose-400">
        Unexpected Error
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
        Something went wrong while rendering this view.
      </h1>
      <button
        type="button"
        onClick={reset}
        className="mt-7 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#05050A] hover:bg-blue-100"
      >
        Try Again
      </button>
    </main>
  );
}
