import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { updateHead } from "../seo";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ForMunicipalities } from "./ForMunicipalities";
import { Media } from "./Media";
import { HowItWorks } from "./HowItWorks";
import { Services } from "./Services";
import { Clients } from "./Clients";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

type Props = {
  sectionId: string | null;
};

function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

export function OnePage({ sectionId }: Props) {
  const location = useLocation();
  const path = normalizePath(location.pathname);

  useEffect(() => {
    updateHead(path);
  }, [path]);

  // location.key se mění při každém kliknutí, takže odkaz funguje i opakovaně na stejné stránce.
  useEffect(() => {
    if (!sectionId) return;

    const t = setTimeout(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }, 80);

    return () => clearTimeout(t);
  }, [sectionId, location.key]);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ForMunicipalities />
        <Clients />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 border-b py-10 sm:grid-cols-2 lg:py-14">
            <HowItWorks />
            <Services />
          </div>
        </div>
        <Media />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
