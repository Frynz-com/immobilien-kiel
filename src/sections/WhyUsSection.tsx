import { useScrollReveal } from '../hooks/useScrollReveal';
import { useEffect, useRef } from 'react';

const trustPoints = [
  {
    num: '01',
    title: 'Persönliche Betreuung',
    desc: 'Ein Ansprechpartner von der ersten Beratung bis zum Notartermin.',
  },
  {
    num: '02',
    title: 'Regionale Marktkenntnis',
    desc: '15 Jahre Erfahrung im Kieler und SH-Immobilienmarkt.',
  },
  {
    num: '03',
    title: 'Transparente Kommunikation',
    desc: 'Keine versteckten Kosten, keine Überraschungen.',
  },
  {
    num: '04',
    title: 'Professionelle Vermarktung',
    desc: 'Hochwertige Exposés, professionelle Fotografie, gezielte Kanäle.',
  },
  {
    num: '05',
    title: 'Diskrete Abwicklung',
    desc: 'Ihre Privatsphäre hat für uns oberste Priorität.',
  },
  {
    num: '06',
    title: 'Langfristige Partnerschaft',
    desc: 'Auch nach dem Verkauf stehen wir Ihnen zur Seite.',
  },
];

export default function WhyUsSection() {
  const leftRef = useScrollReveal<HTMLDivElement>('fadeLeft');
  const rightRef = useScrollReveal<HTMLDivElement>('fadeRight');
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = itemsRef.current;
    if (!el) return;

    const items = el.querySelectorAll('.trust-item');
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

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="warum-wir" className="bg-marine section-padding">
      <div className="container-nordwert">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column */}
          <div ref={leftRef}>
            <span className="font-body font-medium text-xs tracking-[3px] text-gold">
              IHR VORTEIL
            </span>
            <div className="gold-line mt-4 mb-6" />
            <h2 className="font-display text-4xl lg:text-5xl text-text-light leading-[1.1] mb-8">
              Warum Eigentümer uns vertrauen
            </h2>
            <p className="font-body text-lg text-text-light/80 leading-relaxed max-w-[480px]">
              In einer Branche, die oft von Schnelligkeit und Standardlösungen geprägt ist,
              setzen wir auf Qualität, Diskretion und echte Partnerschaft. Jede Immobilie
              ist einzigartig — und wird von uns auch so behandelt.
            </p>
          </div>

          {/* Right Column - Trust Points */}
          <div ref={rightRef}>
            <div ref={itemsRef} className="flex flex-col">
              {trustPoints.map((point, i) => (
                <div
                  key={i}
                  className={`trust-item reveal stagger-${i + 1} py-6 border-b border-gold-20 first:pt-0`}
                >
                  <div className="flex items-start gap-6">
                    <span className="font-body font-medium text-sm text-gold mt-1 shrink-0">
                      {point.num}
                    </span>
                    <div>
                      <h3 className="font-body font-medium text-lg text-text-light mb-1">
                        {point.title}
                      </h3>
                      <p className="font-body text-base text-text-light/60">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
