import {
  QrCode,
  BellRing,
  Gauge,
  Sparkles,
  Star,
  BadgeCheck,
  Reply,
  UserX,
  Trophy,
  Palette,
  FileBarChart2,
  Activity,
  type LucideIcon,
} from "lucide-react";

type Item = { icon: LucideIcon; title: string; text: string };

const contentByLocale: Record<"fr" | "en", { title: string; titleAccent: string; intro: string; items: Item[] }> = {
  fr: {
    title: "Tout ce qu'il faut pour piloter",
    titleAccent: "la satisfaction client.",
    intro: "Les fonctionnalités disponibles selon votre formule, sur le web et sur mobile.",
    items: [
      { icon: QrCode, title: "Collecte multicanale", text: "QR code, lien public et e-mail, dans un seul flux." },
      { icon: BellRing, title: "Alertes en temps réel", text: "Le responsable concerné est prévenu dès qu'un avis critique arrive." },
      { icon: Gauge, title: "NPS et satisfaction", text: "Scores par service, par équipe et par période, en temps réel." },
      { icon: Sparkles, title: "Analyse et assistant IA", text: "Sentiment, sujet et urgence détectés. Posez vos questions en français." },
      { icon: Star, title: "Avis Google", text: "Les clients satisfaits sont invités à publier leur avis sur Google." },
      { icon: BadgeCheck, title: "Validation par le client", text: "Le client confirme lui-même que son problème est réglé." },
      { icon: Reply, title: "Réponses types", text: "Des réponses validées par la direction, personnalisables en un clic." },
      { icon: UserX, title: "Avis internes anonymes", text: "Vos employés s'expriment, leur identité est masquée automatiquement." },
      { icon: Trophy, title: "Badges et KaliPoints", text: "Points pour les clients, badges et classement pour les employés." },
      { icon: Palette, title: "Marque blanche", text: "Affiches QR, formulaires et e-mails aux couleurs de votre enseigne." },
      { icon: FileBarChart2, title: "Rapports planifiés", text: "Une synthèse envoyée par e-mail chaque semaine ou chaque mois." },
      { icon: Activity, title: "Risque de départ", text: "Repérez les clients dont la satisfaction baisse avant de les perdre." },
    ],
  },
  en: {
    title: "Everything you need to manage",
    titleAccent: "customer satisfaction.",
    intro: "Features available depending on your plan, on web and mobile.",
    items: [
      { icon: QrCode, title: "Multi-channel collection", text: "QR code, public link and email, in a single stream." },
      { icon: BellRing, title: "Real-time alerts", text: "The person in charge is notified as soon as critical feedback arrives." },
      { icon: Gauge, title: "NPS and satisfaction", text: "Scores by department, team and period, in real time." },
      { icon: Sparkles, title: "AI analysis and assistant", text: "Sentiment, topic and urgency detected. Ask questions in plain language." },
      { icon: Star, title: "Google reviews", text: "Happy customers are invited to post their review on Google." },
      { icon: BadgeCheck, title: "Customer validation", text: "Customers confirm themselves that their issue is solved." },
      { icon: Reply, title: "Canned responses", text: "Replies approved by management, personalized in one click." },
      { icon: UserX, title: "Anonymous internal feedback", text: "Employees speak up, their identity is hidden automatically." },
      { icon: Trophy, title: "Badges and KaliPoints", text: "Points for customers, badges and leaderboard for employees." },
      { icon: Palette, title: "White label", text: "QR posters, forms and emails in your brand colors." },
      { icon: FileBarChart2, title: "Scheduled reports", text: "A summary emailed every week or every month." },
      { icon: Activity, title: "Churn risk", text: "Spot customers whose satisfaction is dropping before you lose them." },
    ],
  },
};

export function FeatureIndex({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const c = contentByLocale[locale];
  return (
    <section id="armes" className="bg-mist px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-text sm:text-4xl">
            {c.title} <span className="text-orange">{c.titleAccent}</span>
          </h2>
          <p className="text-base leading-relaxed text-text-dim lg:text-lg">{c.intro}</p>
        </div>
        <ul className="reveal-children mt-10 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-5 lg:mt-20 lg:grid-cols-3">
          {c.items.map((it, i) => (
            <li
              key={it.title}
              className={`reveal-item reveal-delay-${(i % 3) + 1} group rounded-2xl border border-[#DDE2E8] bg-white p-4 sm:p-7 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-orange/40 hover:shadow-[0_18px_40px_-24px_rgba(23,18,14,0.35)]`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-soft sm:h-11 sm:w-11 transition-colors duration-300 group-hover:bg-orange">
                <it.icon className="h-5 w-5 text-orange-deep transition-colors duration-300 group-hover:text-white" strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="font-display mt-3 text-[15px] font-semibold leading-tight text-text sm:mt-5 sm:text-lg">{it.title}</h3>
              <p className="mt-1.5 text-[13px] leading-snug text-text-dim sm:mt-2 sm:text-[15px] sm:leading-relaxed">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
