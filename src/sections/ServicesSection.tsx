import { useScrollReveal } from '../hooks/useScrollReveal';
import { useEffect, useRef } from 'react';

const services = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C5A575" strokeWidth="1.5">
        <path d="M20 12V8a4 4 0 00-4-4h-4a4 4 0 00-4 4v4" />
        <circle cx="20" cy="22" r="8" />
        <path d="M20 18v8M16 22h8" />
      </svg>
    ),
    title: 'Immobilien verkaufen',
    description:
      'Von der professionellen Bewertung über die hochwertige Vermarktung bis zur sicheren Übergabe — wir begleiten Sie durch den gesamten Verkaufsprozess. Inklusive Exposé-Fotografie, Online-Präsenz und persönlichen Besichtigungsterminen.',
    link: '#kontakt',
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C5A575" strokeWidth="1.5">
        <path d="M8 34V18.5L20 8l12 10.5V34a2 2 0 01-2 2H10a2 2 0 01-2-2z" />
        <path d="M16 34V24h8v10" />
      </svg>
    ),
    title: 'Immobilien vermieten',
    description:
      'Wir finden den passenden Mieter für Ihre Immobilie: Bonitätsprüfung, Mietvertragsgestaltung, Übergabeprotokoll und langfristige Betreuung. Für eine sorgenfreie Vermietung in guten Händen.',
    link: '#kontakt',
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#C5A575" strokeWidth="1.5">
        <path d="M8 6h24v28H8z" />
        <path d="M8 14h24" />
        <path d="M14 22h4M14 26h8" />
        <rect x="24" y="20" width="4" height="8" />
        <rect x="18" y="18" width="4" height="10" />
      </svg>
    ),
    title: 'Immobilienbewertung',
    description:
      'Fundierte Wertermittlung auf Basis aktueller Marktdaten, Vergleichswerte und ortsspezifischer Kennzahlen. Erhalten Sie eine realistische und nachvollziehbare Einschätzung Ihres Immobilienwerts.',
    link: '#kontakt',
  },
];

export default function ServicesSection() {
  const headerRef = useScrollReveal<HTMLDivElement>('fadeUp');
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardsRef.current;
    if (!el) return;

    const cards = el.querySelectorAll('.service-card');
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

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="leistungen" className="bg-sand section-padding">
      <div className="container-nordwert">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="font-body font-medium text-xs tracking-[3px] text-gold">
            LEISTUNGEN
          </span>
          <div className="gold-line mt-4 mb-6 mx-auto" />
          <h2 className="font-display text-4xl lg:text-5xl text-text-dark leading-[1.1]">
            Umfassende Begleitung für Ihre Immobilie
          </h2>
        </div>

        {/* Cards Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className={`service-card reveal bg-nord-white p-10 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 stagger-${i + 1}`}
              style={{ borderRadius: '4px' }}
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="font-display text-[28px] text-text-dark mb-4">
                {service.title}
              </h3>
              <p className="font-body text-base text-text-dark/80 leading-relaxed mb-6">
                {service.description}
              </p>
              <a
                href={service.link}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(service.link)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-body font-medium text-sm text-gold hover:underline inline-flex items-center gap-1"
              >
                Mehr erfahren <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
