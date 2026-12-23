"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HomeMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .fromTo(".hero-name-mask > span", { yPercent: 105 }, { yPercent: 0, duration: 1, stagger: 0.1 }, 0)
          .fromTo(".ex-hero-stage", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)", duration: 1.1, ease: "power3.inOut" }, 0.18)
          .fromTo(".ex-hero-controls", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.65);

        gsap.utils.toArray<HTMLElement>(".documentary-heading, .exhibition-contact h2").forEach(element => {
          gsap.fromTo(element, { y: 36, opacity: 0.65 }, {
            y: 0, opacity: 1, ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 92%", end: "top 55%", scrub: 0.6 }
          });
        });
      }, root);
      return () => context.revert();
    });

    media.add("(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
      const rail = root.querySelector<HTMLElement>(".archive-rail");
      const viewport = root.querySelector<HTMLElement>(".archive-viewport");
      const track = root.querySelector<HTMLElement>(".archive-track");
      const progress = root.querySelector<HTMLElement>(".archive-progress span");
      if (!rail || !viewport || !track || !progress) return;
      rail.classList.add("is-pinned");
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const context = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: rail, start: "top 72px", end: () => "+=" + Math.max(1, distance()),
            pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1
          }
        });
        timeline.to(track, { x: () => -distance(), ease: "none", duration: 1 }, 0)
          .fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0);
        gsap.utils.toArray<HTMLElement>(".archive-slide-image img", track).forEach(image => {
          gsap.fromTo(image, { scale: 1.1 }, {
            scale: 1, ease: "none",
            scrollTrigger: { trigger: image, containerAnimation: timeline, start: "left right", end: "right left", scrub: true }
          });
        });
      }, root);
      return () => {
        context.revert();
        rail.classList.remove("is-pinned");
      };
    });

    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("load", refresh);
      media.revert();
    };
  }, []);

  return <div ref={rootRef} className="ex-motion-root">{children}</div>;
}
