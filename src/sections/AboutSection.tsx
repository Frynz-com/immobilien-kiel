import { useScrollReveal } from '../hooks/useScrollReveal';
import { useEffect, useRef } from 'react';

export default function AboutSection() {
  const labelRef = useScrollReveal<HTMLDivElement>('fadeUp');
  const headlineRef = useScrollReveal<HTMLDivElement>('fadeUp');
  const body1Ref = useScrollReveal<HTMLParagraphElement>('fadeUp');
  const body2Ref = useScrollReveal<HTMLParagraphElement>('fadeUp');
  const statsRef = useScrollReveal<HTMLDivElement>('fadeUp');
  const imageRef = useScrollReveal<HTMLDivElement>('clipReveal');
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: '15+', label: 'Jahre Erfahrung' },
    { value: '380+', label: 'Verkaufte Immobilien' },
    { value: '98%', label: 'Kundenzufriedenheit' },
  ];

  return (
    <section id="ueber-uns" className="bg-nord-white section-padding">
      <div className="container-nordwert">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-20 items-center">
          {/* Left Column - Text */}
          <div>
            <div ref={labelRef}>
              <span className="font-body font-medium text-xs tracking-[3px] text-gold">
                ÜBER UNS
              </span>
            </div>

            <div
              ref={lineRef}
              className="gold-line mt-4 mb-6"
            />

            <div ref={headlineRef}>
              <h2 className="font-display text-4xl lg:text-5xl text-text-dark leading-[1.1] mb-8">
                Persönlich. Verlässlich. Kompetent.
              </h2>
            </div>

            <p
              ref={body1Ref}
              className="font-body text-lg text-text-dark leading-relaxed max-w-[520px] mb-6"
            >
              Seit über 15 Jahren begleiten wir Eigentümer in Schleswig-Holstein auf dem Weg
              zum erfolgreichen Verkauf oder zur sicheren Vermietung. Unser Erfolg basiert auf
              drei Säulen: tiefe Marktkenntnis der Region, diskrete und persönliche Betreuung
              sowie eine Vermarktung auf höchstem Niveau.
            </p>

            <p
              ref={body2Ref}
              className="font-body text-base text-text-dark/80 leading-relaxed max-w-[520px] mb-10"
            >
              Wir kennen jeden Stadtteil, jede Straße, jeden Marktzyklus. Für uns ist
              Immobilienberatung keine Transaktion — sie ist eine langfristige Partnerschaft.
            </p>

            {/* Stats Bar */}
            <div ref={statsRef}>
              <div className="w-full h-[1px] bg-sand mb-8" />
              <div className="flex gap-10 lg:gap-16">
                {stats.map((stat, i) => (
                  <div key={i} className={`stagger-${i + 1}`}>
                    <div className="font-display text-4xl text-gold mb-1">
                      {stat.value}
                    </div>
                    <div className="font-body text-[13px] text-text-dark/60">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div ref={imageRef} className="relative">
            <img
              src="/assets/agent-portrait.jpg"
              alt="Professionelle Immobilienmaklerin"
              className="w-full h-auto object-cover"
              style={{ borderRadius: '4px', maxHeight: '600px' }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
