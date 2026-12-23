import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeMotion } from "@/components/home/HomeMotion";
import { CoverageShowcase } from "@/components/coverage/CoverageShowcase";

const frames = [
  { src: "/media/photography/frames/frame-01.webp", title: "Expo Cebú 2026", type: "Fotografía de eventos" },
  { src: "/media/photography/frames/frame-02.jpg", title: "Expogan Pedro Vicente 2026", type: "Cobertura fotográfica" },
  { src: "/media/photography/frames/frame-03.webp", title: "El Cortijo", type: "Archivo visual" },
  { src: "/media/photography/frames/frame-06.webp", title: "Pregón de fiestas", type: "Crónica local" }
] as const;

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Marcos Ullauri",
    jobTitle: "Fotógrafo y creador de historias visuales",
    sameAs: ["https://www.instagram.com/mxrcusvlog/", "https://www.facebook.com/memoriasytrayectorias"]
  };

  return (
    <main id="main" className="exhibition-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <HomeMotion>
        <HomeHero />
        <section id="archivo" className="exhibition-archive" aria-labelledby="archive-title">
          <div className="archive-rail">
            <div className="archive-rail-head">
              <div><p className="exhibition-label">Colección fotográfica</p><h2 id="archive-title">Archivo visual<span>.</span></h2></div>
              <Link className="exhibition-link" href="/stories/">Todas las historias <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="archive-viewport" tabIndex={0} role="region" aria-label="Galería de fotografías">
              <div className="archive-track">
                {frames.map((frame, index) => (
                  <figure className="archive-slide" key={frame.src}>
                    <div className="archive-slide-image"><Image src={frame.src} alt={frame.title} fill sizes="(max-width: 899px) 85vw, 62vw" /></div>
                    <figcaption><span className="archive-slide-count">0{index + 1}</span><strong>{frame.title}</strong><span>{frame.type}</span></figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className="archive-progress" aria-hidden="true"><span /></div>
          </div>
        </section>

        <section className="exhibition-documentary" aria-labelledby="documentary-title">
          <div className="documentary-heading">
            <p className="exhibition-label">Proyecto documental</p>
            <h2 id="documentary-title">Memorias y<br />Trayectorias<span>.</span></h2>
          </div>
          <div className="documentary-art">
            <Image src="/media/branding/memorias-banner.webp" alt="Memorias y Trayectorias" fill sizes="(max-width: 899px) 94vw, 65vw" />
          </div>
          <div className="documentary-bottom">
            <p>Experiencias, cultura y memoria de la gente del noroccidente de Ecuador.</p>
            <Link className="exhibition-link" href="/memorias/">Descubrir el proyecto <span aria-hidden="true">↗</span></Link>
          </div>
        </section>

        <section className="exhibition-coverage" aria-labelledby="coverage-title">
          <div className="exhibition-section-heading">
            <div><p className="exhibition-label">Producción audiovisual</p><h2 id="coverage-title">Coberturas<span>.</span></h2></div>
            <Link className="exhibition-link" href="/coverage/">Ver coberturas <span aria-hidden="true">↗</span></Link>
          </div>
          <CoverageShowcase />
        </section>

        <section className="exhibition-contact" aria-labelledby="contact-title">
          <p className="exhibition-label">Marcos Ullauri / Ecuador</p>
          <h2 id="contact-title">Hagamos<br />una historia<span>.</span></h2>
          <div className="exhibition-contact-links">
            <Link className="exhibition-link" href="/contact/">Hablemos <span aria-hidden="true">↗</span></Link>
            <Link className="exhibition-link" href="/about/">Sobre Marcos <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </HomeMotion>
    </main>
  );
}
