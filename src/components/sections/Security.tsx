import { Lock, Shield, Cloud, KeyRound } from "lucide-react";

const contentByLocale = {
  fr: {
    eyebrow: "Données et sécurité",
    title: (
      <>
        La confiance est au cœur de notre <span className="text-orange">engagement.</span>
      </>
    ),
    intro: "Vos données restent les vôtres : elles sont cloisonnées, protégées et exportables à tout moment.",
    items: [
      { icon: Lock, title: "Données cloisonnées", desc: "Chaque entreprise dispose de son propre espace. Aucun partage de données entre comptes." },
      { icon: Shield, title: "Respect de la vie privée", desc: "Droit à l'oubli, anonymisation et export de vos données sur simple demande." },
      { icon: Cloud, title: "Hébergement sécurisé", desc: "Infrastructure cloud professionnelle, connexions chiffrées et sauvegardes régulières." },
      { icon: KeyRound, title: "Connexion protégée", desc: "Sessions chiffrées avec expiration et code de vérification envoyé par e-mail." },
    ],
  },
  en: {
    eyebrow: "Data and security",
    title: (
      <>
        Trust is at the heart of our <span className="text-orange">commitment.</span>
      </>
    ),
    intro: "Your data stays yours: isolated, protected and exportable at any time.",
    items: [
      { icon: Lock, title: "Isolated data", desc: "Every company has its own workspace. No data is shared between accounts." },
      { icon: Shield, title: "Privacy by design", desc: "Right to be forgotten, anonymization and data export on request." },
      { icon: Cloud, title: "Secure hosting", desc: "Professional cloud infrastructure, encrypted connections and regular backups." },
      { icon: KeyRound, title: "Protected sign-in", desc: "Encrypted sessions with expiry and a verification code sent by email." },
    ],
  },
};

export function Security({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const c = contentByLocale[locale];
  return (
    <section id="securite" className="border-y border-orange/15 bg-orange-soft px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-ink sm:text-4xl">{c.title}</h2>
          <p className="text-base leading-relaxed text-text-dim lg:text-lg">{c.intro}</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:mt-14 sm:gap-x-12 sm:gap-y-10 lg:mt-20 lg:grid-cols-4">
          {c.items.map((it) => (
            <div key={it.title} className="flex flex-col gap-3 border-t border-orange/25 pt-6">
              <it.icon className="h-5 w-5 shrink-0 text-orange-deep" strokeWidth={1.8} aria-hidden />
              <h3 className="font-display mt-1 text-[15px] font-semibold leading-tight text-ink sm:text-base">{it.title}</h3>
              <p className="text-[13px] leading-snug text-text-dim sm:text-[15px] sm:leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
