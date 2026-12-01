import Image from "next/image";
import { ArrowRight, Award } from "lucide-react";

const contentByLocale = {
  fr: {
    title: "Les dernières nouvelles.",
    award: {
      tag: "Octobre 2026 · Distinction",
      panel: "Lingeer Tech",
      panelSub: "Concours de l'ADEPME",
      title: "QualyWatch, lauréate du concours Lingeer Tech",
      text: "Notre plateforme fait partie des lauréats du concours Lingeer Tech, porté par l'ADEPME au Sénégal.",
    },
    industry: {
      tag: "Août 2026 · Produit",
      title: "QualyWatch Industrie : un QR code sur chaque produit",
      text: "Vos clients scannent l'emballage pour donner un avis, signaler un problème ou poser une question. Vous suivez chaque lot et êtes alerté dès que les retours négatifs s'accumulent.",
      link: "Découvrir le QR code produit",
      alt: "Bouteilles de jus avec un QR code QualyWatch sur l'étiquette",
    },
  },
  en: {
    title: "Latest news.",
    award: {
      tag: "October 2026 · Award",
      panel: "Lingeer Tech",
      panelSub: "ADEPME competition",
      title: "QualyWatch wins at the Lingeer Tech competition",
      text: "Our platform is among the winners of the Lingeer Tech competition, run by ADEPME in Senegal.",
    },
    industry: {
      tag: "August 2026 · Product",
      title: "QualyWatch Industry: a QR code on every product",
      text: "Customers scan the packaging to leave a review, report a problem or ask a question. You follow each batch and are alerted as soon as negative reports build up.",
      link: "Discover the product QR code",
      alt: "Juice bottles with a QualyWatch QR code on the label",
    },
  },
};

export function News({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const c = contentByLocale[locale];
  return (
    <section id="actualites" className="px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-text sm:text-5xl">{c.title}</h2>

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-[28px] border border-card-border bg-card">
            <div className="flex aspect-[16/9] flex-col justify-between bg-gradient-to-br from-[#FF8A2B] to-[#E3600A] p-7 sm:p-9">
              <Award className="h-12 w-12 text-ink sm:h-14 sm:w-14" strokeWidth={1.6} aria-hidden />
              <div>
                <p className="font-display text-4xl font-bold leading-none tracking-tight text-ink sm:text-6xl">{c.award.panel}</p>
                <p className="mt-3 text-base font-semibold text-ink">{c.award.panelSub}</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <p className="text-sm font-medium text-text-dim">{c.award.tag}</p>
              <h3 className="font-display mt-3 text-2xl font-semibold leading-tight text-text sm:text-3xl">{c.award.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-text-dim">{c.award.text}</p>
            </div>
          </article>

          <article className="product-tile flex flex-col overflow-hidden rounded-[28px] border border-card-border bg-card">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#F7A867]">
              <Image src="/produit-jus-bouteilles.jpg" alt={c.industry.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="product-tile-img object-cover object-[50%_85%]" />
            </div>
            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <p className="text-sm font-medium text-text-dim">{c.industry.tag}</p>
              <h3 className="font-display mt-3 text-2xl font-semibold leading-tight text-text sm:text-3xl">{c.industry.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-text-dim">{c.industry.text}</p>
              <a href={`/${locale}#qr-produits`} className="mt-6 inline-flex items-center gap-2 self-start font-semibold text-text underline decoration-orange decoration-2 underline-offset-4 transition-colors hover:text-orange-deep">
                {c.industry.link}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
