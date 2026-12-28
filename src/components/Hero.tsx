import { Phone } from "lucide-react";
import { PHONE, PHONE_LABEL } from "../contact";
import hero640 from "../assets/hero-640.webp";
import hero960 from "../assets/hero-960.webp";
import hero1440 from "../assets/hero-1440.webp";

export function Hero() {
  return (
    <section className="relative bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 items-center md:grid-cols-2">
          {/* Obrázek – na mobilu první */}
          <div className="order-1 md:order-2 relative w-full rounded-2xl overflow-hidden bg-white">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-50 via-transparent to-blue-100 opacity-60" />

            <div className="w-full aspect-[16/9] md:aspect-[4/3] lg:aspect-[16/9]">
              <img
                src={hero960}
                srcSet={`${hero640} 640w, ${hero960} 960w, ${hero1440} 1440w`}
                sizes="(min-width: 768px) 50vw, 100vw"
                width={1440}
                height={810}
                alt="Vůz Senior Taxi a dvojice seniorů před mapou Moravskoslezského kraje"
                className="relative w-full h-full object-contain object-right motion-safe:animate-hero-intro"
                // React 18 zná atribut jen v zápisu malými písmeny
                {...{ fetchpriority: "high" }}
              />
            </div>
          </div>

          {/* Text – na mobilu druhý */}
          <div className="order-2 md:order-1">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              SENIOR TAXI OSTRAVA
            </h1>

            <p className="text-lg text-gray-600 mb-4 max-w-xl">
              Bezpečná a spolehlivá doprava seniorů v Ostravě a okolí.
            </p>

            <p className="text-sm md:text-base text-gray-500 mb-8 max-w-xl">
              S důrazem na lidský přístup, transparentní evidenci jízd a
              spolehlivý provoz pro města a organizace.
            </p>

            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center justify-center bg-blue-600 text-white px-12 py-5 rounded-lg hover:bg-blue-700 transition gap-3 text-lg font-semibold shadow-lg"
            >
              <Phone size={24} aria-hidden="true" />
              {PHONE_LABEL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
