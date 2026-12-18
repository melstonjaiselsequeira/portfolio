"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ArchitecturalDoorTheme {
  surface: string;
  trim: string;
  glow: string;
  interior: string;
}

// Tactile, studio-lit satin door finishes inspired by the reference photo
const ARCHITECTURAL_DOORS: ArchitecturalDoorTheme[] = [
  {
    // Royal Cobalt Satin (like Door 1 in photo)
    surface: "linear-gradient(165deg, #2D6CDF 0%, #1E4DB7 52%, #133280 100%)",
    trim: "rgba(191, 219, 254, 0.28)",
    glow: "rgba(56, 189, 248, 0.35)",
    interior: "radial-gradient(circle at 50% 45%, rgba(30, 58, 138, 0.35), #03050A 78%)",
  },
  {
    // Matte Obsidian Charcoal (like Door 2 in photo)
    surface: "linear-gradient(165deg, #2A3042 0%, #191D2A 54%, #0E111A 100%)",
    trim: "rgba(226, 232, 240, 0.16)",
    glow: "rgba(129, 140, 248, 0.32)",
    interior: "radial-gradient(circle at 50% 45%, rgba(49, 46, 129, 0.32), #03050A 78%)",
  },
  {
    // Sage Emerald Satin (like Door 3 in photo)
    surface: "linear-gradient(165deg, #529B7B 0%, #37755B 52%, #224D3B 100%)",
    trim: "rgba(209, 250, 229, 0.25)",
    glow: "rgba(52, 211, 153, 0.32)",
    interior: "radial-gradient(circle at 50% 45%, rgba(16, 85, 65, 0.35), #03050A 78%)",
  },
  {
    // Warm Terracotta Satin (like Door 4 in photo)
    surface: "linear-gradient(165deg, #D97A36 0%, #B3591E 54%, #7A380E 100%)",
    trim: "rgba(254, 215, 170, 0.28)",
    glow: "rgba(251, 146, 60, 0.32)",
    interior: "radial-gradient(circle at 50% 45%, rgba(124, 45, 18, 0.35), #03050A 78%)",
  },
  {
    // Royal Indigo Satin
    surface: "linear-gradient(165deg, #564BE0 0%, #3E34B0 54%, #251E75 100%)",
    trim: "rgba(224, 231, 255, 0.25)",
    glow: "rgba(129, 140, 248, 0.36)",
    interior: "radial-gradient(circle at 50% 45%, rgba(55, 48, 163, 0.35), #03050A 78%)",
  },
  {
    // Deep Petrol Teal Satin
    surface: "linear-gradient(165deg, #277E96 0%, #1B5D72 54%, #103B4A 100%)",
    trim: "rgba(207, 250, 254, 0.25)",
    glow: "rgba(34, 211, 238, 0.34)",
    interior: "radial-gradient(circle at 50% 45%, rgba(21, 94, 117, 0.35), #03050A 78%)",
  },
  {
    // Velvet Plum Satin
    surface: "linear-gradient(165deg, #7A449E 0%, #582B78 54%, #381850 100%)",
    trim: "rgba(243, 232, 255, 0.24)",
    glow: "rgba(168, 85, 247, 0.34)",
    interior: "radial-gradient(circle at 50% 45%, rgba(88, 28, 135, 0.35), #03050A 78%)",
  },
  {
    // Warm Slate Bronze Satin
    surface: "linear-gradient(165deg, #585263 0%, #3C3847 54%, #24212C 100%)",
    trim: "rgba(226, 232, 240, 0.2)",
    glow: "rgba(253, 230, 138, 0.26)",
    interior: "radial-gradient(circle at 50% 45%, rgba(71, 85, 105, 0.3), #03050A 78%)",
  },
];

type CameraMode = "idle" | "entering" | "exit-start" | "exiting";

export function ProjectsSection() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const doorRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const navTimerRef = useRef<number | null>(null);
  const exitHandledRef = useRef(false);

  const stageScale = useMotionValue(1);
  const stageOpacity = useMotionValue(1);

  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [activeDoorSlug, setActiveDoorSlug] = useState<string | null>(null);
  const [cameraMode, setCameraMode] = useState<CameraMode>("idle");
  const [origin, setOrigin] = useState<string>("50% 50%");

  // Compute unscaled layout-relative door center inside stageEl (immune to CSS scale() transforms)
  const computeOriginForDoor = (slug: string): string => {
    const stageEl = stageRef.current;
    const doorEl = doorRefs.current[slug];
    if (!stageEl || !doorEl) return "50% 50%";

    let x = doorEl.offsetWidth * 0.54;
    let y = doorEl.offsetHeight * 0.5;
    let current: HTMLElement | null = doorEl;

    while (current && current !== stageEl) {
      x += current.offsetLeft;
      y += current.offsetTop;
      current = current.offsetParent as HTMLElement | null;
    }

    if (current !== stageEl) {
      const stageRect = stageEl.getBoundingClientRect();
      const doorRect = doorEl.getBoundingClientRect();
      const scaleX =
        stageEl.offsetWidth > 0 ? stageRect.width / stageEl.offsetWidth : 1;
      const scaleY =
        stageEl.offsetHeight > 0 ? stageRect.height / stageEl.offsetHeight : 1;
      x = (doorRect.left - stageRect.left) / scaleX + doorEl.offsetWidth * 0.54;
      y = (doorRect.top - stageRect.top) / scaleY + doorEl.offsetHeight * 0.5;
    }

    return `${Math.round(x)}px ${Math.round(y)}px`;
  };

  // Handle instant snap to #projects and exact reverse camera pull-out from the returned door
  useLayoutEffect(() => {
    let shouldSnap = false;
    let pendingExitSlug: string | null = null;

    try {
      if (sessionStorage.getItem("returnToProjectsSection") === "1") {
        shouldSnap = true;
      }
      const storedExit = sessionStorage.getItem("exitDoorSlug");
      if (storedExit) {
        pendingExitSlug = storedExit;
      }
    } catch {
      // ignore storage errors
    }

    const snapInstantly = () => {
      const el = document.getElementById("projects");
      if (!el) return;
      const prev = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      const targetY = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo(0, targetY);
      document.documentElement.style.scrollBehavior = prev;
    };

    if (shouldSnap || pendingExitSlug || window.location.hash === "#projects") {
      snapInstantly();

      if (pendingExitSlug && !prefersReducedMotion && !exitHandledRef.current) {
        exitHandledRef.current = true;
        const doorOrigin = computeOriginForDoor(pendingExitSlug);
        setOrigin(doorOrigin);
        setActiveDoorSlug(pendingExitSlug);
        // Jump synchronously BEFORE first paint to zoomed-in inside-doorway POV
        stageScale.jump(3.4);
        stageOpacity.jump(0.15);
        setCameraMode("exit-start");
      }

      const raf = window.requestAnimationFrame(() => {
        snapInstantly();
        try {
          sessionStorage.removeItem("returnToProjectsSection");
          sessionStorage.removeItem("exitDoorSlug");
        } catch {
          // ignore storage errors
        }
      });

      return () => window.cancelAnimationFrame(raf);
    }
  }, [prefersReducedMotion, stageOpacity, stageScale]);

  // Phase 2 of exit: wait 1 painted frame at zoomed-in scale(3.4) + door(-86deg), then smoothly glide out over 1.05s
  useEffect(() => {
    if (cameraMode !== "exit-start") return;

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setCameraMode("exiting");
        animate(stageScale, 1, {
          duration: 1.05,
          ease: [0.22, 1, 0.36, 1],
        });
        animate(stageOpacity, 1, {
          duration: 0.5,
          ease: "easeOut",
        });
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [cameraMode, stageOpacity, stageScale]);

  // Finish exit state cleanly after the 1.05s pull-out + door close completes
  useEffect(() => {
    if (cameraMode !== "exiting") return;
    const tFinish = window.setTimeout(() => {
      setCameraMode("idle");
      setActiveDoorSlug(null);
      exitHandledRef.current = false;
    }, 1100);
    return () => window.clearTimeout(tFinish);
  }, [cameraMode]);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
    };
  }, []);

  const handleOpenDoor = (slug: string) => {
    if (cameraMode !== "idle") return;
    router.prefetch(`/projects/${slug}`);

    if (prefersReducedMotion) {
      router.push(`/projects/${slug}`);
      return;
    }

    const doorOrigin = computeOriginForDoor(slug);
    setOrigin(doorOrigin);
    setHoveredSlug(null);
    setActiveDoorSlug(slug);
    setCameraMode("entering");

    // Smooth imperative 1.05s forward glide into the open doorway
    animate(stageScale, 3.4, {
      duration: 1.05,
      ease: [0.4, 0, 0.2, 1],
    });
    animate(stageOpacity, 0, {
      duration: 0.42,
      delay: 0.58,
      ease: "easeIn",
    });

    navTimerRef.current = window.setTimeout(() => {
      router.push(`/projects/${slug}`);
    }, 1000);
  };

  return (
    <section
      id="projects"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden border-t border-white/[0.08] bg-[#080205]/45 pt-[76px] pb-5 backdrop-blur-[1px]"
    >
      {/* REAL CAMERA-ZOOM STAGE: Imperative GPU-driven 1x <-> 3.4x glide with zero snapping */}
      <motion.div
        ref={stageRef}
        style={{
          scale: stageScale,
          opacity: stageOpacity,
          transformOrigin: origin,
          willChange: "transform, opacity",
        }}
        className="relative mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10"
      >
        <div className="flex flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BE123C]/40 bg-[#881337]/25 px-3.5 py-1 font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#FDA4AF]">
            Selected Projects · {projects.length} Verified Builds
          </span>
          <h2 className="mt-2 text-center font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Projects
          </h2>

          {/* 8 Photo-Faithful Sculpted Architectural Arched Doors (2 rows of 4, scaled cleanly to fit 100% viewport) */}
          <div className="mt-5 grid w-full max-w-5xl grid-cols-2 gap-x-5 gap-y-5 md:grid-cols-4 md:gap-x-7">
            {projects.map((project, idx) => {
              const theme = ARCHITECTURAL_DOORS[idx % ARCHITECTURAL_DOORS.length];
              const isHovered = hoveredSlug === project.slug && cameraMode === "idle";
              const isActive = activeDoorSlug === project.slug;
              const isDoorOpen = isHovered || isActive;
              const isDimmed =
                (cameraMode === "idle" && hoveredSlug !== null && !isHovered) ||
                (cameraMode === "entering" && !isActive);
              const openCardOnLeft = idx % 4 >= 2;

              return (
                <div
                  key={project.slug}
                  ref={(el) => {
                    doorRefs.current[project.slug] = el;
                  }}
                  onMouseEnter={() => {
                    if (cameraMode === "idle") setHoveredSlug(project.slug);
                  }}
                  onMouseLeave={() => {
                    if (cameraMode === "idle") setHoveredSlug(null);
                  }}
                  className={cn(
                    "relative flex flex-col items-center transition-all duration-500 ease-out",
                    isDoorOpen ? "z-30" : "z-10",
                    isDimmed && "opacity-[0.1] scale-[0.97]"
                  )}
                >
                  <button
                    type="button"
                    onFocus={() => {
                      if (cameraMode === "idle") setHoveredSlug(project.slug);
                    }}
                    onBlur={() => setHoveredSlug(null)}
                    onClick={() => handleOpenDoor(project.slug)}
                    aria-label={`Enter ${project.title}`}
                    className="group relative flex w-full flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    style={{ borderRadius: "999px 999px 6px 6px" }}
                  >
                    {/* Subtle Ambient Studio Wall Light Behind Hovered Door */}
                    <div
                      aria-hidden="true"
                      style={{
                        background: theme.glow,
                        opacity: isDoorOpen ? 0.5 : 0,
                      }}
                      className="pointer-events-none absolute -inset-4 -z-10 rounded-full blur-3xl transition-opacity duration-500"
                    />

                    {/* OUTER SCULPTED ARCHITECTURAL ARCH CASING (Photo-Faithful Beveled Frame) */}
                    <div
                      className="relative w-full max-w-[clamp(152px,23vh,206px)] p-[7px] pb-0 shadow-[0_24px_52px_rgba(0,0,0,0.75)]"
                      style={{
                        borderRadius: "9999px 9999px 2px 2px",
                        background:
                          "linear-gradient(180deg, #9AA5B8 0%, #5B6478 36%, #2C3344 100%)",
                        boxShadow:
                          "0 24px 55px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.45), inset 0 -1px 0 rgba(0,0,0,0.6)",
                      }}
                    >
                      {/* Inner Recessed Door Jamb Cavity */}
                      <div
                        style={{
                          perspective: "1050px",
                          borderRadius: "9999px 9999px 0 0",
                          background: theme.interior,
                          height: "clamp(192px, 31vh, 260px)",
                        }}
                        className="relative w-full overflow-hidden border-x border-t border-black/70 shadow-[inset_0_10px_28px_rgba(0,0,0,0.92)]"
                      >
                        {/* Dark Pitch Interior Room Opening Behind the Swinging Door */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-[#050814]/85 to-[#0B1224]/75"
                        />

                        {/* Subtle Floor Threshold Reflection inside Open Room */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-sky-300/[0.08] to-transparent"
                        />

                        {/* SCULPTED SATIN DOOR LEAF: Single silky curve synced directly to 1.05s camera glide */}
                        <motion.div
                          initial={false}
                          animate={
                            (cameraMode === "entering" ||
                              cameraMode === "exit-start") &&
                            isActive
                              ? { rotateY: -86 }
                              : cameraMode === "exiting" && isActive
                              ? { rotateY: 0 }
                              : isHovered
                              ? { rotateY: -66 }
                              : { rotateY: 0 }
                          }
                          transition={
                            cameraMode === "exit-start" && isActive
                              ? { duration: 0 }
                              : cameraMode === "entering" && isActive
                              ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                              : cameraMode === "exiting" && isActive
                              ? { duration: 1.05, ease: [0.22, 1, 0.36, 1] }
                              : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                          }
                          style={{
                            transformOrigin: "left center",
                            borderRadius: "9999px 9999px 0 0",
                            background: theme.surface,
                          }}
                          className="relative z-20 flex h-full w-full flex-col items-center justify-between px-3 pt-8 pb-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),4px_0_24px_rgba(0,0,0,0.65)]"
                        >
                          {/* Vertical Architectural Wood/Satin Fluting Lines (matching photo texture!) */}
                          <div
                            aria-hidden="true"
                            style={{
                              borderRadius: "9999px 9999px 0 0",
                              backgroundImage:
                                "repeating-linear-gradient(90deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 1px, transparent 1px, transparent 9px)",
                            }}
                            className="pointer-events-none absolute inset-0"
                          />

                          {/* Recessed Inner Arch Molding Trim */}
                          <div
                            aria-hidden="true"
                            style={{
                              borderRadius: "9999px 9999px 0 0",
                              borderColor: theme.trim,
                            }}
                            className="pointer-events-none absolute inset-[10px] bottom-0 border-x border-t"
                          />

                          {/* BRUSHED-GOLD BRASS NAMEPLATE PLAQUE WITH 4 CORNER RIVETS (Exact photo detail!) */}
                          <div
                            style={{
                              background:
                                "linear-gradient(135deg, #F8DF8B 0%, #D4A43A 48%, #A67919 100%)",
                              boxShadow:
                                "0 3px 10px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.75)",
                            }}
                            className="relative z-10 mt-1 w-full max-w-[144px] rounded-[3px] border border-amber-900/40 px-2.5 py-2 text-center"
                          >
                            {/* 4 Tiny Corner Brass Screws */}
                            <span className="absolute top-1 left-1 h-1 w-1 rounded-full bg-amber-950/60" />
                            <span className="absolute top-1 right-1 h-1 w-1 rounded-full bg-amber-950/60" />
                            <span className="absolute bottom-1 left-1 h-1 w-1 rounded-full bg-amber-950/60" />
                            <span className="absolute bottom-1 right-1 h-1 w-1 rounded-full bg-amber-950/60" />

                            <p className="font-display text-[10px] font-bold uppercase leading-tight tracking-[0.06em] text-[#1A1305] line-clamp-2">
                              {project.title}
                            </p>
                          </div>

                          {/* HORIZONTAL BRASS LEVER HANDLE + KEYHOLE ESCUTCHEON (Exact photo detail!) */}
                          <div className="relative z-10 flex w-full flex-1 items-center justify-end pr-0.5">
                            <div className="flex flex-col items-end gap-1.5">
                              {/* Horizontal Lever Bar */}
                              <div className="flex items-center">
                                <span
                                  style={{
                                    background:
                                      "linear-gradient(180deg, #FDE68A 0%, #CA8A04 100%)",
                                  }}
                                  className="h-[5px] w-7 rounded-l-full shadow-[0_2px_5px_rgba(0,0,0,0.55)]"
                                />
                                <span
                                  style={{
                                    background:
                                      "radial-gradient(circle at 35% 35%, #FEF3C7, #B45309)",
                                  }}
                                  className="-ml-1 h-3.5 w-3.5 rounded-full border border-amber-900/40 shadow"
                                />
                              </div>
                              {/* Circular Keyhole Plate Below Lever */}
                              <div
                                style={{
                                  background:
                                    "radial-gradient(circle at 35% 35%, #FDE68A, #92400E)",
                                }}
                                className="mr-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-amber-950/40 shadow"
                              >
                                <span className="h-1.5 w-[2px] rounded-full bg-[#1C1204]" />
                              </div>
                            </div>
                          </div>

                          {/* Subtle Engraved Door Number at Base */}
                          <span className="relative z-10 font-mono-tech text-[9px] tracking-[0.24em] text-white/45">
                            {project.number}
                          </span>
                        </motion.div>
                      </div>
                    </div>

                    {/* Architectural Base Plinths & Crisp Studio Floor Molding (Photo-Faithful Base!) */}
                    <div className="relative flex w-full max-w-[238px] items-end justify-between">
                      <span className="h-2.5 w-4 rounded-t-[2px] bg-gradient-to-b from-[#7E889B] to-[#3B4254] shadow" />
                      <span className="h-[3px] flex-1 bg-gradient-to-r from-[#3B4254] via-[#1C2334] to-[#3B4254]" />
                      <span className="h-2.5 w-4 rounded-t-[2px] bg-gradient-to-b from-[#7E889B] to-[#3B4254] shadow" />
                    </div>
                  </button>

                  {/* CLEAN HORIZONTAL TEXT-ONLY FLOATING PREVIEW CARD BESIDE THE HOVERED DOOR */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          x: openCardOnLeft ? 18 : -18,
                          scale: 0.97,
                        }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{
                          opacity: 0,
                          x: openCardOnLeft ? 10 : -10,
                          scale: 0.98,
                        }}
                        transition={{
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          [openCardOnLeft ? "right" : "left"]:
                            "calc(100% + 22px)",
                        }}
                        className="pointer-events-none hidden md:block absolute top-1/2 -translate-y-1/2 z-40 w-[390px] overflow-hidden rounded-2xl border border-white/[0.14] bg-[#110509]/94 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,232,238,0.12)] backdrop-blur-2xl"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-full border border-[#BE123C]/40 bg-[#881337]/28 px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#FDA4AF]">
                            {project.categoryLabel}
                          </span>
                          <span className="font-mono-tech text-[10px] text-stone-500">
                            {project.number}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-stone-400">
                          {project.subtitle}
                        </p>

                        <ul className="mt-3.5 space-y-1.5 text-xs text-stone-200/90">
                          {project.features.slice(0, 3).map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FB7185]" />
                              <span className="line-clamp-1">{feat}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3">
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-white/10 bg-[#060204] px-2 py-0.5 font-mono-tech text-[10px] text-stone-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#F3D5A5]">
                            <span>Enter</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
