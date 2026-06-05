import { useState, useEffect, useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ContactSection() {
  const leftRef = useScrollReveal<HTMLDivElement>('fadeLeft');
  const formContainerRef = useScrollReveal<HTMLDivElement>('scaleIn');
  const fieldsRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    telefon: '',
    email: '',
    betreff: 'Verkauf',
    nachricht: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const el = fieldsRef.current;
    if (!el) return;

    const fields = el.querySelectorAll('.form-field');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    fields.forEach((field) => observer.observe(field));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClass =
    'w-full bg-sand border border-transparent text-text-dark font-body text-base px-4 py-4 outline-none transition-colors duration-200 focus:border-gold';

  return (
    <section id="kontakt" className="bg-marine section-padding">
      <div className="container-nordwert">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column */}
          <div ref={leftRef}>
            <span className="font-body font-medium text-xs tracking-[3px] text-gold">
              KONTAKT
            </span>
            <div className="gold-line mt-4 mb-6" />
            <h2 className="font-display text-4xl lg:text-5xl text-text-light leading-[1.1] mb-8">
              Lassen Sie uns über Ihre Immobilie sprechen
            </h2>
            <p className="font-body text-lg text-text-light/80 leading-relaxed max-w-[480px] mb-10">
              Ob Verkauf, Vermietung oder Bewertung — ein unverbindliches Gespräch ist der
              erste Schritt. Wir freuen uns darauf, Sie kennenzulernen.
            </p>

            {/* Contact Info */}
            <div className="font-body text-base text-text-light/70 space-y-2">
              <p className="font-medium text-text-light/90">Nordwert Immobilien GmbH</p>
              <p>Holstenstraße 42, 24103 Kiel</p>
              <p>Telefon: 0431 / 12 34 56 78</p>
              <p>E-Mail: info@nordwert-immo.de</p>
              <p className="mt-4">Mo–Fr: 9:00 – 18:00 Uhr</p>
            </div>
          </div>

          {/* Right Column - Form */}
          <div ref={formContainerRef}>
            <form
              ref={fieldsRef}
              onSubmit={handleSubmit}
              className="bg-nord-white p-8 lg:p-12 shadow-form"
              style={{ borderRadius: '4px' }}
            >
              {submitted ? (
                <div className="text-center py-12">
                  <svg
                    className="mx-auto mb-4"
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="#C5A575"
                    strokeWidth="1.5"
                  >
                    <circle cx="24" cy="24" r="20" />
                    <path d="M16 24l6 6 10-12" />
                  </svg>
                  <h3 className="font-display text-2xl text-text-dark mb-2">
                    Vielen Dank!
                  </h3>
                  <p className="font-body text-text-dark/70">
                    Wir melden uns innerhalb von 24 Stunden bei Ihnen.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="form-field reveal stagger-1">
                      <label className="block font-body font-medium text-xs text-text-dark/70 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={inputClass}
                        style={{ borderRadius: '4px' }}
                      />
                    </div>
                    <div className="form-field reveal stagger-2">
                      <label className="block font-body font-medium text-xs text-text-dark/70 mb-2">
                        Telefon *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.telefon}
                        onChange={(e) => setFormData({ ...formData, telefon: e.target.value })}
                        className={inputClass}
                        style={{ borderRadius: '4px' }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="form-field reveal stagger-3">
                      <label className="block font-body font-medium text-xs text-text-dark/70 mb-2">
                        E-Mail *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputClass}
                        style={{ borderRadius: '4px' }}
                      />
                    </div>
                    <div className="form-field reveal stagger-4">
                      <label className="block font-body font-medium text-xs text-text-dark/70 mb-2">
                        Betreff
                      </label>
                      <select
                        value={formData.betreff}
                        onChange={(e) => setFormData({ ...formData, betreff: e.target.value })}
                        className={inputClass}
                        style={{ borderRadius: '4px' }}
                      >
                        <option>Verkauf</option>
                        <option>Vermietung</option>
                        <option>Bewertung</option>
                        <option>Sonstiges</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-field reveal stagger-5 mb-6">
                    <label className="block font-body font-medium text-xs text-text-dark/70 mb-2">
                      Nachricht *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.nachricht}
                      onChange={(e) => setFormData({ ...formData, nachricht: e.target.value })}
                      className={`${inputClass} resize-none`}
                      style={{ borderRadius: '4px', minHeight: '120px' }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="form-field reveal stagger-6 w-full bg-anthrazit text-nord-white font-body font-medium text-base py-4 hover:bg-marine transition-colors duration-300"
                    style={{ borderRadius: '4px' }}
                  >
                    Kostenlose Beratung anfragen
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
