import type { Metadata } from "next";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { H2, P, OL, UL, LI, Strong, Callout } from "@/components/blog/Prose";
import { getPostBySlug, BLOG_BASE } from "@/lib/blog-data";

const post = getPostBySlug("sms-resolution-avis-client")!;

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  keywords: post.keywords,
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: {
    type: "article",
    title: post.title,
    description: post.description,
    url: `${BLOG_BASE}/${post.slug}`,
    locale: "fr_SN",
    siteName: "Qualywatch",
    publishedTime: post.date,
  },
  twitter: { card: "summary_large_image", title: post.title, description: post.description },
};

const faqs = [
  {
    q: "Quand le SMS part-il ?",
    a: "Quand votre équipe passe une réclamation ou une suggestion à « Traité ». Un SMS de remerciement pour les avis positifs est aussi possible : il est désactivé par défaut.",
  },
  {
    q: "Le client doit-il donner son accord ?",
    a: "Oui. Le client laisse son numéro et coche une case facultative dans le formulaire. Sans cet accord, aucun SMS ne lui est envoyé.",
  },
  {
    q: "Peut-on modifier le texte du SMS ?",
    a: "Oui, dans Paramètres, pour chaque type d'avis. Le prénom du client, le nom de l'entreprise et le lien de confirmation s'ajoutent automatiquement.",
  },
  {
    q: "Dans quels pays les SMS sont-ils envoyés ?",
    a: "Vers les numéros sénégalais. Un client qui a laissé son e-mail reçoit aussi le message par e-mail.",
  },
  {
    q: "Les SMS sont-ils inclus ?",
    a: "Un nombre de SMS par mois est inclus dans les formules payantes, selon votre formule. Contactez-nous pour connaître le vôtre.",
  },
];

export default function Page() {
  return (
    <BlogArticle
      post={post}
      tldr="Quand une réclamation est traitée, votre client peut maintenant recevoir un SMS avec un lien. En un geste, il vous dit si le problème est résolu. Vous savez enfin si votre réponse a suffi."
      faqs={faqs}
    >
      <H2 id="pourquoi">Traité ne veut pas dire résolu</H2>
      <P>
        Une équipe peut clôturer une réclamation alors que le client attend toujours. Seul le client peut dire si c&apos;est réglé. Encore faut-il lui poser la question, sur un canal qu&apos;il consulte : <Strong>le SMS arrive directement sur son téléphone, sans application et sans Internet pour le lire</Strong>.
      </P>

      <H2 id="comment">Comment ça marche</H2>
      <OL>
        <LI>Le client scanne le QR code, donne son avis, laisse son numéro et <Strong>accepte de recevoir un SMS</Strong>.</LI>
        <LI>Votre équipe s&apos;en occupe, décrit ce qui a été fait, puis passe l&apos;avis à <Strong>Traité</Strong>.</LI>
        <LI>Le client reçoit un SMS avec un <Strong>lien court</Strong>.</LI>
        <LI>Il répond en un geste : <Strong>« Oui, résolu »</Strong> ou <Strong>« Non, pas résolu »</Strong>.</LI>
        <LI>S&apos;il répond non, l&apos;avis revient à votre équipe pour un nouveau suivi.</LI>
      </OL>

      <Callout title="Exemple de SMS" variant="info">
        Hotel Teranga Dakar : Bonjour Mamadou, votre avis a ete entendu. Toutes nos excuses pour ce desagrement. Est-ce regle ? suivi du lien. Les accents sont retirés à l&apos;envoi pour que le message tienne en un seul SMS.
      </Callout>

      <H2 id="controle">Vous gardez la main</H2>
      <UL>
        <LI><Strong>Par type d&apos;avis :</Strong> activez ou désactivez le SMS pour les réclamations, les suggestions et les avis positifs.</LI>
        <LI><Strong>Votre texte :</Strong> personnalisez chaque message dans Paramètres.</LI>
        <LI><Strong>Votre consommation :</Strong> le nombre de SMS envoyés dans le mois s&apos;affiche au même endroit.</LI>
      </UL>
    </BlogArticle>
  );
}
