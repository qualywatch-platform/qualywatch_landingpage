import Image from "next/image";

const contentByLocale = {
  fr: {
    eyebrow: "Notre histoire",
    title: (
      <>
        La vision derrière <span className="text-orange">QualyWatch.</span>
      </>
    ),
    quote:
      "« J'ai vu trop de clients rester sans réponse, et trop d'entreprises les perdre sans le savoir. QualyWatch existe pour que ça n'arrive plus. »",
    body: [
      "Un client sans réponse ne relance pas : il s'en va. Une question restée en attente, une demande oubliée, une réclamation jamais traitée… Puis il en parle autour de lui, laisse un avis négatif en ligne ou publie sur les réseaux sociaux. L'entreprise perd sa réputation en silence, sans avoir eu l'occasion de réagir.",
      "QualyWatch n'est pas un énième formulaire. C'est votre service client au complet : chaque avis, chaque demande, chaque réclamation arrive à la bonne équipe et est suivi jusqu'à sa résolution, pendant que le client est tenu informé. Chaque retour devient une décision, et chaque client mécontent, un client retenu.",
    ],
    signature: "Un bon service client n'est pas un coût. C'est la promesse que vous tenez à vos clients.",
    role: "Fondatrice et CEO, QualyWatch",
    alt: "Aissatou Seye, fondatrice de QualyWatch",
    facts: [
      { label: "Fondation", value: "2026" },
      { label: "Conçu à", value: "Dakar" },
      { label: "Lancement", value: "2026" },
    ],
  },
  en: {
    eyebrow: "Our story",
    title: (
      <>
        The vision behind <span className="text-orange">QualyWatch.</span>
      </>
    ),
    quote:
      "\"I've seen too many customers left without an answer, and too many companies lose them without ever knowing. QualyWatch exists so that it doesn't happen again.\"",
    body: [
      "A customer who gets no answer doesn't follow up: they just leave. A question left pending, a forgotten request, a complaint never handled… Then they tell people around them, post a negative review online or share it on social media. The company loses its reputation in silence, with no chance to react.",
      "QualyWatch isn't yet another form. It's your complete customer service: every review, request and complaint reaches the right team and is tracked until it's resolved, while the customer is kept informed. Every piece of feedback becomes a decision, and every unhappy customer a retained one.",
    ],
    signature: "Great customer service isn't a cost. It's the promise you keep to your customers.",
    role: "Founder and CEO, QualyWatch",
    alt: "Aissatou Seye, founder of QualyWatch",
    facts: [
      { label: "Founded", value: "2026" },
      { label: "Built in", value: "Dakar" },
      { label: "Launch", value: "2026" },
    ],
  },
};

export function Story({ locale = "fr" }: { locale?: "fr" | "en" }) {
  const c = contentByLocale[locale];
  return (
    <section id="histoire" className="px-6 py-24 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <figure className="mx-auto w-full max-w-[460px]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-orange-soft">
            <Image src="/founder.jpg" alt={c.alt} fill sizes="(min-width: 1024px) 460px, 90vw" className="object-cover object-top" />
          </div>
          <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-card-border pt-4">
            <span className="font-display text-base font-semibold text-text">Aissatou Seye</span>
            <span className="text-sm text-text-dim">{c.role}</span>
          </figcaption>
        </figure>

        <div>
                    <h2 className="font-display mt-3 text-3xl font-semibold leading-[1.15] tracking-tight text-text sm:text-4xl">{c.title}</h2>
          <blockquote className="font-display mt-8 border-l-2 border-orange pl-6 text-xl leading-snug text-text lg:text-2xl">
            {c.quote}
          </blockquote>
          {c.body.map((p) => (
            <p key={p} className="mt-5 text-base leading-relaxed text-text-dim">
              {p}
            </p>
          ))}
          <p className="mt-5 text-base font-semibold text-orange-deep">{c.signature}</p>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-card-border pt-6">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-text-mute">{f.label}</dt>
                <dd className="font-display mt-1 text-2xl font-semibold text-text">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
