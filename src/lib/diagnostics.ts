import type { Metadata } from "next";

const BASE_URL = "https://armorik-diagnostics.fr";

export type Diagnostic = {
  slug: string;
  /** Libellé court, utilisé dans les liens et le fil d'Ariane */
  nom: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  /** Résumé factuel affiché en tête de page */
  resume: { label: string; valeur: string }[];
  sections: { titre: string; paragraphes: string[] }[];
  faq: { question: string; answer: string }[];
  /** Fiches officielles sur lesquelles s'appuie la page */
  sources: { nom: string; url: string }[];
};

const SP = "https://www.service-public.gouv.fr/particuliers/vosdroits";
const MERULE_22 =
  "https://www.cotes-darmor.gouv.fr/Actions-de-l-Etat/Amenagement-du-territoire-construction-et-logement/Batiment-Construction-Accessibilite/Sante-Batiment/Merule-et-autres-champignons-lignivores";

export const diagnostics: Diagnostic[] = [
  {
    slug: "dpe",
    nom: "DPE",
    h1: "DPE dans les Côtes-d'Armor",
    metaTitle: "DPE Côtes-d'Armor (22) – Vente et location | Armorik Diagnostics",
    metaDescription:
      "Faites réaliser votre DPE dans les Côtes-d'Armor : Lannion, Perros-Guirec, Guingamp, Saint-Brieuc... Diagnostiqueuse certifiée et indépendante. Devis gratuit.",
    intro: [
      "Le diagnostic de performance énergétique (DPE) classe votre logement de A à G selon sa consommation d'énergie et ses émissions de gaz à effet de serre. C'est souvent le premier document que regarde un acheteur ou un locataire.",
      "Armorik Diagnostics, basé à Louannec, réalise vos DPE dans toutes les Côtes-d'Armor.",
    ],
    resume: [
      { label: "Obligatoire pour", valeur: "La vente et la location" },
      { label: "Validité", valeur: "10 ans" },
      { label: "À savoir", valeur: "Les DPE réalisés avant le 1er juillet 2021 ne sont plus valables" },
    ],
    sections: [
      {
        titre: "Quand faut-il un DPE ?",
        paragraphes: [
          "Le DPE est exigé pour vendre ou louer un logement, quelle que soit son année de construction. Il existe quelques exceptions, notamment les bâtiments indépendants de moins de 50 m² et les monuments historiques classés ou inscrits.",
          "Faites-le réaliser avant de publier votre annonce : le classement énergétique doit y figurer.",
        ],
      },
      {
        titre: "Location : le calendrier des logements énergivores",
        paragraphes: [
          "Les logements classés G ne peuvent plus être proposés à la location depuis le 1er janvier 2025. Les logements classés F seront concernés à partir de 2028, puis les logements classés E à partir de 2034.",
          "Si votre bien est proche d'un seuil, un DPE à jour vous permet de savoir où vous en êtes et de planifier d'éventuels travaux.",
        ],
      },
      {
        titre: "Chauffage électrique : votre étiquette a peut-être changé",
        paragraphes: [
          "Depuis le 1er janvier 2026, le coefficient de conversion de l'électricité utilisé dans le calcul du DPE est passé de 2,3 à 1,9. Certains logements chauffés à l'électricité peuvent ainsi gagner une classe sans travaux.",
        ],
      },
      {
        titre: "Préparer la visite",
        paragraphes: [
          "Rassemblez tout ce qui prouve les caractéristiques du logement : factures de travaux d'isolation, de fenêtres ou de chauffage, notices des équipements, plans et ancien DPE. Sans justificatif, le calcul repose sur des valeurs par défaut, souvent moins favorables.",
        ],
      },
    ],
    faq: [
      {
        question: "Mon DPE de 2019 est-il encore valable ?",
        answer: "Non. Les DPE réalisés entre le 1er janvier 2018 et le 30 juin 2021 ne sont plus valables depuis le 1er janvier 2025. Il faut en refaire un pour vendre ou relouer.",
      },
      {
        question: "Faut-il un DPE pour vendre une résidence secondaire ?",
        answer: "Oui, la vente d'une résidence secondaire nécessite un DPE comme celle d'une résidence principale.",
      },
      {
        question: "Quelle différence avec l'audit énergétique ?",
        answer: "Le DPE classe le logement. L'audit énergétique va plus loin et propose des scénarios de travaux. Il s'ajoute au DPE pour la vente de certains biens classés E, F ou G.",
      },
    ],
    sources: [{ nom: "Service-Public : DPE", url: `${SP}/F16096` }],
  },
  {
    slug: "audit-energetique",
    nom: "Audit énergétique",
    h1: "Audit énergétique dans les Côtes-d'Armor",
    metaTitle: "Audit énergétique Côtes-d'Armor (22) – Vente E, F, G | Armorik",
    metaDescription:
      "Vous vendez une maison classée E, F ou G dans les Côtes-d'Armor ? L'audit énergétique est obligatoire. Explications, validité et devis gratuit.",
    intro: [
      "Vous vendez une maison et son DPE affiche E, F ou G ? Un audit énergétique doit compléter votre dossier. Il montre à l'acheteur quels travaux permettraient d'améliorer le logement.",
      "Armorik Diagnostics vous accompagne dans toutes les Côtes-d'Armor.",
    ],
    resume: [
      { label: "Obligatoire pour", valeur: "La vente d'une maison ou d'un immeuble à propriétaire unique classé E, F ou G" },
      { label: "Validité", valeur: "5 ans" },
      { label: "À venir", valeur: "Extension à la classe D au 1er janvier 2034" },
    ],
    sections: [
      {
        titre: "Quels biens sont concernés ?",
        paragraphes: [
          "L'audit est obligatoire pour la vente des maisons individuelles et des immeubles de plusieurs logements appartenant à un seul propriétaire, lorsqu'ils sont classés E, F ou G au DPE.",
          "La vente d'un appartement en copropriété n'est donc pas concernée par cette obligation.",
        ],
      },
      {
        titre: "Que contient l'audit ?",
        paragraphes: [
          "L'audit décrit l'état du bâtiment (isolation, chauffage, eau chaude, ventilation) et contient au moins deux propositions de travaux pour en améliorer la performance.",
          "Il ne vous oblige pas à réaliser ces travaux avant de vendre : il informe l'acheteur, qui peut s'en servir pour bâtir son projet.",
        ],
      },
      {
        titre: "Quand le prévoir ?",
        paragraphes: [
          "Si vous vendez une maison ancienne peu isolée, demandez un devis pour le DPE et l'audit en même temps. Vous évitez de découvrir l'obligation au moment où un acheteur se présente.",
        ],
      },
    ],
    faq: [
      {
        question: "Dois-je faire les travaux recommandés par l'audit ?",
        answer: "Non. L'audit informe l'acheteur, il n'impose aucun travaux au vendeur.",
      },
      {
        question: "Faut-il un audit pour louer un logement ?",
        answer: "Non, cette obligation concerne la vente. Pour louer, c'est le classement du DPE qui compte.",
      },
    ],
    sources: [{ nom: "Service-Public : audit énergétique", url: `${SP}/F37110` }],
  },
  {
    slug: "amiante",
    nom: "Amiante",
    h1: "Diagnostic amiante dans les Côtes-d'Armor",
    metaTitle: "Diagnostic amiante Côtes-d'Armor (22) | Armorik Diagnostics",
    metaDescription:
      "Diagnostic amiante avant vente dans les Côtes-d'Armor pour les biens dont le permis date d'avant juillet 1997. Diagnostiqueuse certifiée. Devis gratuit.",
    intro: [
      "Plaques de fibrociment, dalles de sol, conduits, calorifugeages : l'amiante a été largement utilisé dans la construction avant son interdiction en 1997. Le diagnostic repère les matériaux qui peuvent en contenir et évalue leur état.",
      "Armorik Diagnostics réalise ces repérages avant vente dans toutes les Côtes-d'Armor.",
    ],
    resume: [
      { label: "Obligatoire pour", valeur: "La vente d'un logement dont le permis de construire est antérieur au 1er juillet 1997" },
      { label: "Validité", valeur: "Illimitée en l'absence d'amiante" },
      { label: "Si amiante détecté", valeur: "Contrôle périodique possible, sous 3 ans maximum" },
    ],
    sections: [
      {
        titre: "Où trouve-t-on de l'amiante dans une maison ?",
        paragraphes: [
          "Les pavillons des années 1960 à 1990 sont les plus concernés : toitures et bardages en fibrociment, conduits de fumée, dalles vinyle et leur colle, faux plafonds. Une longère ancienne peut l'être aussi si elle a été rénovée à cette période, tout comme son garage ou son appentis.",
        ],
      },
      {
        titre: "Que se passe-t-il si de l'amiante est détecté ?",
        paragraphes: [
          "La présence d'amiante n'empêche pas de vendre. Le rapport indique l'emplacement et l'état des matériaux, et précise s'il faut les surveiller ou engager des travaux.",
          "Un matériau en bon état et non dégradé ne demande pas forcément d'intervention. En revanche, il ne faut ni le percer ni le poncer.",
        ],
      },
    ],
    faq: [
      {
        question: "J'ai déjà un diagnostic amiante négatif, faut-il le refaire ?",
        answer: "Un diagnostic négatif n'a pas de limite de validité. Il est toutefois recommandé de le refaire après des travaux, et un rapport ancien mérite d'être relu : envoyez-le nous, nous vous dirons s'il convient.",
      },
      {
        question: "Peut-on vendre une maison avec un toit en fibrociment ?",
        answer: "Oui. L'acheteur doit en être informé grâce au diagnostic amiante annexé à la promesse ou à l'acte de vente.",
      },
    ],
    sources: [{ nom: "Service-Public : diagnostic amiante", url: `${SP}/F742` }],
  },
  {
    slug: "plomb-crep",
    nom: "Plomb (CREP)",
    h1: "Diagnostic plomb (CREP) dans les Côtes-d'Armor",
    metaTitle: "Diagnostic plomb CREP Côtes-d'Armor (22) | Armorik Diagnostics",
    metaDescription:
      "Constat de risque d'exposition au plomb (CREP) dans les Côtes-d'Armor : vente et location des logements construits avant 1949. Devis gratuit.",
    intro: [
      "Avant 1949, les peintures contenaient souvent du plomb. Dégradées, elles présentent un risque, surtout pour les jeunes enfants. Le constat de risque d'exposition au plomb (CREP) mesure la concentration en plomb des revêtements.",
      "Centres anciens, longères, villas balnéaires : une bonne partie du bâti des Côtes-d'Armor est concernée.",
    ],
    resume: [
      { label: "Obligatoire pour", valeur: "La vente et la location des logements construits avant le 1er janvier 1949" },
      { label: "Validité en l'absence de risque", valeur: "Illimitée (concentration de 1 mg/cm² au plus)" },
      { label: "Validité au-delà du seuil", valeur: "1 an pour une vente, 6 ans pour une location" },
    ],
    sections: [
      {
        titre: "Comment se passe la mesure ?",
        paragraphes: [
          "La diagnostiqueuse contrôle chaque pièce avec un appareil à fluorescence X, posé sur les murs, portes, fenêtres et boiseries. La mesure est immédiate et n'abîme pas les revêtements.",
        ],
      },
      {
        titre: "Que faire si le constat est positif ?",
        paragraphes: [
          "Vous pouvez toujours vendre ou louer. En revanche, si des revêtements dégradés dépassent le seuil de 1 mg/cm², des travaux sont obligatoires pour supprimer l'exposition.",
          "Des peintures en bon état demandent simplement un entretien régulier.",
        ],
      },
    ],
    faq: [
      {
        question: "Ma maison de 1930 a été entièrement rénovée, le CREP est-il nécessaire ?",
        answer: "Oui, c'est la date de construction qui compte. D'anciennes peintures peuvent se trouver sous les revêtements récents.",
      },
      {
        question: "Le CREP est-il obligatoire pour une location ?",
        answer: "Oui, pour les logements construits avant le 1er janvier 1949. Il est annexé au bail.",
      },
    ],
    sources: [{ nom: "Service-Public : CREP", url: `${SP}/F1142` }],
  },
  {
    slug: "electricite-gaz",
    nom: "Électricité et gaz",
    h1: "Diagnostics électricité et gaz dans les Côtes-d'Armor",
    metaTitle: "Diagnostic électricité et gaz Côtes-d'Armor (22) | Armorik",
    metaDescription:
      "Diagnostics électricité et gaz dans les Côtes-d'Armor pour les installations de plus de 15 ans, en vente comme en location. Devis gratuit.",
    intro: [
      "Une installation ancienne peut présenter des risques d'électrocution, d'incendie ou de fuite sans que rien ne se voie. Les diagnostics électricité et gaz informent l'acheteur ou le locataire de l'état réel des installations.",
      "Armorik Diagnostics réalise les deux contrôles, seuls ou avec vos autres diagnostics, dans toutes les Côtes-d'Armor.",
    ],
    resume: [
      { label: "Obligatoires pour", valeur: "La vente et la location, si l'installation a plus de 15 ans" },
      { label: "Validité pour une vente", valeur: "3 ans" },
      { label: "Validité pour une location", valeur: "6 ans" },
    ],
    sections: [
      {
        titre: "Diagnostic électricité",
        paragraphes: [
          "Le contrôle porte notamment sur le disjoncteur général, la protection différentielle, la mise à la terre, les matériels vétustes et la sécurité des pièces d'eau. Il se fait sans démontage de l'installation.",
        ],
      },
      {
        titre: "Diagnostic gaz",
        paragraphes: [
          "Il concerne l'installation intérieure fixe : tuyauteries, raccordement des appareils, ventilation des pièces et évacuation des produits de combustion.",
          "Si votre installation dispose d'un certificat de conformité de moins de 3 ans, il peut remplacer le diagnostic.",
        ],
      },
      {
        titre: "Et si une anomalie est relevée ?",
        paragraphes: [
          "Pour une vente, une anomalie n'empêche pas de signer : elle est décrite dans le rapport remis à l'acheteur. Seul un danger grave et immédiat sur le gaz peut entraîner l'interruption de l'alimentation.",
          "Pour une location, le propriétaire doit remettre un logement qui ne présente pas de risque pour la sécurité du locataire.",
        ],
      },
    ],
    faq: [
      {
        question: "Mon tableau électrique est neuf, faut-il un diagnostic ?",
        answer: "Cela dépend de l'âge du reste de l'installation et des justificatifs dont vous disposez, comme une attestation Consuel. Transmettez-nous ces éléments avec votre demande de devis.",
      },
      {
        question: "Faut-il que le courant et le gaz soient ouverts le jour de la visite ?",
        answer: "Oui, c'est nécessaire pour réaliser tous les contrôles. Si le logement est vide, vérifiez que les contrats sont actifs avant le rendez-vous.",
      },
    ],
    sources: [
      { nom: "Service-Public : diagnostic électricité", url: `${SP}/F18692` },
      { nom: "Service-Public : diagnostic gaz", url: `${SP}/F17337` },
    ],
  },
  {
    slug: "merule-etat-parasitaire",
    nom: "Mérule et état parasitaire",
    h1: "Mérule et état parasitaire dans les Côtes-d'Armor",
    metaTitle: "Diagnostic mérule Côtes-d'Armor (22) – État parasitaire | Armorik",
    metaDescription:
      "Recherche de mérule et d'insectes du bois dans les Côtes-d'Armor. Zones à risque à Lannion, Perros-Guirec, Saint-Brieuc et Saint-Quay-Portrieux. Devis gratuit.",
    intro: [
      "La mérule est un champignon qui se nourrit du bois et peut fragiliser une charpente ou un plancher. Elle se développe à l'abri des regards, dans les lieux humides et mal ventilés.",
      "L'état parasitaire recherche la mérule, les autres champignons du bois et les insectes comme les vrillettes ou les capricornes. En Bretagne, les notaires le demandent très souvent pour une vente.",
    ],
    resume: [
      { label: "Zones à risque dans le 22", valeur: "Arrêtés à Lannion, Perros-Guirec, Saint-Brieuc et Saint-Quay-Portrieux" },
      { label: "En zone à risque", valeur: "L'acheteur doit être informé du risque de mérule" },
      { label: "Validité usuelle", valeur: "6 mois" },
    ],
    sections: [
      {
        titre: "Quatre communes sous arrêté mérule",
        paragraphes: [
          "Quatre arrêtés préfectoraux de zonage du risque de mérule sont en vigueur dans les Côtes-d'Armor. Ils concernent Lannion, Perros-Guirec, Saint-Brieuc et Saint-Quay-Portrieux.",
          "Dans les zones délimitées, l'information sur le risque de mérule est obligatoire lors d'une vente. Les plans sont disponibles sur le site de la préfecture : nous pouvons vérifier avec vous si votre bien est concerné.",
        ],
      },
      {
        titre: "Est-ce obligatoire partout ?",
        paragraphes: [
          "Non. En dehors de ces zones, aucun texte n'impose l'état parasitaire pour vendre. Il reste vivement conseillé pour une maison ancienne, humide ou longtemps fermée : il informe l'acheteur et limite le risque de litige après la vente.",
          "L'état parasitaire ne doit pas être confondu avec le diagnostic termites, obligatoire uniquement dans les zones définies par arrêté préfectoral.",
        ],
      },
      {
        titre: "Les signes qui doivent alerter",
        paragraphes: [
          "Une odeur persistante de champignon, un bois qui se fend en petits cubes, des filaments blancs ou une poussière couleur rouille sont des signes à prendre au sérieux. Les résidences secondaires peu chauffées et peu aérées sont particulièrement exposées.",
          "La recherche se fait sans destruction, sur les parties visibles et accessibles. Dégagez si possible l'accès aux combles, à la cave et au vide sanitaire.",
        ],
      },
    ],
    faq: [
      {
        question: "Que faire si de la mérule est découverte ?",
        answer: "Sa présence doit être déclarée en mairie. Il faut ensuite traiter la cause de l'humidité et faire intervenir une entreprise spécialisée. La vente reste possible si l'acheteur est informé.",
      },
      {
        question: "Pourquoi le notaire demande-t-il un état parasitaire ?",
        answer: "Pour informer l'acheteur et protéger le vendeur. Une attaque découverte après la vente peut déboucher sur un litige pour vice caché.",
      },
    ],
    sources: [
      { nom: "Préfecture des Côtes-d'Armor : mérule", url: MERULE_22 },
      { nom: "Service-Public : diagnostic termites", url: `${SP}/F3150` },
    ],
  },
  {
    slug: "loi-carrez-boutin",
    nom: "Loi Carrez et loi Boutin",
    h1: "Mesurage loi Carrez et loi Boutin dans les Côtes-d'Armor",
    metaTitle: "Mesurage loi Carrez et Boutin Côtes-d'Armor (22) | Armorik",
    metaDescription:
      "Mesurage loi Carrez pour vendre un lot de copropriété, surface habitable loi Boutin pour louer. Partout dans les Côtes-d'Armor. Devis gratuit.",
    intro: [
      "Une erreur de surface peut coûter cher. Pour vendre un lot de copropriété, on mesure la surface privative (loi Carrez). Pour louer une résidence principale, on indique la surface habitable (loi Boutin).",
      "Armorik Diagnostics réalise ces mesurages dans toutes les Côtes-d'Armor.",
    ],
    resume: [
      { label: "Loi Carrez", valeur: "Vente d'un lot de copropriété" },
      { label: "Loi Boutin", valeur: "Location d'une résidence principale" },
      { label: "Validité", valeur: "Illimitée tant que la surface n'est pas modifiée par des travaux" },
    ],
    sections: [
      {
        titre: "Loi Carrez : pour vendre en copropriété",
        paragraphes: [
          "La surface Carrez correspond aux planchers des locaux clos et couverts d'au moins 1,80 m de hauteur, après déduction des murs, cloisons, escaliers, gaines et embrasures. Elle ne concerne ni les caves, ni les garages, ni les places de stationnement.",
          "Si la surface réelle est inférieure de plus de 5 % à celle indiquée dans l'acte, l'acheteur peut demander une baisse de prix proportionnelle, dans l'année qui suit la vente.",
        ],
      },
      {
        titre: "Loi Boutin : pour louer",
        paragraphes: [
          "La surface habitable doit figurer dans le bail. Elle exclut notamment les combles non aménagés, les caves, les garages, les terrasses et les vérandas. Elle peut donc différer de la surface Carrez d'un même appartement.",
        ],
      },
    ],
    faq: [
      {
        question: "Faut-il un mesurage Carrez pour vendre une maison ?",
        answer: "Seulement si la maison fait partie d'une copropriété. Pour une maison individuelle classique, il n'est pas obligatoire.",
      },
      {
        question: "Puis-je mesurer moi-même ?",
        answer: "La loi ne l'interdit pas, mais une erreur engage votre responsabilité. Un mesurage professionnel vous apporte une surface fiable et assurée.",
      },
    ],
    sources: [],
  },
  {
    slug: "etat-des-risques-erp",
    nom: "État des risques (ERP)",
    h1: "État des risques (ERP) dans les Côtes-d'Armor",
    metaTitle: "État des risques ERP Côtes-d'Armor (22) | Armorik Diagnostics",
    metaDescription:
      "État des risques (ERP) pour vendre ou louer dans les Côtes-d'Armor : inondation, radon, recul du trait de côte. Validité 6 mois. Devis gratuit.",
    intro: [
      "L'état des risques informe l'acheteur ou le locataire des risques auxquels le bien est exposé : inondation, submersion, mouvements de terrain, radon, pollution ou recul du trait de côte.",
      "Nous pouvons l'établir en même temps que vos autres diagnostics, partout dans les Côtes-d'Armor.",
    ],
    resume: [
      { label: "Obligatoire pour", valeur: "La vente et la location d'un bien situé dans une zone à risques" },
      { label: "Validité", valeur: "Moins de 6 mois à la date de signature" },
      { label: "Quand le remettre", valeur: "Dès la première visite du bien" },
    ],
    sections: [
      {
        titre: "Quels risques sont pris en compte ?",
        paragraphes: [
          "Le document s'appuie sur les plans de prévention des risques naturels, technologiques et miniers, le zonage sismique, le potentiel radon de la commune, le retrait-gonflement des argiles et le recul du trait de côte.",
          "En Bretagne, le sous-sol granitique rend la question du radon fréquente. Sur le littoral, la submersion et l'érosion peuvent s'y ajouter.",
        ],
      },
      {
        titre: "Pourquoi le mettre à jour ?",
        paragraphes: [
          "L'état des risques doit dater de moins de 6 mois et être actualisé si la situation change avant la signature. Lors d'une vente, il n'est pas rare de devoir le renouveler entre le compromis et l'acte définitif.",
        ],
      },
    ],
    faq: [
      {
        question: "Que risque-t-on sans état des risques ?",
        answer: "L'acheteur ou le locataire peut demander l'annulation du contrat ou une baisse du prix.",
      },
      {
        question: "Puis-je le remplir moi-même ?",
        answer: "Oui, le propriétaire peut l'établir en ligne. Beaucoup préfèrent nous le confier avec les autres diagnostics pour disposer d'un dossier complet et à jour.",
      },
    ],
    sources: [{ nom: "Service-Public : état des risques", url: `${SP}/F12239` }],
  },
];

export function getDiagnostic(slug: string): Diagnostic | undefined {
  return diagnostics.find((d) => d.slug === slug);
}

export function getDiagnosticMetadata(diagnostic: Diagnostic): Metadata {
  const url = `${BASE_URL}/diagnostics/${diagnostic.slug}`;
  return {
    title: diagnostic.metaTitle,
    description: diagnostic.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: diagnostic.metaTitle,
      description: diagnostic.metaDescription,
      url,
      siteName: "Armorik Diagnostics",
      locale: "fr_FR",
      type: "website",
      images: [{ url: "/assets/img/logo1.png" }],
    },
  };
}
