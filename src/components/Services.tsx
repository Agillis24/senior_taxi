import { nbsp } from "../typography";

const services = [
  {
    title: "Zdravotní péče",
    description: "K lékaři, do nemocnice, na vyšetření i rehabilitaci.",
  },
  {
    title: "Úřady a instituce",
    description: "Na úřad, do banky, k notáři nebo na poštu.",
  },
  {
    title: "Každodenní potřeby",
    description: "Na nákup včetně pomoci s odnosem zavazadel.",
  },
  {
    title: "Sociální aktivity",
    description: "Do centra sociálních služeb, na setkání nebo na hřbitov.",
  },
];

export function Services() {
  return (
    <section id="sluzby">
      <h2 className="text-2xl font-semibold leading-tight lg:text-3xl">Kam seniory vozíme</h2>
      <dl className="mt-6 space-y-5">
        {services.map((service) => (
          <div key={service.title}>
            <dt className="pt-0.5 text-lg font-semibold leading-snug">{nbsp(service.title)}</dt>
            <dd className="text-muted">{nbsp(service.description)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
