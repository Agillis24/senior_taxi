import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.webp";
import { PHONE, PHONE_LABEL } from "../contact";

const navLinks = [
  { to: "/pro-mesta-a-obce", label: "Pro města a obce" },
  { to: "/klienti", label: "Partneři" },
  { to: "/media", label: "Média" },
  { to: "/kontakt", label: "Kontakt" },
];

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
    <header ref={headerRef} className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 py-3">
          {/* LOGO – vždy hard reload */}
          <a
            href="/"
            className="flex items-center gap-3"
            aria-label="Přejít na úvodní stránku"
          >
            <img src={logo} alt="" width={48} height={48} className="h-12 w-12" />
            {/* Na mobilu dva řádky, aby se vešlo tlačítko Zavolat */}
            <span className="text-lg font-semibold leading-tight whitespace-nowrap sm:text-xl">
              Senior Taxi <br className="sm:hidden" />
              Ostrava
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Hlavní menu">
            {navLinks.map(({ to, label }) => (
              <Link key={to} to={to} className="py-2 hover:text-brand transition">
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Hlavička je přilepená nahoře, takže zavolat jde z kteréhokoli místa stránky */}
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border-2 border-brand px-3 py-2 font-semibold text-brand hover:bg-brand hover:text-white transition"
              aria-label={`Zavolat ${PHONE_LABEL}`}
            >
              <Phone size={18} className="hidden min-[360px]:block" aria-hidden="true" />
              <span className="md:hidden">Zavolat</span>
              <span className="hidden md:inline">{PHONE_LABEL}</span>
            </a>

            <button
              className="lg:hidden p-2 -mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Zavřít menu" : "Otevřít menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              type="button"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav id="mobile-menu" className="lg:hidden border-t py-2" aria-label="Hlavní menu">
            {navLinks.map(({ to, label }) => (
              <Link key={to} to={to} className="block py-3 text-lg hover:text-brand">
                {label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
