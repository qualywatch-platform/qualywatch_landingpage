import Image from "next/image";
import { Building2, Landmark, Store, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type ClientPhoto = {
  /** File in /public, e.g. "/client-commerce.jpg". Until then an empty frame is shown. */
  src: string | null;
  icon: LucideIcon;
  /** Where the note sits on the photo, away from the face */
  note: string;
  offset: string;
};

// The shop photo stands in for the two others until they arrive.
const photos: ClientPhoto[] = [
  { src: "/client-commerce.jpg", icon: Store, note: "bottom-4 left-4", offset: "" },
  { src: "/client-commerce.jpg", icon: Landmark, note: "top-4 right-4", offset: "sm:mt-16" },
  { src: "/client-commerce.jpg", icon: Building2, note: "bottom-4 left-4", offset: "sm:mt-6" },
];

const contentByLocale = {
  fr: {
    title: "Commerces, agences, entreprises\u00a0:",
    titleAccent: "la même écoute.",
    intro: "Partout où un client est accueilli, QualyWatch recueille son avis et aide l'équipe à y répondre.",
    items: [
      { name: "Commerçants", note: "Nouvel avis", value: "5 étoiles sur 5", alt: "Commerçant dans sa boutique" },
      { name: "Agences", note: "Réclamation", value: "Assignée au conseiller", alt: "Conseiller et client en agence" },
      { name: "Entreprises", note: "Réponse du client", value: "Résolu", alt: "Équipe dans une entreprise" },
    ],
    placeholder: "Photo à venir",
  },
  en: {
    title: "Shops, branches, companies:",
    titleAccent: "the same attention.",
    intro: "Wherever a customer is welcomed, QualyWatch collects their feedback and helps the team respond.",
    items: [
      { name: "Shops", note: "New feedback", value: "5 out of 5 stars", alt: "Shopkeeper in their shop" },
      { name: "Branches", note: "Complaint", value: "Assigned to the advisor", alt: "Advisor and customer in a branch" },
      { name: "Companies", note: "Customer reply", value: "Resolved", alt: "Team in a company" },
    ],
    placeholder: "Photo coming soon",
  },
};

export function Clients({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const c = contentByLocale[locale];
  return (
    <section id="clients" className="bg-[#F5F5F7] px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl">
            {c.title} <span className="text-orange">{c.titleAccent}</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#6E6E73]">{c.intro}</p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-3">
          {photos.map((photo, i) => {
            const item = c.items[i];
            return (
              <li key={item.name} className={photo.offset}>
                <div className="product-tile relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#FBD9BF] sm:aspect-[3/5]">
                  {photo.src ? (
                    <Image src={photo.src} alt={item.alt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw" className="product-tile-img object-cover object-[30%_50%]" />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 text-ink/70">
                      <photo.icon className="h-10 w-10" strokeWidth={1.5} aria-hidden />
                      <span className="text-sm font-medium">{c.placeholder}</span>
                    </div>
                  )}
                  <div className={cn("absolute rounded-2xl bg-white/90 px-4 py-3 shadow-[0_8px_24px_-8px_rgba(23,18,14,0.35)] backdrop-blur-md", photo.note)}>
                    <p className="text-xs text-[#6E6E73]">{item.note}</p>
                    <p className="mt-0.5 text-[15px] font-semibold leading-tight text-ink">{item.value}</p>
                  </div>
                </div>
                <p className="mt-4 text-base font-semibold text-ink">{item.name}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
