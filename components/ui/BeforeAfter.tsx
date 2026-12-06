"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { ImageSlot } from "@/config/product";
import { ImagePlaceholder } from "./AssetImage";

/**
 * Static before/after comparison of two still images, controlled by a native
 * range input (keyboard and screen-reader accessible).
 */
export function BeforeAfter({ before, after, sizes }: { before: ImageSlot; after: ImageSlot; sizes: string }) {
  const [pos, setPos] = useState(50);
  const id = useId();

  if (!before.src || !after.src) {
    return (
      <div className="grid grid-cols-2 gap-px bg-line" style={{ aspectRatio: `${after.width} / ${after.height}` }}>
        <ImagePlaceholder image={before} label="Before" className="h-full" />
        <ImagePlaceholder image={after} label="After" className="h-full" />
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[inherit]" style={{ aspectRatio: `${after.width} / ${after.height}` }}>
      <Image src={after.src} alt={after.alt} fill sizes={sizes} className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes={sizes} className="object-cover" />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
        After
      </span>

      {/* divider + handle */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-fg shadow-lg">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>

      <label htmlFor={id} className="sr-only">
        Compare before and after color grading
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`${pos}% showing the ungraded image`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-0"
      />
      {/* visible focus ring for the invisible range input */}
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] ring-accent ring-inset [input:focus-visible~&]:ring-2" />

    </div>
  );
}
