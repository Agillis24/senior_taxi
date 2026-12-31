import { nbsp } from "../typography";
import { Section } from "./Section";

const articles = [
  {
    title: "Senior taxi ve Valašském Meziříčí má v roce 2026 několik novinek",
    publication: "Televize TVS",
    date: "Leden 2026",
    url: "https://itvs24.cz/valasske-mezirici/senior-taxi-ve-valasskem-mezirici-ma-v-roce-2026-nekolik-novinek",
  },
  {
    title: "Senior taxi Valmez pokračuje, mění provoz i objednání služby",
    publication: "valasskezpravy.cz",
    date: "Prosinec 2025",
    url: "https://valasskezpravy.cz/aktuality/senior-taxi-valmez-pokracuje-meni-provoz-i-objednani-sluzby/",
  },
  {
    title: "Novinky v Senior taxi Valmez",
    publication: "Valašské Meziříčí – oficiální web",
    date: "Prosinec 2025",
    url: "https://www.valasskemezirici.cz/novinky-v-senior-taxi-valmez/d-59680",
  },
  {
    title: "Expres z Ostravy-Poruby 27. 3. 2025",
    publication: "Polar TV",
    date: "Březen 2025",
    url: "https://polar.cz/index.php/zpravy/ostrava/ostrava-poruba/11000047942/senior-expres-poruba-ma-za-sebou-rekordni-rok-taxiky-najezdily-pres-62-000-km?cmpscreen",
  },
  {
    title:
      "Senior Expres Poruba má za sebou rekordní rok. Taxíky najezdily přes 62 000 km",
    publication: "Polar TV",
    date: "Březen 2025",
    url: "https://polar.cz/zpravy/ostrava/ostrava-mesto/11000047901/senior-expres-poruba-ma-za-sebou-rekordni-rok-taxiky-najezdily-pres-62-000-km",
  },
  {
    title: "O senior taxi je v Porubě zájem mezi klienty i mezi řidiči",
    publication: "Moravskoslezský deník",
    date: "Únor 2025",
    url: "https://moravskoslezsky.denik.cz/zpravy_region/ostrava-poruba-senior-taxi-sluzba-klienti-ridici-doprava-20250226.html",
  },
];

export function Media() {
  return (
    <Section
      id="media"
      title="Média o službě"
      last
      intro="Výběr článků a reportáží regionálních médií o provozu senior taxi v jednotlivých městech."
    >
      <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {articles.map((article) => (
          <li key={article.url}>
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <span className="block font-semibold leading-snug group-hover:text-brand group-hover:underline underline-offset-4">
                {nbsp(article.title)}
              </span>
              <span className="mt-1 block text-muted">
                {article.publication}, {article.date.toLowerCase().replace(" ", "\u00a0")}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
