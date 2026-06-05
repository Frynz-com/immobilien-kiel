import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'Regionen', href: '#regionen' },
  { label: 'Prozess', href: '#prozess' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? 'bg-marine/95 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="container-nordwert">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex flex-col">
              <span
                className={`font-body font-medium text-gold transition-all duration-300 ${
                  scrolled ? 'text-xl' : 'text-2xl'
                }`}
              >
                NORDWERT
              </span>
              <span className="font-body text-[10px] tracking-[4px] text-text-light/70">
                IMMOBILIEN
              </span>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-body text-sm text-text-light/90 tracking-wide hover:text-gold transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#kontakt"
                onClick={(e) => handleLinkClick(e, '#kontakt')}
                className="font-body text-sm text-gold border border-gold px-5 py-2.5 hover:bg-gold hover:text-marine transition-all duration-200"
              >
                Bewertung anfragen
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-label="Menü öffnen"
            >
              <span className="w-6 h-[1.5px] bg-gold" />
              <span className="w-6 h-[1.5px] bg-gold" />
              <span className="w-4 h-[1.5px] bg-gold" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[200] bg-marine transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="container-nordwert h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-body font-medium text-xl text-gold">NORDWERT</span>
            <span className="font-body text-[10px] tracking-[4px] text-text-light/70">
              IMMOBILIEN
            </span>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className="p-2"
            aria-label="Menü schließen"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C5A575"
              strokeWidth="1.5"
            >
              <line x1="4" y1="4" x2="20" y2="20" />
              <line x1="20" y1="4" x2="4" y2="20" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col items-center justify-center gap-8 mt-16">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="font-display text-3xl text-text-light hover:text-gold transition-colors duration-200"
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.4s ease ${0.1 + i * 0.08}s, transform 0.4s ease ${0.1 + i * 0.08}s`,
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            onClick={(e) => handleLinkClick(e, '#kontakt')}
            className="mt-4 font-body text-lg text-gold border border-gold px-8 py-3 hover:bg-gold hover:text-marine transition-all duration-200"
            style={{
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: `opacity 0.4s ease 0.5s, transform 0.4s ease 0.5s`,
            }}
          >
            Bewertung anfragen
          </a>
        </div>
      </div>
    </>
  );
}
