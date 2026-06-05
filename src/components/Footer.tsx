import { useScrollReveal } from '../hooks/useScrollReveal';

const socialIcons = [
  {
    name: 'Instagram',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C5A575" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="#C5A575" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C5A575" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: 'Xing',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C5A575" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 2L20 2L14 10L18 16L14 16L10 10L16 2Z" />
        <path d="M8 8L12 8L6 16L2 16L8 8Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const footerRef = useScrollReveal<HTMLElement>('fadeUp');

  return (
    <footer ref={footerRef} className="bg-marine pt-16 pb-10">
      <div className="container-nordwert">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12">
          <div className="mb-6 md:mb-0">
            <span className="font-body font-medium text-xl text-gold">NORDWERT</span>
            <span className="font-body text-[10px] tracking-[4px] text-text-light/70 block mt-0.5">
              IMMOBILIEN
            </span>
          </div>
          <div className="flex gap-4">
            {socialIcons.map((icon) => (
              <a
                key={icon.name}
                href="#"
                aria-label={icon.name}
                className="w-10 h-10 flex items-center justify-center border border-gold/30 hover:border-gold hover:bg-gold/10 transition-all duration-200"
                style={{ borderRadius: '4px' }}
              >
                {icon.svg}
              </a>
            ))}
          </div>
        </div>

        {/* Middle Row - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div>
            <h4 className="font-body font-medium text-sm text-text-light mb-3">Adresse</h4>
            <div className="font-body text-sm text-text-light/70 space-y-1">
              <p>Nordwert Immobilien GmbH</p>
              <p>Holstenstraße 42</p>
              <p>24103 Kiel</p>
            </div>
          </div>
          <div>
            <h4 className="font-body font-medium text-sm text-text-light mb-3">Kontakt</h4>
            <div className="font-body text-sm text-text-light/70 space-y-1">
              <p>info@nordwert-immo.de</p>
              <p>0431 / 12 34 56 78</p>
              <p>Mo–Fr: 9–18 Uhr</p>
            </div>
          </div>
          <div>
            <h4 className="font-body font-medium text-sm text-text-light mb-3">Links</h4>
            <div className="font-body text-sm text-text-light/70 space-y-2">
              <p>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Impressum
                </a>
              </p>
              <p>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Datenschutz
                </a>
              </p>
              <p>
                <a href="#kontakt" className="hover:text-gold transition-colors duration-200">
                  Kontakt
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-gold-20 mb-6" />

        {/* Bottom Row */}
        <p className="font-body text-[13px] text-text-light/50 text-center">
          © 2026 Nordwert Immobilien GmbH. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
