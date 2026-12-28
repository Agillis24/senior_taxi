import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PHONE, PHONE_LABEL } from "../contact";

export function Footer() {
  // HTML vzniká při buildu, aktuální rok proto doplní až prohlížeč
  const [currentYear, setCurrentYear] = useState(__BUILD_YEAR__);
  useEffect(() => setCurrentYear(new Date().getFullYear()), []);

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Firma + identifikace */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <h3 className="font-bold text-xl">Autodoprava Luzar s.r.o.</h3>
              <p className="text-sm text-gray-400">
                Sídlo: Krůčkova 359/7, Svinov, 721 00 Ostrava
              </p>
              <p className="text-sm text-gray-400">IČO: 22241833</p>
              <p className="text-sm text-gray-400">DIČ: CZ22241833</p>
            </div>

            <p className="text-gray-400 mb-4">
              Profesionální dopravní služby pro seniory s důrazem na bezpečnost,
              pohodlí a lidský přístup.
            </p>
          </div>

          {/* Rychlé odkazy */}
          <div>
            <h4 className="font-bold mb-4">Rychlé odkazy</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/media"
                  className="text-gray-400 hover:text-white transition"
                >
                  Média
                </Link>
              </li>
              <li>
                <Link
                  to="/jak-to-funguje"
                  className="text-gray-400 hover:text-white transition"
                >
                  Jak to funguje
                </Link>
              </li>
              <li>
                <Link
                  to="/sluzby"
                  className="text-gray-400 hover:text-white transition"
                >
                  Služby
                </Link>
              </li>
              <li>
                <Link
                  to="/klienti"
                  className="text-gray-400 hover:text-white transition"
                >
                  Klienti
                </Link>
              </li>
              <li>
                <Link
                  to="/kontakt"
                  className="text-gray-400 hover:text-white transition"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="font-bold mb-4">Kontakt</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <Phone size={16} aria-hidden="true" />
                <a
                  href={`tel:${PHONE}`}
                  className="hover:text-white transition"
                >
                  {PHONE_LABEL}
                </a>
              </li>

              <li className="flex items-center gap-2 text-gray-400">
                <Mail size={16} aria-hidden="true" />
                <a
                  href="mailto:info@seniortaxiostrava.cz"
                  className="hover:text-white transition"
                >
                  info@seniortaxiostrava.cz
                </a>
              </li>

              <li className="flex items-start gap-2 text-gray-400">
                <MapPin size={16} className="mt-1 flex-shrink-0" aria-hidden="true" />
                <span>Krůčkova 359/7, Svinov, 721 00 Ostrava</span>
              </li>

              {/* Sociální sítě */}
              <li className="flex items-center gap-3 text-gray-400 pt-2">
                <a
                  href="https://www.facebook.com/profile.php?id=61587700792713&locale=cs_CZ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                  aria-label="Facebook Senior Taxi Ostrava"
                >
                  <Facebook size={24} aria-hidden="true" />
                </a>

                <a
                  href="https://www.instagram.com/taxiostrava/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                  aria-label="Instagram Senior Taxi Ostrava"
                >
                  <Instagram size={24} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Autodoprava Luzar s.r.o. Všechna práva vyhrazena.
            </p>

            {/* PDF odkaz */}
            <a
              href="/Zasady_senior_taxi.pdf"
              download="Zasady_senior_taxi.pdf"
              className="text-gray-400 hover:text-white transition text-sm underline underline-offset-4"
            >
              Zásady a kodex služby Senior taxi
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
