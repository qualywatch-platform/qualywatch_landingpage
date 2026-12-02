import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";

const contentByLocale = {
  fr: {
    title: "Les dernières nouvelles.",
    sms: {
      tag: "Décembre 2026 · Nouveauté",
      sender: "QualyWatch",
      bubble: "Hotel Teranga Dakar : Bonjour Mamadou, votre avis a ete entendu. Toutes nos excuses pour ce desagrement. Est-ce regle ?",
      title: "Le client confirme la résolution par SMS",
      text: "Une réclamation traitée, un SMS envoyé : le client qui l'accepte dit en un geste si c'est résolu.",
      link: "Lire l'article",
    },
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
    sms: {
      tag: "December 2026 · New",
      sender: "QualyWatch",
      bubble: "Hotel Teranga Dakar : Bonjour Mamadou, votre avis a ete entendu. Toutes nos excuses pour ce desagrement. Est-ce regle ?",
      title: "Customers confirm the resolution by SMS",
      text: "A complaint is handled, an SMS goes out: customers who agreed tell you in one tap whether it is solved.",
      link: "Read the article (in French)",
    },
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

        <div className="no-scrollbar -mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          <article className="flex w-[85%] shrink-0 snap-center flex-col overflow-hidden rounded-[28px] sm:w-[60%] lg:w-auto border border-card-border bg-card">
            <div className="flex aspect-[16/10] flex-col justify-center bg-ink p-7">
              <p className="text-xs font-medium text-white/75">{c.sms.sender}</p>
              <p className="mt-2 rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[14px] leading-snug text-ink">
                {c.sms.bubble} <span className="text-orange-deep underline">…/v/Ab3dE9xk</span>
              </p>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <p className="text-sm font-medium text-text-dim">{c.sms.tag}</p>
              <h3 className="font-display mt-3 text-2xl font-semibold leading-tight text-text">{c.sms.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-text-dim">{c.sms.text}</p>
              <Link href="/blog/sms-resolution-avis-client" className="mt-auto inline-flex items-center gap-2 self-start pt-6 font-semibold text-text underline decoration-orange decoration-2 underline-offset-4 transition-colors hover:text-orange-deep">
                {c.sms.link}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </article>

          <article className="flex w-[85%] shrink-0 snap-center flex-col overflow-hidden rounded-[28px] sm:w-[60%] lg:w-auto border border-card-border bg-card">
            <div className="flex aspect-[16/10] flex-col justify-between bg-gradient-to-br from-[#FF8A2B] to-[#E3600A] p-7">
              <Award className="h-12 w-12 text-ink sm:h-14 sm:w-14" strokeWidth={1.6} aria-hidden />
              <div>
                <p className="font-display text-4xl font-bold leading-none tracking-tight text-ink xl:text-5xl">{c.award.panel}</p>
                <p className="mt-3 text-base font-semibold text-ink">{c.award.panelSub}</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <p className="text-sm font-medium text-text-dim">{c.award.tag}</p>
              <h3 className="font-display mt-3 text-2xl font-semibold leading-tight text-text">{c.award.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-text-dim">{c.award.text}</p>
            </div>
          </article>

          <article className="product-tile flex w-[85%] shrink-0 snap-center flex-col overflow-hidden rounded-[28px] sm:w-[60%] lg:w-auto border border-card-border bg-card">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#F7A867]">
              <Image src="/produit-jus-bouteilles.jpg" alt={c.industry.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="product-tile-img object-cover object-[50%_85%]" />
            </div>
            <div className="flex flex-1 flex-col p-7">
              <p className="text-sm font-medium text-text-dim">{c.industry.tag}</p>
              <h3 className="font-display mt-3 text-2xl font-semibold leading-tight text-text">{c.industry.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-text-dim">{c.industry.text}</p>
              <a href={`/${locale}#qr-produits`} className="mt-auto inline-flex items-center gap-2 self-start pt-6 font-semibold text-text underline decoration-orange decoration-2 underline-offset-4 transition-colors hover:text-orange-deep">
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
