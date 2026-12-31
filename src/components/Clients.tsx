import jihLogo from "../assets/jih.webp";
import porubaLogo from "../assets/poruba.webp";
import valmezLogo from "../assets/valmez.webp";
import { Section } from "./Section";

const clients = [
  {
    name: "Město Valašské Meziříčí",
    logo: valmezLogo,
    phone: "+420 775 896 947",
    url: "https://www.valasskemezirici.cz/novinky-v-senior-taxi-valmez/d-59680",
  },
  {
    name: "Centrum sociálních služeb\u00a0Jih",
    logo: jihLogo,
  },
  {
    // \u2060 brání zalomení u spojovníku
    name: "Městský obvod Ostrava\u2060-\u2060Poruba",
    logo: porubaLogo,
    phone: "+420 602 872 003",
    url: "https://poruba.ostrava.cz/cs/o-porube/senior-expres-poruba",
  },
];

export function Clients() {
  return (
    <Section
      id="klienti"
      title="Partneři"
      intro="Města a organizace, se kterými na službě pro seniory spolupracujeme."
    >
      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-3">
        {clients.map((client) => (
          <li key={client.name} className="flex items-center gap-5 sm:block">
            <img
              src={client.logo}
              alt=""
              width={282}
              height={282}
              className="h-20 w-20 flex-none object-contain sm:h-28 sm:w-28"
              loading="lazy"
            />
            <div className="sm:mt-4">
              <p className="font-semibold">{client.name}</p>
              {client.phone && (
                <p className="mt-1">
                  <a
                    href={`tel:${client.phone.replace(/\s+/g, "")}`}
                    className="text-muted hover:text-brand hover:underline underline-offset-4"
                  >
                    {client.phone}
                  </a>
                </p>
              )}
              {client.url && (
                <p className="mt-1">
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`O službě na webu: ${client.name}`}
                    className="text-brand underline underline-offset-4 hover:text-brand-dark"
                  >
                    O službě na webu
                  </a>
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
