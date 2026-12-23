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
        const hero = root.querySelector<HTMLElement>(".cinema-hero");
        const depth = root.querySelector<HTMLElement>(".cinema-hero-depth");
        if (hero && depth) {
          const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
          intro.fromTo(".cinema-hero-photo", { scale: 1.08 }, { scale: 1, duration: 1.6 }, 0)
            .fromTo(".cinema-title-mask > span", { yPercent: 105 }, { yPercent: 0, duration: 1.05, stagger: 0.12 }, 0.12)
            .fromTo(".cinema-hero-intro, .cinema-hero-actions, .cinema-hero-foot", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 }, 0.48);
          gsap.to(depth, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
          });
        }

        root.querySelectorAll<HTMLElement>(".cinema-frame").forEach(frame => {
          const image = frame.querySelector("img");
          if (!image) return;
          gsap.fromTo(image, { scale: 1.12, yPercent: -3 }, {
            scale: 1.02, yPercent: 3, ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.7 }
          });
        });

        const words = root.querySelectorAll(".cinema-word");
        if (words.length) {
          gsap.fromTo(words, { opacity: 0.35 }, {
            opacity: 1, stagger: 0.08, ease: "none",
            scrollTrigger: { trigger: ".cinema-statement", start: "top 85%", end: "bottom 45%", scrub: true }
          });
        }
      }, root);
      return () => context.revert();
    });

    media.add("(min-width: 1000px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
      const archive = root.querySelector<HTMLElement>(".cinema-archive");
      const heading = root.querySelector<HTMLElement>(".cinema-archive-heading");
      if (!archive || !heading) return;
      const pin = ScrollTrigger.create({
        trigger: heading,
        start: "top 110px",
        endTrigger: archive,
        end: () => "bottom " + (110 + heading.offsetHeight) + "px",
        pin: true,
        pinSpacing: false,
        invalidateOnRefresh: true
      });
      return () => pin.kill();
    });

    const refresh = () => ScrollTrigger.refresh();
    const frame = window.requestAnimationFrame(refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("load", refresh);
      media.revert();
    };
  }, []);

  return <div ref={rootRef} className="cinema-experience">{children}</div>;
}
