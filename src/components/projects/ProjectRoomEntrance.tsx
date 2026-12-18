"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  setActiveProjectRoom,
  setExplicitDoorExit,
} from "@/lib/projectDoorTransition";

interface ProjectRoomExitContextValue {
  isExiting: boolean;
  triggerExit: (targetSlug?: string) => void;
}

const ProjectRoomExitContext = createContext<ProjectRoomExitContextValue>({
  isExiting: false,
  triggerExit: () => {},
});

export function useProjectRoomExit() {
  return useContext(ProjectRoomExitContext);
}

export function ProjectRoomEntrance({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [isExiting, setIsExiting] = useState(false);
  const exitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    router.prefetch("/");
    // Mark this project room active in synchronous SPA memory so both Back button & browser Back
    // reliably trigger the reverse pull-out animation from this exact door.
    setActiveProjectRoom(slug);

    return () => {
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    };
  }, [router, slug]);

  const triggerExit = useCallback(
    (targetSlug?: string) => {
      if (isExiting) return;
      const exitSlug = targetSlug ?? slug;
      setIsExiting(true);
      setExplicitDoorExit(exitSlug, !prefersReducedMotion);

      if (prefersReducedMotion) {
        router.push("/", { scroll: false });
        return;
      }

      exitTimerRef.current = window.setTimeout(() => {
        router.push("/", { scroll: false });
      }, 250);
    },
    [isExiting, prefersReducedMotion, router, slug]
  );

  return (
    <ProjectRoomExitContext.Provider value={{ isExiting, triggerExit }}>
      {prefersReducedMotion ? (
        <>{children}</>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={
            isExiting
              ? { opacity: 0, scale: 0.96, y: 10 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={
            isExiting
              ? { duration: 0.24, ease: [0.4, 0, 1, 1] }
              : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
          }
          style={{ willChange: "transform, opacity" }}
        >
          {children}
        </motion.div>
      )}
    </ProjectRoomExitContext.Provider>
  );
}
