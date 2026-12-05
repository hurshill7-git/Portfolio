"use client";

import { useState } from "react";
import { ExpandableFrame } from "@/components/ui/ExpandableFrame";
import { cn } from "@/lib/cn";

/** Manual image carousel for an <Artifact> backed by more than one screenshot. */
export function Carousel({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  const [index, setIndex] = useState(0);

  if (images.length === 0) return null;

  const go = (delta: number) =>
    setIndex((i) => (i + delta + images.length) % images.length);

  return (
    <div className="relative mt-4 w-full overflow-hidden rounded-lg border border-line">
      <ExpandableFrame src={images[index].src} alt={images[index].alt} aspect="video" revealOn="container" />
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => go(-1)}
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-ink shadow-md transition-colors hover:bg-paper"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => go(1)}
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-ink shadow-md transition-colors hover:bg-paper"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <div className="absolute inset-x-3 bottom-1 flex gap-1.5">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                // 24px-tall hit area; the visible bar stays 3px.
                className="flex h-6 flex-1 items-center"
              >
                <span className="block h-[3px] w-full overflow-hidden rounded-full bg-paper/40">
                  <span
                    className={cn(
                      "block h-full rounded-full bg-paper",
                      i === index ? "w-full" : "w-0",
                    )}
                  />
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
