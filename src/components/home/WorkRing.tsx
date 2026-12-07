"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// 3D ring of project screenshots that opens the Recent work section.
// Clicking the front card (or "See this project") scrolls to that project's row below (#case-N) and opens it.
// Hidden on phones (the project cards below cover it); reduced motion stops the auto-spin.

export type RingItem = { title: string; category: string; src: string };

const split = (i: number) => `Split ${String(i + 1).padStart(2, "0")}`;

export default function WorkRing({ items }: { items: RingItem[] }) {
  const n = items.length;
  const step = 360 / n;
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const state = useRef({ rot: 0, target: null as number | null, idle: 0, drag: null as null | { x: number; r: number; moved: boolean } });
  const [front, setFront] = useState(0);

  const frontOf = useCallback((rot: number) => ((Math.round(-rot / step) % n) + n) % n, [n, step]);

  const goTo = useCallback(
    (i: number) => {
      const s = state.current;
      const cur = -s.rot / step;
      let d = (((i - cur) % n) + n) % n;
      if (d > n / 2) d -= n;
      s.target = s.rot - d * step;
      s.idle = performance.now();
    },
    [n, step],
  );

  const openProject = useCallback((i: number) => {
    const el = document.getElementById(`case-${i}`);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    el.classList.add("grr-case-hit");
    window.setTimeout(() => el.classList.remove("grr-case-hit"), 1600);
    // Recent work is an accordion: open this project's row.
    window.dispatchEvent(new CustomEvent("grr:open-case", { detail: i }));
  }, []);

  useEffect(() => {
    const ring = ringRef.current;
    const stage = stageRef.current;
    if (!ring || !stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = state.current;
    let radius = 0;
    let last = performance.now();
    let raf = 0;
    let shown = -1;

    const layout = () => {
      radius = Math.round(ring.offsetWidth / 2 / Math.tan(Math.PI / n)) + 24;
      cardRefs.current.forEach((c, i) => {
        if (c) c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
      });
    };
    const paint = () => {
      ring.style.transform = `translateZ(${-radius}px) rotateY(${s.rot}deg)`;
      const f = frontOf(s.rot);
      if (f === shown) return;
      shown = f;
      cardRefs.current.forEach((c, i) => {
        if (!c) return;
        const d = Math.min((i - f + n) % n, (f - i + n) % n);
        c.classList.toggle("is-front", i === f);
        c.classList.toggle("is-back", d >= 3);
        c.tabIndex = i === f ? 0 : -1;
      });
      setFront(f);
    };
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (s.drag) {
        // follow the pointer
      } else if (s.target !== null) {
        const d = s.target - s.rot;
        s.rot += d * Math.min(1, dt / 120);
        if (Math.abs(d) < 0.05) {
          s.rot = s.target;
          s.target = null;
        }
      } else if (!reduce && now - s.idle > 2500 && !stage.matches(":hover") && !document.hidden) {
        s.rot -= dt * 0.006;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };

    const down = (e: PointerEvent) => {
      s.drag = { x: e.clientX, r: s.rot, moved: false };
      stage.classList.add("is-dragging");
      stage.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!s.drag) return;
      const dx = e.clientX - s.drag.x;
      if (Math.abs(dx) > 4) s.drag.moved = true;
      s.rot = s.drag.r + dx * 0.25;
      s.target = null;
    };
    const up = (e: PointerEvent) => {
      if (!s.drag) return;
      const moved = s.drag.moved;
      s.drag = null;
      stage.classList.remove("is-dragging");
      s.idle = performance.now();
      if (moved) {
        goTo(frontOf(s.rot));
        return;
      }
      const card = (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.closest<HTMLElement>("[data-ring-i]");
      if (!card) return;
      const i = Number(card.dataset.ringI);
      if (i === frontOf(s.rot)) openProject(i);
      else goTo(i);
    };
    const cancel = () => {
      s.drag = null;
      stage.classList.remove("is-dragging");
    };

    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", cancel);
    const ro = new ResizeObserver(layout);
    ro.observe(ring);
    layout();
    paint();
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", cancel);
    };
  }, [n, step, frontOf, goTo, openProject]);

  const prev = () => goTo((frontOf(state.current.rot) - 1 + n) % n);
  const next = () => goTo((frontOf(state.current.rot) + 1) % n);

  return (
    <div className="grr-ring-wrap mb-16">
      <div
        ref={stageRef}
        className="grr-ring-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Recent work"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") prev();
          if (e.key === "ArrowRight") next();
          if (e.key === "Enter" || e.key === " ") {
            if ((e.target as HTMLElement).closest("[data-ring-i]")) {
              e.preventDefault();
              openProject(frontOf(state.current.rot));
            }
          }
        }}
      >
        <div className="grr-ring-tilt">
          <div ref={ringRef} className="grr-ring">
            {items.map((it, i) => (
              <button
                key={it.title}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                type="button"
                data-ring-i={i}
                aria-label={`${it.title}: ${it.category}`}
                className="grr-ring-card"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.src} alt="" loading={i < 3 || i > n - 3 ? "eager" : "lazy"} />
              </button>
            ))}
          </div>
        </div>
        <div className="grr-ring-floor" aria-hidden="true" />
        <div className="grr-ring-cap" aria-live="polite">
          <span className="font-[family-name:var(--font-archivo-narrow)] text-sm font-bold uppercase tracking-[0.02em] text-[#FF5B00]">{split(front)}</span>
          <span className="font-[family-name:var(--font-archivo)] text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold leading-[1.1] [font-stretch:125%]">{items[front]?.title}</span>
          <span className="font-[family-name:var(--font-archivo-narrow)] text-sm font-bold uppercase tracking-[0.02em] text-[#A3A39E]">{items[front]?.category}</span>
        </div>
      </div>
      <div className="grr-ring-ctrl">
        <button type="button" onClick={prev} aria-label="Previous project">←</button>
        <button type="button" className="is-go" onClick={() => openProject(frontOf(state.current.rot))}>
          See this project
        </button>
        <button type="button" onClick={next} aria-label="Next project">→</button>
      </div>

    </div>
  );
}
