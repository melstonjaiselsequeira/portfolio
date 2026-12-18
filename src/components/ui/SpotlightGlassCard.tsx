"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface SpotlightGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  showCrosshairs?: boolean;
}

export function SpotlightGlassCard({
  children,
  className,
  spotlightColor = "rgba(159, 18, 57, 0.24)",
  showCrosshairs = false,
  onMouseMove,
  onMouseLeave,
  ...props
}: SpotlightGlassCardProps) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setCoords((prev) => ({ ...prev, active: false }));
    onMouseLeave?.(e);
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "group relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#110509]/70 shadow-[0_24px_70px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,232,238,0.09)] backdrop-blur-2xl transition-all duration-300 hover:border-[#BE123C]/40 hover:bg-[#1A0810]/82",
        className
      )}
      {...props}
    >
      {/* Hover-only burgundy spotlight */}
      <div
        aria-hidden="true"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}% ${coords.y}%, ${spotlightColor}, transparent 66%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      {/* Luminous burgundy-rose top edge catch-light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#E11D48]/50 to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-100"
      />

      {showCrosshairs && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 font-mono-tech text-[9px] text-white/15 group-hover:text-rose-300/50 transition-colors"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 font-mono-tech text-[9px] text-white/15 group-hover:text-[#F3D5A5]/50 transition-colors"
          >
            +
          </span>
        </>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
