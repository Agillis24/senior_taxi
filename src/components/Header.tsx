import { Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.webp";
import { PHONE, PHONE_LABEL } from "../contact";

const navLinkClasses = "text-gray-700 hover:text-blue-600 transition";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const location = useLocation();

  // Zavři mobilní menu po každé navigaci, i na právě otevřenou stránku
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.key]);

  // Výpočet výšky headeru pro scroll offset
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const setVar = () => {
      const h = el.getBoundingClientRect().height;
      document.documentElement.style.setProperty("--header-h", `${h}px`);
    };

    const ro = new ResizeObserver(setVar);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 bg-white shadow-sm z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-3 py-4">
          {/* LOGO – vždy hard reload */}
          <a
            href="/"
            className="flex items-center gap-3 text-left"
            aria-label="Přejít na úvodní stránku"
          >
            <img
              src={logo}
              alt=""
              width={40}
              height={40}
              className="w-10 h-10 rounded-lg object-contain"
            />
            <div>
              {/* Na mobilu dva řádky bez podtitulku, aby se vešlo tlačítko Zavolat */}
              <p className="font-bold text-lg leading-tight whitespace-nowrap sm:text-xl">
                Senior Taxi <br className="sm:hidden" />
                Ostrava
              </p>
              <p className="hidden sm:block text-xs text-gray-600">
                Pohodlná přeprava seniorů
              </p>
            </div>
          </a>

          {/* Desktop menu */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Hlavní menu">
            <Link to="/media" className={navLinkClasses}>
              Média
            </Link>
            <Link to="/sluzby" className={navLinkClasses}>
              Služby
            </Link>
            <Link to="/klienti" className={navLinkClasses}>
              Klienti
            </Link>
            <Link to="/kontakt" className={navLinkClasses}>
              Kontakt
            </Link>
          </nav>

          {/* Kontakt vpravo */}
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="mailto:info@seniortaxiostrava.cz"
              className="hidden lg:flex items-center gap-2 text-blue-600 hover:text-blue-700"
              aria-label="Napsat e-mail na info@seniortaxiostrava.cz"
            >
              <Mail size={18} aria-hidden="true" />
              {/* Na užších obrazovkách by se celá adresa vedle menu nevešla */}
              <span className="hidden xl:inline">info@seniortaxiostrava.cz</span>
            </a>

            {/* Hlavička je přilepená nahoře, takže zavolat jde z kteréhokoli místa stránky */}
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-3 py-2.5 font-semibold text-white hover:bg-blue-700 transition"
              aria-label={`Zavolat ${PHONE_LABEL}`}
            >
              <Phone size={18} className="hidden min-[360px]:block" aria-hidden="true" />
              <span className="md:hidden">Zavolat</span>
              <span className="hidden md:inline">{PHONE_LABEL}</span>
            </a>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-700 p-2 -mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Zavřít menu" : "Otevřít menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              type="button"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav id="mobile-menu" className="md:hidden py-4 border-t" aria-label="Hlavní menu">
            <div className="flex flex-col gap-4">
              <Link to="/media" className={`${navLinkClasses} text-left`}>
                Média
              </Link>
              <Link to="/sluzby" className={`${navLinkClasses} text-left`}>
                Služby
              </Link>
              <Link to="/klienti" className={`${navLinkClasses} text-left`}>
                Klienti
              </Link>
              <Link to="/kontakt" className={`${navLinkClasses} text-left`}>
                Kontakt
              </Link>

              <a href={`tel:${PHONE}`} className="flex items-center gap-2 text-blue-600">
                <Phone size={18} aria-hidden="true" />
                <span>{PHONE_LABEL}</span>
              </a>

              <a
                href="mailto:info@seniortaxiostrava.cz"
                className="flex items-center gap-2 text-blue-600"
              >
                <Mail size={18} aria-hidden="true" />
                <span>info@seniortaxiostrava.cz</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
