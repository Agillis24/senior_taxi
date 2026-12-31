import { COMPANY, EMAIL, PHONE, PHONE_LABEL } from "../contact";

const linkClasses =
  "font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white";

export function Contact() {
  const details = [
    {
      label: "Sídlo",
      // PSČ a město drží na jednom řádku
      value: `${COMPANY.street}, ${`${COMPANY.postalCode} ${COMPANY.city}`.replace(/ /g, "\u00a0")}`,
    },
    { label: "IČO", value: COMPANY.ico },
    { label: "DIČ", value: COMPANY.dic },
    { label: "Jednatel", value: COMPANY.director },
  ];

  return (
    <section id="kontakt" className="bg-brand text-white">
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div>
          <h2 className="text-3xl font-semibold leading-tight text-balance lg:text-4xl">
            Chcete senior taxi i&nbsp;u&nbsp;vás?
          </h2>
          <p className="mt-4 max-w-md text-lg">
            Napište nám, kde byste chtěli službu zavést. Odpovíme
            do&nbsp;24&nbsp;hodin.
          </p>
          <p className="mt-6 text-lg sm:text-2xl">
            <a href={`mailto:${EMAIL}`} className={linkClasses}>
              {EMAIL}
            </a>
          </p>
          <p className="mt-3 text-lg sm:text-2xl">
            <a href={`tel:${PHONE}`} className={linkClasses}>
              {PHONE_LABEL}
            </a>
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold">{COMPANY.name}</h3>
          <dl className="mt-4">
            {details.map(({ label, value }) => (
              <div key={label} className="flex gap-4 border-t border-white/25 py-3">
                <dt className="w-24 flex-none">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
