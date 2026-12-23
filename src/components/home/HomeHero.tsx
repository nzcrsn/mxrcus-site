"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const slides = [
  { src: "/media/photography/hero.jpg", title: "Marcos Ullauri", type: "Retrato" },
  { src: "/media/photography/frames/frame-01.webp", title: "Expo Cebú 2026", type: "Fotografía de eventos" },
  { src: "/media/photography/frames/frame-02.jpg", title: "Expogan Pedro Vicente 2026", type: "Cobertura fotográfica" }
] as const;

export function HomeHero() {
  const [selection, setSelection] = useState({ active: 0, previous: -1, direction: 1 });
  const stageRef = useRef<HTMLDivElement>(null);
  const { active, previous, direction } = selection;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || previous < 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const slide = stage.querySelector<HTMLElement>(".hero-slide.is-active");
    const image = slide?.querySelector("img");
    if (!slide || !image) return;
    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.inOut" } })
        .fromTo(slide, { clipPath: direction > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)", duration: 0.85 }, 0)
        .fromTo(image, { scale: 1.12 }, { scale: 1, duration: 1.1, ease: "power2.out" }, 0);
    }, stage);
    return () => context.revert();
  }, [active, previous, direction]);

  function select(index: number, step?: number) {
    setSelection(current => index === current.active ? current : {
      active: index,
      previous: current.active,
      direction: step ?? (index > current.active ? 1 : -1)
    });
  }

  function move(step: number) {
    setSelection(current => ({
      active: (current.active + step + slides.length) % slides.length,
      previous: current.active,
      direction: step
    }));
  }

  return (
    <section className="ex-hero" aria-labelledby="hero-title">
      <div className="ex-hero-top">
        <p className="ex-label">Fotografía y narrativa visual</p>
        <p className="ex-label">Noroccidente de Ecuador</p>
      </div>
      <h1 id="hero-title" className="ex-hero-title">
        <span className="hero-name-mask"><span>Marcos</span></span>{" "}
        <span className="hero-name-mask"><span>Ullauri<span className="ex-title-dot">.</span></span></span>
      </h1>
      <div className="ex-hero-stage" ref={stageRef}>
        {slides.map((slide, index) => (
          <div key={slide.src} className={"hero-slide" + (index === active ? " is-active" : index === previous ? " is-previous" : "")} aria-hidden={index !== active}>
            <Image src={slide.src} alt={slide.title} fill priority={index === 0} sizes="100vw" />
          </div>
        ))}
        <Link className="ex-hero-cta" href="/stories/">Explorar historias <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="ex-hero-controls">
        <div className="ex-current" aria-live="polite" aria-atomic="true">
          <span className="ex-label">{slides[active].type}</span>
          <strong>{slides[active].title}</strong>
        </div>
        <div className="ex-slider-controls" aria-label="Controles de fotografías">
          <div className="ex-slide-selectors">
            {slides.map((slide, index) => (
              <button key={slide.src} type="button" aria-label={"Mostrar " + slide.title} aria-pressed={index === active} onClick={() => select(index)}>0{index + 1}</button>
            ))}
          </div>
          <button type="button" className="ex-arrow" aria-label="Fotografía anterior" onClick={() => move(-1)}>←</button>
          <button type="button" className="ex-arrow" aria-label="Fotografía siguiente" onClick={() => move(1)}>→</button>
        </div>
      </div>
    </section>
  );
}
