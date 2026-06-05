import ParticleCanvas from '../components/ParticleCanvas';

export default function HeroSection() {
  const words = ['Ihre', 'Immobilie', 'in', 'den', 'besten', 'Händen'];

  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
      style={{ backgroundColor: '#0A1628' }}
    >
      <ParticleCanvas />

      <div className="relative container-nordwert w-full" style={{ zIndex: 10 }}>
        <div className="max-w-3xl">
          {/* Label */}
          <p
            className="font-body font-medium text-xs tracking-[3px] text-gold mb-8"
            style={{
              opacity: 0,
              animation: 'fadeInUp 0.5s cubic-bezier(0.65, 0, 0.35, 1) 0.3s forwards',
            }}
          >
            IMMOBILIENMAKLER KIEL & SH
          </p>

          {/* Headline with word reveal */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-[72px] leading-[1.1] text-text-light mb-8">
            {words.map((word, i) => (
              <span key={i} className="hero-word mr-[0.25em]">
                <span
                  className="hero-word-inner"
                  style={{ animationDelay: `${0.5 + i * 0.1}s` }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          {/* Subheadline */}
          <p
            className="font-body text-lg md:text-xl text-text-light/80 max-w-[560px] mb-10 leading-relaxed"
            style={{
              opacity: 0,
              animation: 'fadeInUp 0.6s cubic-bezier(0.65, 0, 0.35, 1) 1.2s forwards',
            }}
          >
            Persönliche Beratung, fundierte Marktkenntnis und diskrete Vermarktung
            für anspruchsvolle Eigentümer in Schleswig-Holstein.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap gap-4"
            style={{
              opacity: 0,
              animation: 'fadeInUp 0.5s cubic-bezier(0.65, 0, 0.35, 1) 1.5s forwards',
            }}
          >
            <button
              onClick={() => handleScrollTo('#kontakt')}
              className="font-body font-medium text-base bg-gold text-marine px-8 py-4 hover:bg-gold/90 transition-colors duration-200"
            >
              Kostenlose Bewertung
            </button>
            <button
              onClick={() => handleScrollTo('#kontakt')}
              className="font-body font-medium text-base border border-gold text-gold px-8 py-4 hover:bg-gold hover:text-marine transition-all duration-200"
            >
              Gespräch vereinbaren
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          style={{
            opacity: 0,
            animation: 'fadeIn 0.5s ease 2s forwards',
          }}
        >
          <span className="font-body text-[10px] tracking-[3px] text-gold/60">
            SCROLL
          </span>
          <div className="w-[1px] h-10 bg-gold animate-pulse-scroll" />
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
