import { Link } from "react-router-dom";
import { COMPANY, EMAIL, PHONE, PHONE_LABEL } from "../contact";
import car480 from "../assets/vuz-480.webp";
import car800 from "../assets/vuz-800.webp";
import car1200 from "../assets/vuz-1200.webp";

const linkClasses = "hover:text-brand hover:underline underline-offset-4";

/** Úvod v podobě vizitky: nabídka, vůz na taxi šachovnici a identifikace firmy. */
export function Hero() {
  const details = [
    { label: "Provozovatel", value: COMPANY.name },
    { label: "IČO", value: COMPANY.ico },
    {
      label: "Telefon",
      value: (
        <a href={`tel:${PHONE}`} className={linkClasses}>
          {PHONE_LABEL}
        </a>
      ),
    },
    {
      label: "E-mail",
      value: (
        <a href={`mailto:${EMAIL}`} className={linkClasses}>
          {EMAIL}
        </a>
      ),
    },
  ];

  return (
    <section className="bg-brand">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-12 lg:py-16">
        <div className="overflow-hidden rounded-lg bg-white shadow-2xl">
          <div className="grid items-end gap-x-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <div className="px-5 pt-8 pb-4 sm:px-10 sm:pt-12 lg:self-center lg:pr-0 lg:pb-12">
              <h1 className="text-[2rem] font-semibold leading-[1.1] text-balance sm:text-[2.75rem] lg:text-[2.5rem] xl:text-5xl">
                Senior taxi pro města, obce a&nbsp;organizace
              </h1>

              <p className="mt-5 max-w-lg text-lg text-muted">
                Zajišťujeme provoz služby od vozidel a&nbsp;řidičů přes dispečink
                až po evidenci jízd a&nbsp;měsíční vyúčtování.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  to="/kontakt"
                  className="rounded-md bg-brand px-6 py-3.5 text-lg font-semibold text-white hover:bg-brand-dark transition"
                >
                  Poptat spolupráci
                </Link>
                <Link
                  to="/pro-mesta-a-obce"
                  className="py-2 font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
                >
                  Co zajistíme
                </Link>
              </div>
            </div>

            <div className="px-4 sm:px-10 lg:pt-10 lg:pl-0 lg:pr-8">
              <img
                src={car800}
                srcSet={`${car480} 480w, ${car800} 800w, ${car1200} 1200w`}
                sizes="(min-width: 1200px) 560px, (min-width: 1024px) 48vw, 92vw"
                width={1200}
                height={706}
                alt="Vůz s polepem Senior taxi – doprava pro seniory a dvojice seniorů"
                className="mx-auto h-auto w-full max-w-xl"
                // React 18 zná atribut jen v zápisu malými písmeny
                {...{ fetchpriority: "high" }}
              />
            </div>
          </div>

          <div className="checker" />

          <dl className="grid gap-x-8 gap-y-2 px-5 py-6 sm:grid-cols-2 sm:gap-y-4 sm:px-10 lg:grid-cols-[auto_auto_auto_auto] lg:justify-between">
            {details.map(({ label, value }) => (
              <div key={label} className="items-baseline gap-2 min-[375px]:flex sm:block">
                <dt className="w-[5.5rem] flex-none text-[0.9375rem] text-muted sm:w-auto">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
