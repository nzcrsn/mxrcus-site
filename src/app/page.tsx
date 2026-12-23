import Image from "next/image";
import Link from "next/link";
import { HomeMotion } from "@/components/home/HomeMotion";
import { CoverageShowcase } from "@/components/coverage/CoverageShowcase";

const frames = [
  { src: "/media/photography/frames/frame-01.webp", title: "Expo Cebú 2026", type: "Retrato de evento", shape: "portrait" },
  { src: "/media/photography/frames/frame-02.jpg", title: "Expogan Pedro Vicente 2026", type: "Cobertura fotográfica", shape: "landscape" },
  { src: "/media/photography/frames/frame-03.webp", title: "El Cortijo", type: "Archivo visual", shape: "portrait" }
] as const;

const statement = "Observar con atención. Acercarse con respeto. Contar lo que merece permanecer.";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Marcos Ullauri",
    jobTitle: "Fotógrafo y creador de historias visuales",
    sameAs: [
      "https://www.instagram.com/mxrcusvlog/",
      "https://www.facebook.com/memoriasytrayectorias"
    ]
  };

  return (
    <main id="main" className="cinema-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <HomeMotion>
        <section className="cinema-hero" aria-labelledby="cinema-title">
          <div className="cinema-hero-depth" aria-hidden="true">
            <div className="cinema-hero-photo">
              <Image src="/media/photography/hero.jpg" alt="" fill priority sizes="100vw" />
            </div>
          </div>
          <div className="cinema-hero-shade" aria-hidden="true" />
          <div className="cinema-hero-content">
            <p className="cinema-overline cinema-hero-intro"><span /> Fotografía y narrativa visual</p>
            <h1 id="cinema-title" className="cinema-title">
              <span className="cinema-title-mask"><span>Marcos</span></span>
              <span className="cinema-title-mask cinema-title-last"><span>Ullauri<span className="cinema-dot">.</span></span></span>
            </h1>
            <div className="cinema-hero-actions">
              <p>Historias visuales del noroccidente de Ecuador.</p>
              <Link className="cinema-button" href="/stories/">Explorar historias <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="cinema-hero-foot">
            <a href="#archivo" className="cinema-scroll-link">Desplázate para explorar <span aria-hidden="true">↓</span></a>
            <span>Marcos Ullauri / Ecuador</span>
          </div>
        </section>

        <section id="archivo" className="cinema-archive" aria-labelledby="cinema-archive-title">
          <div className="cinema-archive-heading">
            <p className="cinema-overline"><span /> Archivo fotográfico</p>
            <h2 id="cinema-archive-title">Una mirada<br /><em>en imágenes.</em></h2>
            <p>Una selección de momentos, encuentros y lugares del archivo visual.</p>
            <Link className="cinema-inline-link" href="/stories/">Ver el archivo <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="cinema-frames">
            {frames.map((frame, index) => (
              <figure className={"cinema-frame cinema-frame-" + frame.shape} key={frame.src}>
                <div className="cinema-frame-window">
                  <Image src={frame.src} alt={frame.title} fill sizes="(max-width: 900px) 92vw, 58vw" />
                </div>
                <figcaption>
                  <span className="cinema-frame-number">0{index + 1}</span>
                  <span className="cinema-frame-caption"><strong>{frame.title}</strong><small>{frame.type}</small></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="cinema-documentary" aria-labelledby="cinema-doc-title">
          <div className="cinema-doc-copy">
            <p className="cinema-overline"><span /> Proyecto documental</p>
            <h2 id="cinema-doc-title">Memorias y <em>Trayectorias</em></h2>
            <p>Un proyecto audiovisual que recoge las experiencias, la cultura y la memoria de la gente del noroccidente.</p>
            <Link className="cinema-inline-link" href="/memorias/">Descubrir el proyecto <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="cinema-doc-media">
            <Image src="/media/branding/memorias-banner.webp" alt="Memorias y Trayectorias" fill sizes="(max-width: 900px) 92vw, 50vw" />
          </div>
        </section>

        <section className="cinema-coverage" aria-labelledby="cinema-coverage-title">
          <div className="cinema-section-top">
            <div>
              <p className="cinema-overline"><span /> Trabajo audiovisual</p>
              <h2 id="cinema-coverage-title">Coberturas <em>& transmisiones.</em></h2>
            </div>
            <Link className="cinema-inline-link" href="/coverage/">Ver coberturas <span aria-hidden="true">↗</span></Link>
          </div>
          <CoverageShowcase />
        </section>

        <section className="cinema-closing" aria-labelledby="cinema-closing-title">
          <p className="cinema-overline"><span /> Detrás de la cámara</p>
          <p className="cinema-statement" aria-label={statement}>
            {statement.split(" ").map((word, index) => <span className="cinema-word" aria-hidden="true" key={index}>{word}{" "}</span>)}
          </p>
          <Link className="cinema-inline-link" href="/about/">Conocer a Marcos <span aria-hidden="true">↗</span></Link>
          <div className="cinema-contact">
            <h2 id="cinema-closing-title">¿Qué merece <em>ser contado?</em></h2>
            <Link className="cinema-button" href="/contact/">Hablemos <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </HomeMotion>
    </main>
  );
}
