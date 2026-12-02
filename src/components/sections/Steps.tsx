const contentByLocale = {
  fr: {
    eyebrow: "Comment ça marche",
    title: "De l'avis client à l'action",
    titleAccent: "en 4 étapes.",
    intro:
      "Un fonctionnement simple, pensé pour les équipes terrain autant que pour la direction. Pas de formation longue, pas d'intégration complexe.",
    steps: [
      { title: "Connectez vos canaux", desc: "Ajoutez vos points de contact : QR code sur place, lien sur votre site ou envoyé par e-mail." },
      { title: "Collectez en continu", desc: "Les avis remontent automatiquement. Pas de saisie manuelle, aucune donnée perdue." },
      { title: "Suivez en temps réel", desc: "Scores, tendances et alertes. Chaque manager voit ce qui le concerne." },
      { title: "Agissez et mesurez", desc: "Assignez des responsables, déclenchez des actions correctives et mesurez leur effet." },
    ],
  },
  en: {
    eyebrow: "How it works",
    title: "From customer feedback to action",
    titleAccent: "in 4 steps.",
    intro:
      "A simple flow, designed for field teams as much as for executives. No long onboarding, no complex integration.",
    steps: [
      { title: "Connect your channels", desc: "Add your touchpoints: on-site QR code, link on your website or sent by email." },
      { title: "Collect continuously", desc: "Feedback flows in automatically. No manual entry, no data lost." },
      { title: "Track in real time", desc: "Scores, trends and alerts. Every manager sees what concerns them." },
      { title: "Act and measure", desc: "Assign owners, trigger corrective actions and measure their effect." },
    ],
  },
};

export function Steps({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const c = contentByLocale[locale];
  return (
    <section id="comment" className="px-4 py-24 sm:px-6 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl rounded-[32px] bg-ink px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl">
            {c.title} <span className="text-orange">{c.titleAccent}</span>
          </h2>
          <p className="text-base leading-relaxed text-white/65 lg:text-lg">{c.intro}</p>
        </div>
        <ol className="reveal-children relative mt-10 grid gap-8 sm:mt-14 sm:grid-cols-2 sm:gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden className="absolute left-6 right-6 top-6 hidden h-px bg-white/15 lg:block" />
          {c.steps.map((s, i) => (
            <li key={s.title} className={`reveal-item reveal-delay-${i + 1} relative flex gap-4 sm:block`}>
              {/* Phones: a line links the steps */}
              {i < c.steps.length - 1 && <span aria-hidden className="absolute bottom-[-2rem] left-5 top-10 w-px bg-white/20 sm:hidden" />}
              <span className="relative flex h-10 w-10 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-orange font-display text-base font-semibold tabular-nums text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display mt-2 text-lg font-semibold text-white sm:mt-6">{s.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-white/65 sm:mt-2">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
