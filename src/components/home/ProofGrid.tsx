"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ServicesAccordion.module.css";

// Proof line for a service row: outlined boxes with client logos.
// Ported from the Details reference "Pensatori Irrazionali" (https://www.details.so/inspo/pensatori-irrazionali-d1b0e5):
// - Each box stacks two logo layers. When a box has more than one client, the layers swap every 5s
//   with a 0.8s blur/fade/scale crossfade (power2.inOut), first swap after a random 0–2.5s offset + 5s.
// - Boxes rise in (y 50 → 0, opacity 0 → 1, 1.6s, 0.1s stagger). In the reference this plays on scroll;
//   here it plays when the row opens (and on scroll for the row that starts open).
// Clients without a logo file show their name in the label type.

export type ProofClient = { name: string; src?: string };

const MAX_BOXES = 3;

function distribute(clients: ProofClient[]): ProofClient[][] {
  const n = Math.min(MAX_BOXES, Math.max(clients.length, 1));
  const cols: ProofClient[][] = Array.from({ length: n }, () => []);
  clients.forEach((c, i) => cols[i % n].push(c));
  return cols;
}

function ClientMark({ client, labelClass }: { client: ProofClient; labelClass: string }) {
  if (client.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={client.src} alt={client.name} className={styles.logoImg} draggable={false} />;
  }
  return <span className={`${labelClass} ${styles.logoText}`}>{client.name}</span>;
}

function LogoBox({ items, startDelay, labelClass }: { items: ProofClient[]; startDelay: number; labelClass: string }) {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([null, null]);
  // Which item each of the two layers is showing.
  const [slots, setSlots] = useState<[number, number]>([0, items.length > 1 ? 1 : 0]);
  const key = items.map((i) => i.name).join("|");

  useEffect(() => {
    const layers = layerRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!layers.length) return;
    let cancelled = false;
    let cleanup = () => {};
    (async () => {
      const { gsap } = await import("gsap");
      if (cancelled) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let call: gsap.core.Tween | null = null;
      let tl: gsap.core.Timeline | null = null;
      let activeLayer = 0;
      let current = 0;
      const ctx = gsap.context(() => {
        gsap.set(layers, { opacity: 0, filter: "blur(12px)", scale: 0.9 });
        gsap.set(layers[0], { opacity: 1, filter: "blur(0px)", scale: 1 });
        if (items.length < 2 || reduced) return;
        const cycle = () => {
          const s = activeLayer;
          const l = s === 0 ? 1 : 0;
          const next = (current + 1) % items.length;
          tl?.kill();
          tl = gsap.timeline({
            onComplete: () => {
              current = next;
              activeLayer = l;
              const upcoming = (next + 1) % items.length;
              // Load the following client into the layer that just went out.
              setSlots((prev) => {
                const copy: [number, number] = [prev[0], prev[1]];
                copy[s] = upcoming;
                return copy;
              });
            },
          });
          tl.to(layers[s], { opacity: 0, filter: "blur(12px)", duration: 0.8, ease: "power2.inOut", scale: 0.9 }, 0);
          tl.fromTo(layers[l], { opacity: 0, filter: "blur(12px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power2.inOut", scale: 1 }, 0);
          call = gsap.delayedCall(5, cycle);
        };
        call = gsap.delayedCall(startDelay + 5, cycle);
      });
      cleanup = () => {
        call?.kill();
        tl?.kill();
        ctx.revert();
      };
    })();
    return () => {
      cancelled = true;
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, startDelay]);

  return (
    <div className={styles.logoBox} data-logo-box="">
      {[0, 1].map((layer) => {
        const item = items[slots[layer as 0 | 1]] ?? items[0];
        return (
          <div
            key={layer}
            ref={(el) => {
              layerRefs.current[layer] = el;
            }}
            className={`${styles.logoLayer} ${item.src ? styles.logoLayerImg : styles.logoLayerText}`}
            aria-hidden="true"
          >
            <ClientMark client={item} labelClass={labelClass} />
          </div>
        );
      })}
    </div>
  );
}

export default function ProofGrid({ clients, active, labelClass }: { clients: ProofClient[]; active: boolean; labelClass: string }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);
  const cols = distribute(clients);
  // Random 0–2.5s offset per box, fixed after mount so it never jumps on re-render.
  const [delays, setDelays] = useState<number[]>(() => cols.map(() => 0));
  useEffect(() => {
    setDelays(cols.map(() => Math.random() * 2.5));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clients.length]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !active) {
      firstRun.current = false;
      return;
    }
    let cancelled = false;
    let kill = () => {};
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const boxes = grid.querySelectorAll("[data-logo-box]");
      const onScroll = firstRun.current;
      firstRun.current = false;
      const tl = gsap.timeline({
        defaults: reduced ? { duration: 0.01 } : undefined,
        scrollTrigger: onScroll ? { trigger: grid, start: "25% bottom" } : undefined,
      });
      tl.fromTo(boxes, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.6, stagger: 0.1 }, 0);
      kill = () => tl.kill();
    })();
    return () => {
      cancelled = true;
      kill();
    };
  }, [active]);

  return (
    <div className={styles.proof}>
      <span className={`${labelClass} text-[13px] text-[#A3A39E]`}>Proof</span>
      <div ref={gridRef} className={styles.proofGrid} role="list" aria-label={`Clients: ${clients.map((c) => c.name).join(", ")}`}>
        {cols.map((items, i) => (
          <div key={items.map((c) => c.name).join("|")} role="listitem">
            <LogoBox items={items} startDelay={delays[i] ?? 0} labelClass={labelClass} />
          </div>
        ))}
      </div>
    </div>
  );
}
