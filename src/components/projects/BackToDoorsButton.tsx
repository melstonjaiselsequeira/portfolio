"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/projects";
import { cn } from "@/lib/utils";

interface BackToDoorsButtonProps {
  project: ProjectCaseStudy;
  variant?: "top" | "bottom";
}

export function BackToDoorsButton({
  project,
  variant = "top",
}: BackToDoorsButtonProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    router.prefetch("/");
  }, [router]);

  const handleBack = () => {
    if (leaving) return;
    setLeaving(true);

    try {
      sessionStorage.setItem("returnToProjectsSection", "1");
      if (!prefersReducedMotion) {
        sessionStorage.setItem("exitDoorSlug", project.slug);
      }
    } catch {
      // ignore storage errors
    }

    // Navigate directly without mounting a black static blocker screen
    router.push("/", { scroll: false });
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      disabled={leaving}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border text-xs font-semibold text-white transition-all hover:border-[#BE123C]/70 hover:bg-[#1E0811] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE123C]",
        variant === "bottom"
          ? "border-white/20 bg-[#110509] px-5 py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
          : "border-white/15 bg-[#110509]/90 px-4 py-2 text-stone-100"
      )}
    >
      <ArrowLeft className="h-3.5 w-3.5 text-[#FDA4AF]" />
      <span>{leaving ? "Returning..." : "Back to projects"}</span>
    </button>
  );
}
