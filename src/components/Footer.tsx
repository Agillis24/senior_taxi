import { useEffect, useState } from "react";
import { COMPANY } from "../contact";

const linkClasses = "py-1 hover:underline underline-offset-4";

export function Footer() {
  // HTML vzniká při buildu, aktuální rok proto doplní až prohlížeč
  const [currentYear, setCurrentYear] = useState(__BUILD_YEAR__);
  useEffect(() => setCurrentYear(new Date().getFullYear()), []);

  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-6 text-[0.9375rem] sm:px-6">
        <p>
          © {currentYear} {COMPANY.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href="/Zasady_senior_taxi.pdf" target="_blank" rel="noopener" className={linkClasses}>
              Zásady a kodex služby (PDF)
            </a>
          </li>
          <li>
            <a
              href="https://www.facebook.com/profile.php?id=61587700792713&locale=cs_CZ"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClasses}
            >
              Facebook
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/taxiostrava/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClasses}
            >
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
