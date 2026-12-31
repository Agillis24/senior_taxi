import { nbsp } from "../typography";
import { Section } from "./Section";

// Vychází ze Zásad a kodexu služby (public/Zasady_senior_taxi.pdf); při změně upravte obojí.
const items = [
  {
    title: "Rozsah podle vašich potřeb",
    description:
      "Společně nastavíme okruh jízd, časovou dostupnost, limity čerpání i pravidla doprovodu.",
  },
  {
    title: "Doložitelná evidence jízd",
    description:
      "Každá jízda se ukládá do elektronické knihy jízd s časem a trasou. Vozidla mají GPS záznam.",
  },
  {
    title: "Pravidelný reporting",
    description:
      "Přehled jízd v dohodnutém rozsahu, například měsíčně nebo čtvrtletně, a vyhodnocení, jak se služba využívá.",
  },
  {
    title: "Udržovaná a pojištěná vozidla",
    description:
      "Pravidelný servis a kontrola, zákonné i havarijní pojištění a připojištění sedadel.",
  },
  {
    title: "Ohleduplní řidiči",
    description:
      "Pomohou s nástupem i výstupem a podle možností doprovodí klienta ke vchodu.",
  },
  {
    title: "Ochrana osobních údajů",
    description:
      "Informace o zdravotním stavu a osobních poměrech klientů jsou důvěrné.",
  },
];

export function ForMunicipalities() {
  return (
    <Section
      id="pro-mesta-a-obce"
      title="Co zajistíme městům a obcím"
      intro="O provoz služby se postaráme my. Vy máte přehled o všech uskutečněných jízdách."
    >
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.title}>
            <dt className="text-lg font-semibold">{nbsp(item.title)}</dt>
            <dd className="mt-1 text-muted">{nbsp(item.description)}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-9">
        <a
          href="/Zasady_senior_taxi.pdf"
          target="_blank"
          rel="noopener"
          className="inline-block rounded-md border-2 border-brand px-5 py-3 font-semibold text-brand hover:bg-brand hover:text-white transition"
        >
          Zásady a kodex služby (PDF)
        </a>
      </p>
    </Section>
  );
}
