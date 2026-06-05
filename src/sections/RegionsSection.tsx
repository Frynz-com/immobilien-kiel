import { useEffect, useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const regions = [
  { num: '01', name: 'Kiel', desc: 'Landeshauptstadt mit Hafencharme und wachsendem Immobilienmarkt.', price: 'Ø 3.700 €/m²' },
  { num: '02', name: 'Lübeck', desc: 'Hanseatische Eleganz trifft auf maritimes Flair.', price: 'Ø 3.900 €/m²' },
  { num: '03', name: 'Flensburg', desc: 'Nordisch by Nature — solider Markt mit Bestandspotenzial.', price: 'Ø 3.200 €/m²' },
  { num: '04', name: 'Neumünster', desc: 'Zentral in SH gelegen mit attraktivem Preisniveau.', price: 'Ø 2.800 €/m²' },
  { num: '05', name: 'Rendsburg', desc: 'Kanalstadt mit stabiler Nachfrage und familienfreundlicher Infrastruktur.', price: 'Ø 2.600 €/m²' },
  { num: '06', name: 'Eckernförde', desc: 'Ostseebad mit hoher Lebensqualität und steigenden Preisen.', price: 'Ø 3.500 €/m²' },
  { num: '07', name: 'Schleswig', desc: 'Residenzstadt an der Schlei mit historischem Charme.', price: 'Ø 3.100 €/m²' },
];

export default function RegionsSection() {
  const headerRef = useScrollReveal<HTMLDivElement>('fadeUp');
  const imageRef = useScrollReveal<HTMLDivElement>('clipReveal');
  const quoteRef = useScrollReveal<HTMLDivElement>('fadeUp');
  const cardsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useScrollReveal<HTMLDivElement>('fadeUp');

  useEffect(() => {
    const el = cardsRef.current;
    if (!el) return;

    const cards = el.querySelectorAll('.region-card');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="regionen" className="bg-nord-white section-padding">
      <div className="container-nordwert">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-10 lg:mb-14">
          <span className="font-body font-medium text-xs tracking-[3px] text-gold">
            REGIONEN
          </span>
          <div className="gold-line mt-4 mb-6 mx-auto" />
          <h2 className="font-display text-4xl lg:text-5xl text-text-dark leading-[1.1]">
            In Schleswig-Holstein zu Hause
          </h2>
        </div>

        {/* Panorama Image */}
        <div ref={imageRef} className="mb-12 lg:mb-16" style={{ borderRadius: '4px', overflow: 'hidden' }}>
          <img
            src="/assets/hero-property.jpg"
            alt="Exklusive Immobilie an der Ostseeküste Schleswig-Holsteins"
            className="w-full h-[280px] md:h-[380px] lg:h-[460px] object-cover"
            loading="lazy"
          />
        </div>

        {/* Quote Statement */}
        <div ref={quoteRef} className="text-center mb-12 lg:mb-16 max-w-[800px] mx-auto">
          <p className="font-display text-2xl md:text-3xl lg:text-4xl text-text-dark leading-[1.3]">
            "Von der Förde bis zur Schlei, von der Ostsee bis zum Nord-Ostsee-Kanal — wir kennen jeden Winkel."
          </p>
          <div className="gold-line mt-6 mx-auto" />
        </div>

        {/* Region Cards Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regions.map((region, i) => (
            <div
              key={i}
              className="region-card bg-nord-white border border-sand p-8 hover:border-gold/40 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              style={{
                borderRadius: '4px',
                opacity: 0,
                transform: 'translateY(30px)',
                transition: `opacity 0.5s cubic-bezier(0.65, 0, 0.35, 1) ${(i + 1) * 0.08}s,
                             transform 0.5s cubic-bezier(0.65, 0, 0.35, 1) ${(i + 1) * 0.08}s,
                             box-shadow 0.3s ease, border-color 0.3s ease`,
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="font-body font-medium text-sm text-gold">
                  {region.num}
                </span>
                <span className="font-body font-medium text-sm text-gold">
                  {region.price}
                </span>
              </div>
              <h3 className="font-display text-2xl text-text-dark mb-2">
                {region.name}
              </h3>
              <p className="font-body text-sm text-text-dark/70 leading-relaxed">
                {region.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA below grid */}
        <div ref={ctaRef} className="text-center mt-14 lg:mt-20 pt-10 border-t border-sand">
          <p className="font-body text-base text-text-dark/60 mb-6">
            Ihre Region nicht dabei? Wir sind in ganz Schleswig-Holstein für Sie da.
          </p>
          <a
            href="#kontakt"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block font-body font-medium text-base bg-gold text-marine px-8 py-4 hover:bg-gold/90 transition-colors duration-200"
            style={{ borderRadius: '4px' }}
          >
            Kontakt aufnehmen
          </a>
        </div>
      </div>
    </section>
  );
}
