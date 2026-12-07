"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import styles from "./ServicesAccordion.module.css";
import ProofGrid from "./ProofGrid";

// Services list for the homepage. Ported from the Details reference "Revelatio"
// (https://www.details.so/inspo/revelatio-1e8867), layout variation 03 "Side header":
// heading pinned in a left column, numbered rows on the right, one row open at a time.
// First row starts open; clicking a closed row opens it and closes the previous one
// (0.6s grid-track reveal). On fine pointers, closed rows show a scrambled
// "Click for details" cursor label; a small dot follows the pointer inside the section.

export type Service = { n: string; title: string; meta?: string; description?: string; proof?: string; details?: string[] };

const SCRAMBLE_CHARS = "XYZxy#&@0$€£";
const CURSOR_TEXT = "Click for details";

// Also used for Recent work: pass `bodies` (one node per row) to replace the description/proof content,
// `idPrefix` to give rows ids (e.g. "case-" so the WorkRing can scroll to them), and `openEvent`, a window
// event name whose detail is the row index to open.
export default function ServicesAccordion({ head, services, titleClass, labelClass, logos = {}, bodies, idPrefix, openEvent, listTop }: { head: ReactNode; services: Service[]; titleClass: string; labelClass: string; logos?: Record<string, string>; bodies?: ReactNode[]; idPrefix?: string; openEvent?: string; listTop?: ReactNode }) {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLSpanElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  useEffect(() => {
    if (!openEvent) return;
    const onOpen = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      if (typeof i !== "number" || i < 0 || i >= services.length) return;
      setActive(i);
      // Re-align once the previous row has collapsed (0.6s), since that shifts everything below it.
      if (idPrefix) {
        window.setTimeout(() => {
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          document.getElementById(`${idPrefix}${i}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        }, 650);
      }
    };
    window.addEventListener(openEvent, onOpen);
    return () => window.removeEventListener(openEvent, onOpen);
  }, [openEvent, services.length, idPrefix]);

  useEffect(() => {
    const section = sectionRef.current;
    const cursor = cursorRef.current;
    const textTarget = cursorTextRef.current;
    const circle = circleRef.current;
    if (!section || !cursor || !textTarget || !circle) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let cancelled = false;
    let teardown = () => {};

    (async () => {
      const { gsap } = await import("gsap");
      const { ScrambleTextPlugin } = await import("gsap/ScrambleTextPlugin");
      if (cancelled) return;
      gsap.registerPlugin(ScrambleTextPlugin);

      let mouseX = 0, mouseY = 0, hasMouseMoved = false;
      let activeHoverItem: Element | null = null;
      let scrambleActive = false;
      const scaleState = { value: 0.02 };
      let scaleTween: gsap.core.Tween | null = null;

      cursor.style.willChange = "transform";
      circle.style.willChange = "transform";
      circle.style.mixBlendMode = "difference";
      circle.style.backgroundColor = "#fff";
      circle.style.transition = "opacity .18s ease, transform .22s cubic-bezier(.22,1,.36,1)";

      const applyCursorPose = () => {
        cursor.style.transform = `translate3d(${mouseX}px,${mouseY}px,0) translate(-50%,-50%) scale(${scaleState.value})`;
      };
      const applyCirclePose = () => {
        const inSection = section.contains(document.elementFromPoint(mouseX, mouseY));
        const pointed = document.elementFromPoint(mouseX, mouseY);
        const hoverScale = !scrambleActive && pointed?.closest("a, button, [role='button']") ? 1.5 : 1;
        circle.style.transform = `translate3d(${mouseX}px,${mouseY}px,0) translate(-50%,-50%) scale(${hoverScale * (scrambleActive ? 0.02 : 1)})`;
        circle.style.opacity = inSection ? "1" : "0";
      };
      const animateScrambleState = (on: boolean) => {
        scaleTween?.kill();
        scaleTween = gsap.to(scaleState, { value: on ? 1 : 0.02, duration: on ? 0.32 : 0.2, ease: on ? "power3.out" : "power2.out", onUpdate: applyCursorPose });
      };
      const updateCursor = () => {
        const hoverItem = document.elementFromPoint(mouseX, mouseY)?.closest("[data-cursor-hover]") ?? null;
        const isHovering = !!hoverItem && section.contains(hoverItem);
        const rect = cursor.getBoundingClientRect();
        const isEdge = rect.right >= window.innerWidth;
        cursor.setAttribute("data-cursor", isHovering ? (isEdge ? "active-edge" : "active") : "");
        if (isHovering !== scrambleActive) {
          scrambleActive = isHovering;
          animateScrambleState(scrambleActive);
        }
        applyCirclePose();
        const item = isHovering ? hoverItem : null;
        if (item !== activeHoverItem) {
          gsap.to(textTarget, { duration: 0.6, overwrite: "auto", scrambleText: { text: item ? CURSOR_TEXT : "", chars: SCRAMBLE_CHARS, speed: 1.2 } });
          activeHoverItem = item;
        }
      };
      const onMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!hasMouseMoved) { hasMouseMoved = true; cursor.style.opacity = "1"; }
        applyCursorPose();
        requestAnimationFrame(updateCursor);
      };
      const onScrollOrClick = () => { if (hasMouseMoved) requestAnimationFrame(updateCursor); };
      const onLeave = () => { circle.style.opacity = "0"; };

      window.addEventListener("mousemove", onMove);
      window.addEventListener("scroll", onScrollOrClick, { passive: true });
      window.addEventListener("click", onScrollOrClick);
      document.addEventListener("mouseleave", onLeave);
      teardown = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("scroll", onScrollOrClick);
        window.removeEventListener("click", onScrollOrClick);
        document.removeEventListener("mouseleave", onLeave);
        scaleTween?.kill();
        gsap.killTweensOf(textTarget);
      };
    })();

    return () => { cancelled = true; teardown(); };
  }, []);

  return (
    <div ref={sectionRef} className={styles.section}>
      <div className={styles.head}>{head}</div>
      <div className="min-w-0">
      {listTop}
      <div className={styles.list} role="list">
        {services.map((s, i) => {
          const isActive = i === active;
          const panelId = `${uid}-svc-${i}`;
          return (
            <div
              key={s.n}
              id={idPrefix ? `${idPrefix}${i}` : undefined}
              role="listitem"
              className={styles.item}
              data-accordion-status={isActive ? "active" : "not-active"}
              {...(isActive ? { "data-cursor-hover-off": "" } : { "data-cursor-hover": "" })}
              onClick={() => { if (!isActive) setActive(i); }}
            >
              <button type="button" className={styles.trigger} aria-expanded={isActive} aria-controls={panelId} onClick={(e) => { e.stopPropagation(); if (!isActive) setActive(i); }}>
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-[family-name:var(--font-archivo-narrow)] text-[22px] font-bold text-[#FF5B00] tabular-nums">{s.n}</span>
                  {s.meta && <span className={`${labelClass} text-[13px] text-[#A3A39E]`}>{s.meta}</span>}
                </span>
                <h3 className={`${titleClass} m-0 text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.05]`}>{s.title}</h3>
              </button>
              <div id={panelId} className={styles.answer} aria-hidden={!isActive}>
                {bodies ? <div>{bodies[i]}</div> : <div>
                  {s.description && <p className="m-0 max-w-2xl text-lg leading-normal text-[#F4F4F1]">{s.description}</p>}
                  {s.details && (
                    <ul className={`${styles.details} m-0 list-none p-0 text-lg leading-[1.45] text-[#F4F4F1]`}>
                      {s.details.map((d) => <li key={d}>{d}</li>)}
                    </ul>
                  )}
                  {s.proof && (
                    <ProofGrid
                      active={isActive}
                      labelClass={labelClass}
                      clients={s.proof.split(" · ").map((name) => ({ name, src: logos[name] }))}
                    />
                  )}
                </div>}
              </div>
              <div className={styles.arrow} aria-hidden="true">
                <svg width="100%" viewBox="0 0 13 13" fill="none"><path d="M11.28 0l1.536 1.512-9.24 9.24h8.928l-2.064 2.064H0V2.352L2.04.288v8.952L11.28 0z" fill="currentColor" /></svg>
              </div>
            </div>
          );
        })}
      </div>
      </div>
      <div ref={cursorRef} className={styles.cursor} data-cursor="" aria-hidden="true">
        <div className={styles.scramble}>
          <span ref={cursorTextRef} className={`${labelClass} ${styles.scrambleText}`} />
        </div>
      </div>
      <div ref={circleRef} className={styles.circle} aria-hidden="true" />
    </div>
  );
}
