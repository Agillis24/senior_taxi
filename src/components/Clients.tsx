import jihLogo from "../assets/jih.webp";
import porubaLogo from "../assets/poruba.webp";
import valmezLogo from "../assets/valmez.webp";

export function Clients() {
  const clients = [
    {
      name: "Město Valašské Meziříčí",
      logo: valmezLogo,
      phone: "+420 775 896 947",
      url: "https://www.valasskemezirici.cz/novinky-v-senior-taxi-valmez/d-59680",
    },
    {
      name: "Centrum sociálních služeb Jih",
      logo: jihLogo,
    },
    {
      name: "Městský obvod Ostrava - Poruba",
      logo: porubaLogo,
      phone: "+420 602 872 003",
      url: "https://poruba.ostrava.cz/cs/o-porube/senior-expres-poruba",
    },
  ];

  return (
    <section id="klienti" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Partneři služby Senior Taxi
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Pomáháme samosprávám a sociálním organizacím provozovat dostupnou
            dopravu pro seniory. Spolupráce je nastavitelná podle potřeb
            města/obce/organizace – s důrazem na transparentní evidenci a
            spolehlivý provoz.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {clients.map((client) => (
            <div
              key={client.name}
              className="relative flex flex-col items-center justify-center bg-white rounded-xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition"
            >
              <img
                src={client.logo}
                alt=""
                width={282}
                height={282}
                className="h-20 md:h-24 lg:h-28 w-auto object-contain mb-4"
                loading="lazy"
              />

              <p className="text-sm text-gray-600 text-center font-medium">
                {client.url ? (
                  // after:inset-0 roztáhne odkaz na celou kartu, telefon zůstává samostatný odkaz
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="after:absolute after:inset-0 after:rounded-xl"
                  >
                    {client.name}
                  </a>
                ) : (
                  client.name
                )}
              </p>

              {client.phone && (
                <a
                  href={`tel:${client.phone.replace(/\s+/g, "")}`}
                  className="relative z-10 mt-3 inline-flex items-center justify-center rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700 hover:bg-blue-100 transition"
                >
                  {client.phone}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
