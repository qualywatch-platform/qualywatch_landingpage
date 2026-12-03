import Image from "next/image";
import { IPhoneFrame } from "@/components/IPhoneFrame";
import { FanOnScroll } from "@/components/FanOnScroll";

const contentByLocale = {
  fr: {
    title: "Du QR code à la résolution.",
    titleSecond: "Sans rien perdre en route.",
    intro:
      "Chaque avis suit le même chemin : il est recueilli en moins d'une minute, confié à la bonne personne, puis traité dans les délais que vous avez fixés.",
    collect: {
      title: "Un avis en moins d'une minute",
      text: "Votre client scanne le QR code posé à l'accueil, en chambre ou sur la table. Le formulaire s'ouvre dans son navigateur, sans application à installer.",
      alt: "Formulaire d'avis client ouvert sur un téléphone",
    },
    assign: {
      title: "Le bon avis à la bonne personne",
      text: "Le chef de service confie l'avis à un membre de son équipe depuis son téléphone. L'employé est notifié immédiatement.",
      alt: "Assignation d'un avis à un employé dans l'application mobile",
    },
    sla: {
      title: "Des délais tenus, des relances automatiques",
      text: "Fixez un délai de réponse par niveau de priorité. Si un avis n'est pas traité à temps, QualyWatch relance le responsable puis fait remonter l'avis.",
      alt: "Règles de délais et d'escalade dans l'espace manager",
    },
    listAlt: "Liste des avis clients dans l'application mobile",
    detailAlt: "Détail d'un avis client dans l'application mobile",
  },
  en: {
    title: "From QR code to resolution.",
    titleSecond: "With nothing lost along the way.",
    intro:
      "Every piece of feedback follows the same path: collected in under a minute, handed to the right person, then resolved within the deadlines you set.",
    collect: {
      title: "Feedback in under a minute",
      text: "Your customer scans the QR code at the front desk, in the room or on the table. The form opens in their browser, with no app to install.",
      alt: "Customer feedback form open on a phone",
    },
    assign: {
      title: "The right feedback to the right person",
      text: "The department head assigns feedback to a team member from their phone. The employee is notified right away.",
      alt: "Assigning feedback to an employee in the mobile app",
    },
    sla: {
      title: "Deadlines met, automatic reminders",
      text: "Set a response deadline per priority level. If feedback isn't handled in time, QualyWatch reminds the owner, then escalates it.",
      alt: "Deadline and escalation rules in the manager workspace",
    },
    listAlt: "Customer feedback list in the mobile app",
    detailAlt: "Customer feedback detail in the mobile app",
  },
};

export function ProductTourBento({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const c = contentByLocale[locale];
  return (
    <section id="fonctionnalites" className="relative isolate overflow-x-clip bg-[#F5F5F7] px-4 py-24 sm:px-6 lg:px-16 lg:py-32">
      {/* The whole motif, stretched over the section and kept faint */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[url(/motif-tour.jpg)] bg-cover bg-center bg-no-repeat opacity-[0.08]" />
      <div className="mx-auto max-w-6xl">
        {/* Intro: two-tone headline and a fan of three phones */}
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-ink">{c.title}</span>
            <br />
            <span className="text-orange">{c.titleSecond}</span>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-[#6E6E73] lg:text-xl">{c.intro}</p>
        </div>

        {/* The phones open like a fan on scroll and run on behind the cards below */}
        <FanOnScroll className="relative mx-auto mt-12 flex h-[640px] max-w-3xl origin-top scale-[0.6] items-start justify-center max-sm:-mb-[256px] sm:mt-16 sm:h-[520px] sm:scale-100 lg:mt-20">
          <div className="absolute left-1/2 top-10 -translate-x-[115%]">
            <div className="tour-fan-left">
              <div className="tour-float tour-float-2">
                <IPhoneFrame src="/app-mobile-detail.jpg" alt={c.detailAlt} statusBarBg="#75746F" statusBarText="#FFFFFF" />
              </div>
            </div>
          </div>
          <div className="absolute left-1/2 top-10 translate-x-[15%]">
            <div className="tour-fan-right">
              <div className="tour-float tour-float-3">
                <IPhoneFrame src="/app-equipe-assignation.jpg" alt={c.assign.alt} statusBarBg="#757575" statusBarText="#FFFFFF" />
              </div>
            </div>
          </div>
          <div className="tour-fan-middle relative z-10">
            <div className="tour-float">
              <IPhoneFrame src="/app-mobile-avis.jpg" alt={c.listAlt} />
            </div>
          </div>
        </FanOnScroll>

        {/* Bento pair */}
        <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-5">
          {/* Hides the middle phone in the gap between the two cards */}
          <div aria-hidden className="absolute inset-y-0 left-1/2 -z-10 hidden w-6 -translate-x-1/2 bg-[#F5F5F7] sm:block" />
          <article className="tour-card flex flex-col overflow-hidden rounded-3xl bg-gradient-to-b from-[#FF8A2B] to-[#E3600A] text-center">
            <div className="px-3 pt-6 sm:px-12 sm:pt-12">
              <h3 className="font-display text-lg font-bold leading-tight text-white sm:text-4xl">{c.collect.title}</h3>
              <p className="mx-auto mt-2 max-w-md text-[13px] leading-snug text-white/90 sm:mt-4 sm:text-[17px] sm:leading-relaxed">{c.collect.text}</p>
            </div>
            <div className="mt-6 flex justify-center max-sm:[zoom:0.5] sm:mt-10">
              <div className="tour-float tour-float-2 -mb-40">
                <IPhoneFrame src="/app-formulaire-client.jpg" alt={c.collect.alt} statusBarBg="#FBFBFB" />
              </div>
            </div>
          </article>

          <article className="tour-card flex flex-col overflow-hidden rounded-3xl bg-white text-center">
            <div className="flex justify-center max-sm:[zoom:0.5]">
              <div className="tour-float tour-float-3 -mt-44">
                <IPhoneFrame src="/app-equipe-assignation.jpg" alt={c.assign.alt} statusBarBg="#757575" statusBarText="#FFFFFF" />
              </div>
            </div>
            <div className="px-3 pb-6 pt-5 sm:px-12 sm:pb-12 sm:pt-10">
              <h3 className="font-display text-lg font-bold leading-tight text-ink sm:text-4xl">{c.assign.title}</h3>
              <p className="mx-auto mt-2 max-w-md text-[13px] leading-snug text-[#6E6E73] sm:mt-4 sm:text-[17px] sm:leading-relaxed">{c.assign.text}</p>
            </div>
          </article>
        </div>

        {/* Wide tile */}
        <article className="tour-card mt-5 grid items-center gap-10 overflow-hidden rounded-[32px] bg-white p-8 sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="text-center lg:text-left">
            <h3 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">{c.sla.title}</h3>
            <p className="mt-4 text-[17px] leading-relaxed text-[#6E6E73]">{c.sla.text}</p>
          </div>
          <div className="overflow-hidden rounded-xl border border-[#E5E5EA] bg-white">
            <Image src="/app-web-sla.jpg" alt={c.sla.alt} width={2320} height={1500} sizes="(min-width: 1024px) 640px, 100vw" className="block h-auto w-full" />
          </div>
        </article>
      </div>
    </section>
  );
}
