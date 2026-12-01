import { PhoneCarousel, type CarouselPhone } from "@/components/PhoneCarousel";

const screens = [
  { src: "/app-formulaire-client.jpg", statusBarBg: "#FBFBFB" },
  { src: "/app-client-merci.jpg", statusBarBg: "#FBF3EE" },
  { src: "/app-mobile-avis.jpg" },
  { src: "/app-mobile-detail.jpg", statusBarBg: "#75746F", statusBarText: "#FFFFFF" },
  { src: "/app-equipe-assignation.jpg", statusBarBg: "#757575", statusBarText: "#FFFFFF" },
  { src: "/app-client-validation.jpg", statusBarBg: "#0F0F1A", statusBarText: "#FFFFFF" },
  { src: "/app-client-confirmation.jpg", statusBarBg: "#F4F4F5" },
];

const contentByLocale = {
  fr: {
    title: "Suivez un avis,",
    titleAccent: "de bout en bout.",
    intro: "Le client donne son avis, votre équipe s'en occupe, puis le client confirme que c'est réglé.",
    labels: ["Donner son avis", "Merci et points", "Avis reçus", "Détail de l'avis", "Assignation", "Validation client", "Résolu"],
    controls: {
      region: "Écrans de QualyWatch",
      previous: "Écran précédent",
      next: "Écran suivant",
      pause: "Mettre le défilement en pause",
      play: "Relancer le défilement",
    },
  },
  en: {
    title: "Follow one piece of feedback,",
    titleAccent: "start to finish.",
    intro: "The customer shares feedback, your team takes care of it, then the customer confirms it is sorted.",
    labels: ["Leave feedback", "Thanks and points", "Feedback inbox", "Feedback detail", "Assignment", "Customer validation", "Resolved"],
    controls: {
      region: "QualyWatch screens",
      previous: "Previous screen",
      next: "Next screen",
      pause: "Pause the carousel",
      play: "Resume the carousel",
    },
  },
};

export function AppJourney({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const c = contentByLocale[locale];
  const phones: CarouselPhone[] = screens.map((s, i) => ({ ...s, label: c.labels[i], alt: c.labels[i] }));
  return (
    <section id="parcours" className="bg-[#F5F5F7] py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
          {c.title} <span className="text-orange max-lg:block">{c.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-[#6E6E73]">{c.intro}</p>
      </div>
      <div className="mt-10 lg:mt-14">
        <PhoneCarousel phones={phones} start={2} labels={c.controls} />
      </div>
    </section>
  );
}
