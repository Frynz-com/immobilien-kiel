import { useScrollReveal } from '../hooks/useScrollReveal';
import { useEffect, useRef } from 'react';

const steps = [
  {
    num: '01',
    title: 'Unverbindliches Erstgespräch',
    desc: 'Wir lernen Ihre Immobilie kennen, besprechen Ihre Ziele und zeigen Ihnen erste Möglichkeiten auf.',
  },
  {
    num: '02',
    title: 'Professionelle Bewertung',
    desc: 'Auf Basis aktueller Marktdaten und lokaler Kennzahlen ermitteln wir den realistischen Wert Ihrer Immobilie.',
  },
  {
    num: '03',
    title: 'Hochwertige Vermarktung',
    desc: 'Professionelle Fotografie, überzeugendes Exposé und gezielte Platzierung auf den relevanten Portalen.',
  },
  {
    num: '04',
    title: 'Qualifizierte Besichtigungen',
    desc: 'Wir organisieren und begleiten Besichtigungstermine mit ernsthaft interessierten Interessenten.',
  },
  {
    num: '05',
    title: 'Verhandlung & Notar',
    desc: 'Wir führen Preisverhandlungen und begleiten Sie bis zum notariellen Vertragsabschluss.',
  },
  {
    num: '06',
    title: 'Erfolgreiche Übergabe',
    desc: 'Die Schlüsselübergabe markiert den Abschluss — aber nicht das Ende unserer Beziehung.',
  },
];

export default function ProcessSection() {
  const headerRef = useScrollReveal<HTMLDivElement>('fadeUp');
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const line = lineRef.current;
    if (!timeline || !line) return;

    // Animate the timeline line
    const lineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            line.style.height = '100%';
            lineObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    lineObserver.observe(timeline);

    // Animate steps
    const stepEls = timeline.querySelectorAll('.process-step');
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            stepObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    stepEls.forEach((el) => stepObserver.observe(el));

    return () => {
      lineObserver.disconnect();
      stepObserver.disconnect();
    };
  }, []);

  return (
    <section id="prozess" className="bg-sand section-padding">
      <div className="container-nordwert">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 lg:mb-20">
          <span className="font-body font-medium text-xs tracking-[3px] text-gold">
            DER WEG ZUM ERFOLG
          </span>
          <div className="gold-line mt-4 mb-6 mx-auto" />
          <h2 className="font-display text-4xl lg:text-5xl text-text-dark leading-[1.1]">
            So arbeiten wir
          </h2>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative max-w-[900px] mx-auto">
          {/* Vertical Line */}
          <div
            ref={lineRef}
            className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[2px] bg-gold-20 transition-all duration-[1200ms] ease-out"
            style={{ height: '0%' }}
          />

          {/* Steps */}
          <div className="flex flex-col gap-12 lg:gap-16">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  className={`process-step relative flex items-start lg:items-center ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                  style={{
                    opacity: 0,
                    transform: 'translateY(30px)',
                    transition: `opacity 0.6s cubic-bezier(0.65, 0, 0.35, 1) ${i * 0.15}s, transform 0.6s cubic-bezier(0.65, 0, 0.35, 1) ${i * 0.15}s`,
                  }}
                >
                  {/* Node */}
                  <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold z-10 mt-2 lg:mt-0" />

                  {/* Connector */}
                  <div
                    className={`hidden lg:block absolute left-1/2 top-1/2 -translate-y-1/2 h-[1px] w-10 bg-gold-20 ${
                      isLeft ? 'translate-x-0' : '-translate-x-full'
                    }`}
                  />

                  {/* Content */}
                  <div
                    className={`pl-16 lg:pl-0 lg:w-[calc(50%-40px)] ${
                      isLeft ? 'lg:pr-16 lg:text-right' : 'lg:pl-16 lg:ml-auto'
                    }`}
                  >
                    <span className="font-display text-5xl text-gold leading-none">
                      {step.num}
                    </span>
                    <h3 className="font-body font-medium text-xl text-text-dark mt-2 mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body text-base text-text-dark/70 leading-relaxed max-w-[400px] lg:max-w-none">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .process-step.revealed {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}
