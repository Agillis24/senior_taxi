import { nbsp } from "../typography";

const steps = [
  {
    title: "Objednání jízdy",
    description: "Senior, rodina nebo instituce domluví telefonicky čas a místo.",
  },
  {
    title: "Příjezd řidiče",
    description: "Řidič přijede včas na domluvené místo.",
  },
  {
    title: "Případný doplatek",
    description: "Klient zaplatí hotově nebo kartou.",
  },
  {
    title: "Evidence a vyúčtování",
    description:
      "Jízda se uloží do elektronické knihy jízd, objednatel dostane měsíční vyúčtování.",
  },
];

export function HowItWorks() {
  return (
    <section id="jak-to-funguje">
      <h2 className="text-2xl font-semibold leading-tight lg:text-3xl">Jak služba funguje</h2>
      <ol className="mt-6 space-y-5">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4">
            <span
              className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand font-semibold text-white"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="pt-0.5 text-lg font-semibold leading-snug">{nbsp(step.title)}</h3>
              <p className="text-muted">{nbsp(step.description)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
