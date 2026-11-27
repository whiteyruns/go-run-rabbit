"use client";

import { useState } from "react";

export type Slide = { src: string; alt: string; position?: string };

export default function CaseSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const n = slides.length;
  const go = (i: number) => setIndex(((i % n) + n) % n);
  const current = slides[index];

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-[#1A1A1A]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={current.src}
        alt={current.alt}
        loading="lazy"
        className="h-full w-full object-cover"
        style={{ objectPosition: current.position ?? "center" }}
      />
      {n > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => go(index - 1)}
            className="absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#0E0E0E] text-[#F4F4F1] hover:text-[#FF5B00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5B00]"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => go(index + 1)}
            className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#0E0E0E] text-[#F4F4F1] hover:text-[#FF5B00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5B00]"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
          <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 bg-[#0E0E0E]">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show image ${i + 1} of ${n}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className="flex h-7 w-8 items-center justify-center"
              >
                <span className={`block h-1 w-[18px] ${i === index ? "bg-[#FF5B00]" : "bg-[#5A5A57]"}`} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
