import { Hotel, Landmark, Smartphone, ShoppingCart } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { IconTile } from "@/components/IconTile";

const contentByLocale = {
  fr: {
    eyebrow: "Pour qui ?",
    title: "Pensé pour les entreprises qui vivent",
    titleAccent: "au contact du client.",
    sectors: [
      {
        icon: Hotel,
        title: "Hôtellerie et restauration",
        desc: "Recueillez l'avis du client avant qu'il ne parte, et avant qu'il ne le publie. Chaque séjour devient une source d'amélioration.",
      },
      {
        icon: Landmark,
        title: "Banque et assurance",
        desc: "Mesurez objectivement la qualité d'accueil en agence et repérez les points de friction du parcours client.",
      },
      {
        icon: Smartphone,
        title: "Télécoms et services",
        desc: "Suivez la satisfaction en temps réel dans vos centres d'appel, boutiques et canaux en ligne.",
      },
      {
        icon: ShoppingCart,
        title: "Commerce et distribution",
        desc: "Évaluez l'expérience en point de vente, comparez vos sites et donnez aux managers terrain les moyens d'agir.",
      },
    ],
  },
  en: {
    eyebrow: "Who is it for?",
    title: "Built for companies that live",
    titleAccent: "in customer contact.",
    sectors: [
      {
        icon: Hotel,
        title: "Hospitality and restaurants",
        desc: "Capture customer feedback before they leave, and before they post it. Every stay becomes a source of improvement.",
      },
      {
        icon: Landmark,
        title: "Banking and insurance",
        desc: "Objectively measure branch service quality and spot friction points in the customer journey.",
      },
      {
        icon: Smartphone,
        title: "Telecom and services",
        desc: "Track satisfaction in real time across call centers, stores and online channels.",
      },
      {
        icon: ShoppingCart,
        title: "Retail and distribution",
        desc: "Measure in-store experience, compare your locations and give field managers the means to act.",
      },
    ],
  },
};

export function Sectors({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const c = contentByLocale[locale];
  return (
    <section id="secteurs" className="border-t border-card-border px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={c.eyebrow}
          title={
            <>
              {c.title} <span className="text-orange">{c.titleAccent}</span>
            </>
          }
          layout="stack"
        />
        <div className="mt-10 grid grid-cols-2 border-t border-card-border sm:mt-14 lg:mt-16 lg:grid-cols-4">
          {c.sectors.map((s, i) => (
            <div
              key={s.title}
              className={`flex flex-col gap-2 border-b border-card-border py-6 sm:gap-3 sm:py-8 lg:border-b-0 lg:py-10 ${
                i % 2 === 0 ? "pr-4 sm:pr-6" : "border-l pl-4 sm:pl-6"
              } ${i === 0 ? "" : "lg:border-l lg:pl-6"}`}
            >
              <IconTile icon={s.icon} />
              <h3 className="font-display mt-1 text-[15px] font-semibold leading-tight text-text sm:mt-2 sm:text-lg">{s.title}</h3>
              <p className="text-[13px] leading-snug text-text-dim sm:text-[15px] sm:leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
