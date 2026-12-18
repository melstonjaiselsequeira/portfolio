"use client";

import dynamic from "next/dynamic";

const AmbientShaderBackdrop = dynamic(
  () =>
    import("@/components/canvas/AmbientShaderBackdrop").then(
      (mod) => mod.AmbientShaderBackdrop
    ),
  { ssr: false }
);

export function GlobalShaderLayer() {
  return <AmbientShaderBackdrop />;
}
