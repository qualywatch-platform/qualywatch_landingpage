import Link from "next/link";
import { Check, Zap, Building2, Crown, Rocket, Package, Boxes, Factory } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { IconTile } from "@/components/IconTile";
import { getLocalizedPath, type Locale } from "@/lib/i18n";

type Plan = {
  name: string;
  subtitle: string;
  icon: typeof Zap;
  price: string;
  cycle: string;
  highlight?: string;
  limits: string[];
  features: string[];
  cta: string;
  highlighted: boolean;
};

/** QualyWatch Industrie: plans for brands (prices set in the back-office, kept in sync here) */
const brandPlansByLocale: Record<Locale, (Plan & { href: "register" | "contact" })[]> = {
  fr: [
    {
      name: "Marque Essentiel",
      subtitle: "Vos premiers produits suivis",
      icon: Package,
      price: "50 000",
      cycle: "FCFA / mois",
      limits: ["10 produits suivis", "1 000 retours produit / mois", "Managers illimités"],
      features: [
        "QR code par produit ou par gamme",
        "N° de lot, péremption et lieu d'achat",
        "Signalement de contrefaçon",
        "Alerte quand un lot cumule les retours",
        "Consentement santé et réponse validée",
        "Formulaire en français ou en anglais",
        "IA : synthèses et réponses aux avis",
      ],
      cta: "Choisir Marque Essentiel",
      highlighted: false,
      href: "register",
    },
    {
      name: "Marque Pro",
      subtitle: "Plusieurs gammes, IA incluse",
      icon: Boxes,
      price: "150 000",
      cycle: "FCFA / mois",
      highlight: "30 jours d'essai",
      limits: ["20 produits suivis", "5 000 retours produit / mois", "Managers illimités"],
      features: ["Tout Marque Essentiel", "IA : synthèses et réponses aux avis"],
      cta: "Essayer 30 jours",
      highlighted: true,
      href: "register",
    },
    {
      name: "Marque Groupe",
      subtitle: "Groupes et grands volumes",
      icon: Factory,
      price: "Sur devis",
      cycle: "à partir de 300 000 FCFA / mois",
      limits: ["Produits illimités", "Retours produit illimités", "Managers illimités"],
      features: ["Tout Marque Pro", "Toutes les fonctionnalités Enterprise", "Prix selon vos volumes"],
      cta: "Demander un devis",
      highlighted: false,
      href: "contact",
    },
  ],
  en: [
    {
      name: "Marque Essentiel",
      subtitle: "Your first tracked products",
      icon: Package,
      price: "50,000",
      cycle: "FCFA / month",
      limits: ["10 tracked products", "1,000 product feedback / month", "Unlimited managers"],
      features: [
        "QR code per product or per range",
        "Lot number, expiry date and place of purchase",
        "Counterfeit reporting",
        "Alert when a lot piles up complaints",
        "Health consent and approved reply",
        "Form in English or French",
        "AI: summaries and review replies",
      ],
      cta: "Choose Marque Essentiel",
      highlighted: false,
      href: "register",
    },
    {
      name: "Marque Pro",
      subtitle: "Several ranges, AI included",
      icon: Boxes,
      price: "150,000",
      cycle: "FCFA / month",
      highlight: "30-day trial",
      limits: ["20 tracked products", "5,000 product feedback / month", "Unlimited managers"],
      features: ["Everything in Marque Essentiel", "AI: summaries and review replies"],
      cta: "Try for 30 days",
      highlighted: true,
      href: "register",
    },
    {
      name: "Marque Groupe",
      subtitle: "Groups and large volumes",
      icon: Factory,
      price: "On quote",
      cycle: "from 300,000 FCFA / month",
      limits: ["Unlimited products", "Unlimited product feedback", "Unlimited managers"],
      features: ["Everything in Marque Pro", "All Enterprise features", "Priced on your volumes"],
      cta: "Request a quote",
      highlighted: false,
      href: "contact",
    },
  ],
};

const plansByLocale: Record<Locale, Plan[]> = {
  fr: [
    {
      name: "Free",
      subtitle: "Pour démarrer",
      icon: Rocket,
      price: "0",
      cycle: "FCFA / mois",
      limits: ["1 manager · 10 employés", "5 services", "100 feedbacks/mois"],
      features: [
        "Score NPS",
        "Temps réel",
        "Export données",
        "Dashboard KPI",
        "Validation feedback",
        "Gestion employés",
        "Gestion services",
        "Gestion clients",
        "White-label",
      ],
      cta: "Commencer",
      highlighted: false,
    },
    {
      name: "Pro",
      subtitle: "Pour les équipes",
      icon: Zap,
      price: "30 000",
      cycle: "FCFA / mois",
      highlight: "Recommandé",
      limits: [
        "1 manager · 30 employés",
        "500 feedbacks/mois",
      ],
      features: [
        "Inclut tout le plan Free",
        "CTA Avis Google",
        "Analyse IA",
        "Chat BI",
        "Gestion d'équipe",
        "Ranking employés",
        "Badges & Leaderboard",
        "Gestion SLA",
        "Import/Export avancé",
        "QR Code personnalisé",
        "Contestation employé",
        "Rapports planifiés",
      ],
      cta: "Démarrer maintenant",
      highlighted: true,
    },
    {
      name: "Business",
      subtitle: "Pour les entreprises",
      icon: Building2,
      price: "70 000",
      cycle: "FCFA / mois",
      limits: [
        "3 managers · 75 employés",
        "Feedbacks illimités",
        "10 champs personnalisés",
      ],
      features: [
        "Inclut tout le plan Pro",
        "Réponses prédéfinies",
        "Champs personnalisés",
        "Chatbot",
        "Organigramme",
        "Récompenses",
        "Centre d'aide",
        "Accès API",
        "Veille de réputation",
        "Journal d'audit",
      ],
      cta: "Demander une démo",
      highlighted: false,
    },
    {
      name: "Enterprise",
      subtitle: "Solution complète",
      icon: Crown,
      price: "100 000",
      cycle: "FCFA / mois",
      limits: [
        "5 managers · employés illimités",
        "Feedbacks illimités",
        "200 résolutions IA/mois",
      ],
      features: [
        "Inclut tout le plan Business",
        "Portail client",
        "QualyAgent",
        "Analytique prédictive",
      ],
      cta: "Solution sur-mesure",
      highlighted: false,
    },
  ],
  en: [
    {
      name: "Free",
      subtitle: "To get started",
      icon: Rocket,
      price: "$0",
      cycle: "/mo",
      limits: ["1 manager · 10 employees", "5 services", "100 feedbacks/month"],
      features: [
        "NPS score",
        "Real-time",
        "Data export",
        "KPI dashboard",
        "Feedback validation",
        "Employee management",
        "Service management",
        "Customer management",
        "White-label",
      ],
      cta: "Get started",
      highlighted: false,
    },
    {
      name: "Pro",
      subtitle: "For teams",
      icon: Zap,
      price: "$69",
      cycle: "/mo",
      highlight: "Recommended",
      limits: [
        "1 manager · 30 employees",
        "500 feedbacks/month",
      ],
      features: [
        "Everything in Free",
        "Google Reviews CTA",
        "AI analysis",
        "BI Chat",
        "Team management",
        "Employee ranking",
        "Badges & leaderboard",
        "SLA management",
        "Advanced import/export",
        "Custom QR code",
        "Employee dispute",
        "Scheduled reports",
      ],
      cta: "Start now",
      highlighted: true,
    },
    {
      name: "Business",
      subtitle: "For businesses",
      icon: Building2,
      price: "$139",
      cycle: "/mo",
      limits: [
        "3 managers · 75 employees",
        "Unlimited feedback",
        "10 custom fields",
      ],
      features: [
        "Everything in Pro",
        "Canned responses",
        "Custom fields",
        "Chatbot",
        "Org chart",
        "Rewards",
        "Help center",
        "API access",
        "Reputation scraping",
        "Audit log",
      ],
      cta: "Request a demo",
      highlighted: false,
    },
    {
      name: "Enterprise",
      subtitle: "Complete solution",
      icon: Crown,
      price: "$190",
      cycle: "/mo",
      limits: [
        "5 managers · unlimited employees",
        "Unlimited feedback",
        "200 AI resolutions/month",
      ],
      features: [
        "Everything in Business",
        "Customer portal",
        "QualyAgent",
        "Predictive analytics",
      ],
      cta: "Custom solution",
      highlighted: false,
    },
  ],
};

export function Pricing({ locale = "fr" }: { locale?: Locale }) {
  const isEnglish = locale === "en";
  const plans = plansByLocale[locale];
  return (
    <section id="tarifs" className="px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={isEnglish ? "Pricing" : "Tarifs"}
          title={
            isEnglish ? (
              <>Four plans, <span className="text-orange">no hidden fees.</span></>
            ) : (
              <>Quatre formules, <span className="text-orange">sans frais cachés.</span></>
            )
          }
          intro={
            isEnglish
              ? "Pay by mobile money, bank transfer or card, then activate the right plan directly from the app."
              : "Payez par mobile money, virement ou carte, puis activez la formule qui vous convient directement depuis l'application."
          }
        />

        <div className="no-scrollbar -mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 pt-4 sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 sm:pt-0 lg:mt-20 lg:grid-cols-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex w-[82%] shrink-0 snap-center flex-col rounded-lg bg-bg p-7 sm:w-auto ${
                p.highlighted ? "border-2 border-orange-deep" : "border border-card-border"
              }`}
            >
              {p.highlighted && p.highlight && (
                <span className="absolute -top-3 left-7 rounded bg-orange-deep px-2.5 py-1 text-xs font-semibold text-white">
                  {p.highlight}
                </span>
              )}
              <div className="flex items-center gap-3">
                <IconTile icon={p.icon} size="sm" />
                <div>
                  <div className="font-display text-lg font-semibold text-text">{p.name}</div>
                  <div className="text-sm text-text-mute">{p.subtitle}</div>
                </div>
              </div>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-semibold tracking-tight text-text">{p.price}</span>
                <span className="text-sm text-text-mute">{p.cycle}</span>
              </div>

              <ul className="mt-6 space-y-1.5 border-y border-card-border py-4">
                {p.limits.map((l) => (
                  <li key={l} className="text-sm font-medium text-text">
                    {l}
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm leading-snug text-text-dim">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-deep" strokeWidth={2.2} aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={
                  p.name === "Free" || p.name === "Pro"
                    ? "https://app.qualywatch.com/auth/register"
                    : getLocalizedPath(locale, "#contact")
                }
                className={`mt-8 inline-flex h-11 w-full items-center justify-center rounded-md text-sm font-semibold transition-colors ${
                  p.highlighted
                    ? "bg-orange-deep text-white hover:bg-[#A9460C]"
                    : "border border-[#C9CED6] text-text hover:border-text"
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-text-dim">
          {isEnglish
            ? "Free signup. The Free plan is active as soon as your account is created; upgrade at any time from the app."
            : "Inscription gratuite. La formule Free est active dès la création du compte ; changez de formule à tout moment depuis l'application."}
        </p>

        {/* QualyWatch Industrie: plans for brands */}
        <div id="industrie" className="mt-20 scroll-mt-24 border-t border-card-border pt-16 lg:mt-28 lg:pt-20">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-deep">QualyWatch Industrie</div>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl">
              {isEnglish ? (
                <>For brands: <span className="text-orange">a QR code on every product.</span></>
              ) : (
                <>Pour les marques : <span className="text-orange">un QR code sur chaque produit.</span></>
              )}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-text-dim">
              {isEnglish
                ? "Your customers scan the product to give feedback, report a defect or a counterfeit. You follow every lot. No free plan: try Marque Pro for 30 days. Yearly billing gives 2 months free."
                : "Vos clients scannent le produit pour donner leur avis, signaler un défaut ou une contrefaçon. Vous suivez chaque lot. Pas de plan gratuit : Marque Pro s'essaie 30 jours. En annuel, 2 mois sont offerts."}
            </p>
          </div>

          <div className="no-scrollbar -mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 pt-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 sm:pt-0 lg:grid-cols-3">
            {brandPlansByLocale[locale].map((p) => (
              <div
                key={p.name}
                className={`relative flex w-[82%] shrink-0 snap-center flex-col rounded-lg bg-bg p-7 sm:w-auto ${
                  p.highlighted ? "border-2 border-orange-deep" : "border border-card-border"
                }`}
              >
                {p.highlighted && p.highlight && (
                  <span className="absolute -top-3 left-7 rounded bg-orange-deep px-2.5 py-1 text-xs font-semibold text-white">
                    {p.highlight}
                  </span>
                )}
                <div className="flex items-center gap-3">
                  <IconTile icon={p.icon} size="sm" />
                  <div>
                    <div className="font-display text-lg font-semibold text-text">{p.name}</div>
                    <div className="text-sm text-text-mute">{p.subtitle}</div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-baseline gap-x-1.5">
                  <span className="font-display text-4xl font-semibold tracking-tight text-text">{p.price}</span>
                  <span className="text-sm text-text-mute">{p.cycle}</span>
                </div>

                <ul className="mt-6 space-y-1.5 border-y border-card-border py-4">
                  {p.limits.map((l) => (
                    <li key={l} className="text-sm font-medium text-text">
                      {l}
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm leading-snug text-text-dim">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-deep" strokeWidth={2.2} aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href={p.href === "register" ? "https://app.qualywatch.com/auth/register" : getLocalizedPath(locale, "#contact")}
                  className={`mt-8 inline-flex h-11 w-full items-center justify-center rounded-md text-sm font-semibold transition-colors ${
                    p.highlighted
                      ? "bg-orange-deep text-white hover:bg-[#A9460C]"
                      : "border border-[#C9CED6] text-text hover:border-text"
                  }`}
                >
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-text-dim">
            {isEnglish
              ? "Create your account, then pick a Marque plan or start the 30-day trial from Subscription > QualyWatch Industrie."
              : "Créez votre compte, puis choisissez un plan Marque ou lancez l'essai de 30 jours depuis Abonnement › QualyWatch Industrie."}
          </p>
        </div>
      </div>
    </section>
  );
}
