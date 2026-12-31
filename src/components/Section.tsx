import type { ReactNode } from "react";
import { nbsp } from "../typography";

type Props = {
  id: string;
  title: string;
  intro: string;
  /** Poslední sekce před barevným pruhem je bez spodní linky. */
  last?: boolean;
  children: ReactNode;
};

/** Společné rozvržení sekcí: nadpis vlevo, obsah vpravo, pod sekcí linka. */
export function Section({ id, title, intro, last, children }: Props) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 sm:px-6">
      <div
        className={`grid gap-x-12 gap-y-8 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-14 ${last ? "" : "border-b"}`}
      >
        <div>
          <h2 className="text-2xl font-semibold leading-tight text-balance lg:text-3xl">
            {nbsp(title)}
          </h2>
          <p className="mt-3 max-w-prose text-muted">{nbsp(intro)}</p>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
