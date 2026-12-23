import type { Metadata } from "next";

export type VilleFaqItem = { question: string; answer: string };
export type VilleSection = { titre: string; paragraphes: string[], image?: { url: string; alt: string } };
export type VilleDiagnostic = { nom: string; texte: string };

export type Ville = {
  slug: string;
  btnName: string;
  nom: string;
  codePostal: string;
  metaTitle: string;
  metaDescription: string;
  chapeau: string[];
  sections: VilleSection[];
  diagnosticsLocaux: VilleDiagnostic[];
  faq: VilleFaqItem[];
  communesVoisines: string[];
  geo: { latitude: number; longitude: number };
  autresVilles: string[];
};

export const villes: Record<string, Ville> = {
  lannion: {
    slug: "diagnostic-immobilier-lannion",
    btnName: "Diagnostic immobilier Lannion",
    nom: "Lannion",
    codePostal: "22300",
    metaTitle: "Diagnostic immobilier Lannion (22300) – DPE, amiante, plomb | Armorik Diagnostics",
    metaDescription:
      "Diagnostiqueur immobilier à Lannion : DPE, amiante, plomb, électricité, gaz, état parasitaire, loi Carrez. Cabinet certifié basé à Louannec, à 15 minutes. Devis gratuit.",
    chapeau: [
      "Vous vendez ou louez un appartement ou une maison à Lannion ? Armorik Diagnostics réalise l'ensemble de vos diagnostics immobiliers obligatoires : DPE, amiante, plomb, électricité, gaz, état parasitaire, ERP, loi Carrez et loi Boutin. Notre cabinet est basé à Louannec, à un quart d'heure du centre-ville : nous intervenons rapidement sur toute la commune, de Brélévenez à Servel en passant par Loguivy-lès-Lannion et Buhulien.",
      "Notre diagnostiqueuse certifiée établit des rapports précis, indépendants et conformes aux dernières réglementations, remis sous 72h pour ne pas retarder votre compromis de vente ou votre mise en location.",
    ],
    sections: [
      {
        titre: "Un parc immobilier lannionnais très contrasté",
        paragraphes: [
          "Plus grande ville du Trégor et sous-préfecture des Côtes-d'Armor, Lannion compte environ 20 000 habitants et un bâti aux profils très variés. Le centre historique — la place du Général Leclerc et ses maisons à pans de bois, les ruelles qui grimpent vers l'église de Brélévenez — est composé de bâtiments presque tous antérieurs à 1949 : le constat de risque d'exposition au plomb (CREP) y est systématiquement exigé en cas de vente, en plus du repérage amiante.",
          "À l'inverse, l'essor des télécommunications à partir des années 1960 (le CNET devenu Orange Labs, puis la technopole Anticipa) a fait sortir de terre des quartiers pavillonnaires entiers à Servel, Ker-Uhel ou Saint-Marc. Construits pour la plupart avant le 1er juillet 1997, ces logements restent concernés par le diagnostic amiante, et leurs installations électriques ou de gaz de plus de 15 ans doivent être contrôlées avant toute transaction.",
        ],
        image: {
          url: "/assets/img/lannion.webp",
          alt: "Photo batiment centre de lannion."
        }
      },
      {
        titre: "Propriétaires bailleurs : un marché locatif exigeant",
        paragraphes: [
          "Avec les étudiants de l'IUT et de l'ENSSAT et les salariés de la technopole, la demande locative est soutenue à Lannion. Pour louer en toute légalité, votre dossier de diagnostic technique doit comporter un DPE, le constat de risque d'exposition au plomb (CREP) obligatoire pour les logements construits avant 1949, l'état des installations électriques et gaz de plus de 15 ans, l'ERP et, pour une location vide, la surface loi Boutin.",
          "Rappel important pour les bailleurs lannionnais : depuis le 1er janvier 2025, les logements classés G au DPE ne peuvent plus être mis en location. Un DPE récent vous permet d'anticiper, et un audit énergétique de planifier les travaux si votre bien est concerné.",
        ],
      },
      {
        titre: "Une intervention rapide, depuis Louannec",
        paragraphes: [
          "Notre cabinet est installé à Louannec, à moins de 15 minutes du centre de Lannion. Cette proximité nous permet de proposer des créneaux courts, y compris lorsque votre notaire ou votre agence attend un rapport pour finaliser un dossier.",
        ],
      },
    ],
    diagnosticsLocaux: [
      { nom: "DPE", texte: "Obligatoire pour toute vente ou location. Les logements classés G sont interdits à la location depuis le 1er janvier 2025." },
      { nom: "Plomb (CREP)", texte: "Quasi systématique dans le centre ancien de Lannion et à Brélévenez, où le bâti est antérieur à 1949." },
      { nom: "Amiante", texte: "Concerne tous les logements construits avant juillet 1997, y compris les pavillons des années 1960-1980 de Servel ou Ker-Uhel." },
      { nom: "Électricité & Gaz", texte: "Contrôle des installations de plus de 15 ans, très fréquent dans le parc lannionnais, en vente comme en location." },
      { nom: "État parasitaire", texte: "Lannion est visée par un arrêté préfectoral mérule : dans les zones délimitées, l'acheteur doit être informé du risque. Recherche de mérule, vrillettes et capricornes." },
      { nom: "Loi Carrez & Boutin", texte: "Mesurage certifié pour les appartements en copropriété du centre-ville et les locations vides." },
    ],
    faq: [
      {
        question: "Sous quel délai pouvez-vous intervenir à Lannion ?",
        answer:
          "Généralement sous quelques jours ouvrés. Les rapports vous sont ensuite transmis sous 72h après la visite. Si un compromis de vente est en attente, précisez-le dans votre demande.",
      },
      {
        question: "Quels diagnostics pour vendre une maison ancienne à Brélévenez ou dans le centre historique ?",
        answer:
          "Pour un bien construit avant 1949 : DPE, plomb (CREP), amiante, état parasitaire, ERP et, si les installations ont plus de 15 ans, électricité et gaz. Nous confirmons la liste exacte lors du devis, selon l'année de construction et le type de transaction.",
      },
      {
        question: "Je loue un appartement à un étudiant près de l'IUT : quels diagnostics fournir ?",
        answer:
          "DPE, ERP, état de l'installation électrique (et gaz le cas échéant) si elle a plus de 15 ans, et surface loi Boutin pour une location vide. Le CREP est également requis pour les logements construits avant 1949.",
      },
      {
        question: "Combien coûte un diagnostic immobilier à Lannion ?",
        answer:
          "Le tarif dépend de la surface du bien et du nombre de diagnostics nécessaires. Le devis est gratuit et sans engagement : utilisez le formulaire en ligne ou appelez-nous au 02 96 13 27 79.",
      },
    ],
    communesVoisines: ["Ploubezre", "Rospez", "Ploulec'h", "Trédrez-Locquémeau", "Pleumeur-Bodou"],
    geo: { latitude: 48.732, longitude: -3.459 },
    autresVilles: ["perros-guirec", "tregastel"],
  },

  "perros-guirec": {
    slug: "diagnostic-immobilier-perros-guirec",
    btnName: "Diagnostic immobilier Perros-Guirec",
    nom: "Perros-Guirec",
    codePostal: "22700",
    metaTitle: "Diagnostic immobilier Perros-Guirec (22700) – DPE, loi Carrez | Armorik Diagnostics",
    metaDescription:
      "Diagnostics immobiliers à Perros-Guirec : DPE, amiante, plomb, loi Carrez, meublés de tourisme. Cabinet certifié à Louannec, la commune voisine. Devis gratuit.",
    chapeau: [
      "Vente d'une villa près de Trestraou, mise en location d'un appartement au port ou passage en meublé de tourisme à Ploumanac'h : Armorik Diagnostics réalise tous vos diagnostics immobiliers à Perros-Guirec. Notre cabinet est installé à Louannec, la commune voisine : nous sommes sur place en cinq minutes.",
      "DPE, amiante, plomb, électricité, gaz, état parasitaire, ERP, loi Carrez : des rapports certifiés, remis sous 72h, pour sécuriser votre transaction.",
    ],
    sections: [
      {
        titre: "Résidences secondaires et copropriétés : les spécificités perrosiennes",
        paragraphes: [
          "Sur la côte de granit rose, près d'un logement sur deux est une résidence secondaire. Les ventes s'organisent donc souvent à distance, entre un propriétaire éloigné, une agence locale et un notaire. Nous avons l'habitude de ces situations : nous récupérons les clés auprès de votre intermédiaire et réalisons l'ensemble des diagnostics en une seule visite, avec un rapport transmis par email.",
          "Le front de mer de Trestraou et de Trestrignel, comme le centre et le port du Linkin, comptent de nombreux appartements en copropriété : le mesurage loi Carrez y est requis pour chaque vente. Quant aux villas balnéaires de la fin du XIXe et du début du XXe siècle, emblématiques de la station, elles imposent un repérage plomb et amiante particulièrement rigoureux.",
        ],
        image: {
          url: "/assets/img/trestraou.webp",
          alt: "Photo villa Trestraou"
        }
      },
      {
        titre: "Location saisonnière : une réglementation qui se durcit",
        paragraphes: [
          "Perros-Guirec vit au rythme de la location touristique, et la réglementation des meublés de tourisme se renforce : le DPE devient incontournable dans de nombreux cas et les logements les plus énergivores sont progressivement écartés du marché locatif.",
          "Anticiper un DPE — et, le cas échéant, un audit énergétique — vous évite les mauvaises surprises au moment de déclarer ou de poursuivre votre activité de loueur. Nous vous indiquons précisément ce qui s'applique à votre situation.",
        ],
      },
      {
        titre: "Un diagnostiqueur voisin, disponible toute l'année",
        paragraphes: [
          "Louannec et Perros-Guirec sont limitrophes : c'est notre secteur immédiat, que nous connaissons maison par maison. Nous intervenons aussi bien au centre-ville qu'à La Clarté ou Ploumanac'h, avec des créneaux rapides même en pleine saison.",
        ],
      },
    ],
    diagnosticsLocaux: [
      { nom: "Loi Carrez", texte: "Indispensable pour la vente des nombreux appartements en copropriété de Trestraou, Trestrignel et du port." },
      { nom: "Plomb & Amiante", texte: "Les villas balnéaires du début du XXe siècle exigent un repérage approfondi avant toute vente." },
      { nom: "DPE", texte: "Obligatoire en vente et en location, y compris, dans de nombreux cas, pour les meublés de tourisme." },
      { nom: "Audit énergétique", texte: "Obligatoire pour la vente des maisons classées E, F ou G : utile pour valoriser une résidence secondaire ancienne." },
      { nom: "État parasitaire", texte: "Perros-Guirec est visée par un arrêté préfectoral mérule : dans les zones délimitées, l'acheteur doit être informé du risque. Recherche de mérule et d'insectes xylophages." },
      { nom: "ERP", texte: "L'état des risques reflète les particularités du littoral perrosien. Valable 6 mois." },
    ],
    faq: [
      {
        question: "Je vends ma résidence secondaire mais j'habite loin : comment se passe l'intervention ?",
        answer:
          "C'est une situation très courante à Perros-Guirec. Nous convenons d'un accès avec votre agence, votre notaire ou un voisin, réalisons tous les diagnostics en une visite et vous transmettons les rapports par email. Vous n'avez pas besoin de vous déplacer.",
      },
      {
        question: "Le mesurage loi Carrez est-il obligatoire pour mon appartement à Trestraou ?",
        answer:
          "Oui : la loi Carrez s'applique à la vente de tout lot de copropriété. Une villa individuelle hors copropriété n'est pas concernée, mais la surface habitable reste une information utile pour votre annonce.",
      },
      {
        question: "Faut-il un DPE pour un meublé de tourisme à Perros-Guirec ?",
        answer:
          "La réglementation récente rend le DPE incontournable dans de nombreux cas de location saisonnière, avec des exigences de performance progressives. Nous faisons le point avec vous selon votre situation exacte lors du devis.",
      },
      {
        question: "Pouvez-vous intervenir rapidement pour une vente déjà engagée ?",
        answer:
          "Oui. Louannec est la commune voisine : nous proposons des créneaux courts, y compris quand le notaire attend les rapports pour la signature du compromis.",
      },
    ],
    communesVoisines: ["Louannec", "Saint-Quay-Perros", "Trélévern", "Trégastel"],
    geo: { latitude: 48.815, longitude: -3.44 },
    autresVilles: ["lannion", "tregastel"],
  },

  tregastel: {
    slug: "diagnostic-immobilier-tregastel",
    btnName: "Diagnostic immobilier Trégastel",
    nom: "Trégastel",
    codePostal: "22730",
    metaTitle: "Diagnostic immobilier Trégastel (22730) – DPE, état parasitaire | Armorik Diagnostics",
    metaDescription:
      "Diagnostics immobiliers à Trégastel : DPE, amiante, état parasitaire (mérule), loi Carrez, ERP. Diagnostiqueur certifié basé à Louannec, à 15 minutes. Devis gratuit.",
    chapeau: [
      "Station familiale de la côte de granit rose, Trégastel séduit autant les résidents à l'année que les propriétaires de maisons de vacances. Que vous vendiez une maison en granit près du Coz-Pors ou mettiez en location un logement au bourg, Armorik Diagnostics réalise tous vos diagnostics immobiliers obligatoires.",
      "Basés à Louannec, à un quart d'heure de Trégastel, nous intervenons toute l'année avec des rapports certifiés remis sous 72h.",
    ],
    sections: [
      {
        titre: "Un bâti littoral aux enjeux particuliers",
        paragraphes: [
          "Le charme de Trégastel tient à ses maisons en granit, souvent anciennes, exposées à un climat littoral humide. Cette exposition favorise le développement de la mérule et des insectes à larves xylophages : l'état parasitaire est systématiquement demandé par les notaires pour les ventes du secteur, et nous y apportons une attention particulière (charpentes, planchers, caves).",
          "L'état des risques et pollutions (ERP) fait également partie du dossier de vente ou de location, et reflète les spécificités d'une commune littorale.",
        ],
        image: {
          url: "/assets/img/tregastel.webp",
          alt: "Photo plage Trégastel"
        }
      },
      {
        titre: "Résidences secondaires et logements de vacances",
        paragraphes: [
          "Plus de la moitié des logements de Trégastel sont des résidences secondaires. Beaucoup datent des années 1960 et 1970, l'âge d'or de la construction balnéaire : le repérage amiante (obligatoire pour tout bien construit avant juillet 1997) y est presque toujours nécessaire, et les installations électriques d'origine doivent être contrôlées.",
          "Les studios et petits appartements de vacances en copropriété, autour du Coz-Pors ou de la plage de Tourony, nécessitent quant à eux un mesurage loi Carrez pour être vendus. Pour les propriétaires éloignés, nous organisons l'accès au bien avec votre agence ou votre notaire : inutile de faire la route.",
        ],
      },
      {
        titre: "À un quart d'heure de notre cabinet",
        paragraphes: [
          "Depuis Louannec, nous rejoignons Trégastel en une quinzaine de minutes par la côte. Nous couvrons également les communes voisines.",
        ],
      },
    ],
    diagnosticsLocaux: [
      { nom: "État parasitaire", texte: "Incontournable sur le littoral trégastellois : recherche de mérule, pourritures et insectes xylophages. Validité 6 mois." },
      { nom: "Amiante", texte: "Presque toujours requis : une grande partie du bâti balnéaire date des années 1960-1970, avant l'interdiction de 1997." },
      { nom: "DPE", texte: "Obligatoire pour toute vente ou location, résidences secondaires comprises." },
      { nom: "Loi Carrez", texte: "Pour la vente des studios et appartements de vacances en copropriété." },
      { nom: "Électricité", texte: "Les installations d'origine des maisons de vacances ont souvent plus de 15 ans : le contrôle est alors obligatoire." },
      { nom: "ERP", texte: "État des risques adapté aux particularités d'une commune littorale. Valable 6 mois." },
    ],
    faq: [
      {
        question: "L'état parasitaire est-il vraiment nécessaire à Trégastel ?",
        answer:
          "Oui, en pratique. Le climat humide du littoral favorise la mérule et les insectes xylophages, et les notaires du secteur le demandent systématiquement pour les ventes. Il est valable 6 mois et renouvelable une fois gratuitement chez nous.",
      },
      {
        question: "Je vends un petit logement de vacances : quels diagnostics prévoir ?",
        answer:
          "Selon le bien : loi Carrez s'il est en copropriété, amiante s'il date d'avant juillet 1997, plomb s'il est antérieur à 1949, plus DPE, ERP, état parasitaire et le contrôle des installations de plus de 15 ans. Le devis gratuit précise la liste exacte.",
      },
      {
        question: "Je n'habite pas la région : comment organisez-vous la visite ?",
        answer:
          "Nous convenons d'un accès avec votre agence, votre notaire ou une personne de confiance sur place. Les rapports vous sont ensuite envoyés par email sous 72h après la visite.",
      },
      {
        question: "Intervenez-vous aussi autour de Trégastel ?",
        answer:
          "Oui, notre cabinet se situe à 15 minutes de toutes ces communes : Pleumeur-Bodou, l'Île-Grande, Trébeurden, Perros-Guirec et tout le reste du Trégor. Plus largement, nous intervenons dans toutes les Côtes-d'Armor.",
      },
    ],
    communesVoisines: ["Pleumeur-Bodou", "L'Île-Grande", "Trébeurden", "Perros-Guirec"],
    geo: { latitude: 48.824, longitude: -3.507 },
    autresVilles: ["lannion", "perros-guirec"],
  },
  "saint-brieuc": {
    slug: "diagnostic-immobilier-saint-brieuc",
    btnName: "Diagnostic immobilier Saint-Brieuc",
    nom: "Saint-Brieuc",
    codePostal: "22000",
    metaTitle: "Diagnostic immobilier Saint-Brieuc (22000) – DPE, mérule | Armorik Diagnostics",
    metaDescription:
      "Diagnostics immobiliers à Saint-Brieuc : DPE, amiante, plomb, mérule, loi Carrez, électricité, gaz. Diagnostiqueuse certifiée et indépendante. Devis gratuit.",
    chapeau: [
      "Maison de ville à Robien, appartement en copropriété près de la gare ou pavillon à Cesson : Armorik Diagnostics réalise les diagnostics immobiliers nécessaires à votre vente ou à votre location à Saint-Brieuc.",
      "Une seule visite suffit en général pour l'ensemble des diagnostics, avec un interlocuteur unique du devis à la remise des rapports.",
    ],
    sections: [
      {
        titre: "Des maisons à pans de bois aux immeubles d'après-guerre",
        paragraphes: [
          "Autour de la cathédrale Saint-Étienne et de la rue Fardel, le centre ancien conserve des maisons à pans de bois. Pour ces logements bâtis avant 1949, le constat plomb (CREP) est obligatoire en vente comme en location.",
          "Les immeubles et pavillons construits de l'après-guerre aux années 1990 relèvent surtout du repérage amiante. Dans les copropriétés, le mesurage loi Carrez s'ajoute au dossier de vente.",
        ],
      },
      {
        titre: "Mérule : Saint-Brieuc fait l'objet d'un arrêté préfectoral",
        paragraphes: [
          "Saint-Brieuc fait partie des quatre communes des Côtes-d'Armor visées par un arrêté préfectoral de zonage du risque de mérule. Dans les secteurs délimités, l'acheteur doit être informé de ce risque.",
          "Pour une maison ancienne, un sous-sol humide ou un bien resté fermé, un état parasitaire permet d'aborder la vente plus sereinement.",
        ],
      },
      {
        titre: "Investisseurs et bailleurs briochins",
        paragraphes: [
          "Vous louez un appartement ou un immeuble entier ? Vérifiez d'abord son classement énergétique : les logements classés G ne sont plus louables depuis 2025, et les F le suivront en 2028. Si vous vendez un immeuble dont vous êtes l'unique propriétaire et qu'il est classé E, F ou G, un audit énergétique est également requis.",
        ],
      },
    ],
    diagnosticsLocaux: [
      { nom: "DPE", texte: "Obligatoire en vente et en location. À vérifier en priorité avant d'acheter ou de relouer un logement ancien." },
      { nom: "Mérule", texte: "Information obligatoire de l'acheteur dans les zones définies par l'arrêté préfectoral." },
      { nom: "Loi Carrez", texte: "Pour la vente de tout appartement en copropriété." },
      { nom: "Plomb (CREP)", texte: "Pour les logements construits avant 1949, notamment dans le centre ancien." },
      { nom: "Amiante", texte: "Pour la vente des biens dont le permis de construire est antérieur à juillet 1997." },
      { nom: "Électricité & Gaz", texte: "Pour les installations de plus de 15 ans, en vente comme en location." },
    ],
    faq: [
      {
        question: "Mon logement à Saint-Brieuc est-il en zone à risque de mérule ?",
        answer:
          "Cela dépend de son adresse : l'arrêté préfectoral délimite des secteurs précis, consultables sur le site de la préfecture des Côtes-d'Armor. Indiquez-nous l'adresse et nous vérifions avec vous.",
      },
      {
        question: "Vous êtes basés à Louannec, vous déplacez-vous vraiment à Saint-Brieuc ?",
        answer:
          "Oui, nous intervenons dans toutes les Côtes-d'Armor. Nous regroupons les diagnostics en une visite et vous annonçons le tarif complet dans le devis.",
      },
      {
        question: "Quels diagnostics pour vendre un appartement à Saint-Brieuc ?",
        answer:
          "En général : DPE, loi Carrez et état des risques, plus l'amiante si le permis de construire est antérieur à juillet 1997, le plomb si l'immeuble date d'avant 1949, et l'électricité et le gaz si les installations ont plus de 15 ans.",
      },
    ],
    communesVoisines: ["Plérin", "Ploufragan", "Trégueux", "Langueux", "Yffiniac"],
    geo: { latitude: 48.514, longitude: -2.765 },
    autresVilles: ["guingamp", "paimpol", "dinan"],
  },

  guingamp: {
    slug: "diagnostic-immobilier-guingamp",
    btnName: "Diagnostic immobilier Guingamp",
    nom: "Guingamp",
    codePostal: "22200",
    metaTitle: "Diagnostic immobilier Guingamp (22200) – DPE, plomb, amiante | Armorik Diagnostics",
    metaDescription:
      "Diagnostics immobiliers à Guingamp, Ploumagoar, Pabu et Grâces : DPE, audit énergétique, plomb, amiante, électricité, gaz. Diagnostiqueuse certifiée. Devis gratuit.",
    chapeau: [
      "Vous vendez une maison de ville dans le centre de Guingamp, un pavillon à Ploumagoar ou une longère dans la campagne voisine ? Armorik Diagnostics réalise tous vos diagnostics immobiliers obligatoires.",
      "Nous intervenons depuis Louannec sur Guingamp et les communes de son agglomération, pour les ventes comme pour les locations.",
    ],
    sections: [
      {
        titre: "Un centre ancien où le plomb est fréquent",
        paragraphes: [
          "Autour de la basilique Notre-Dame-de-Bon-Secours et de la place du Centre, maisons en granit et façades à pans de bois se succèdent. Ces logements sont antérieurs à 1949 : le constat plomb (CREP) y est obligatoire, pour vendre comme pour louer.",
          "Beaucoup ont été divisés en appartements. S'ils sont en copropriété, chaque lot vendu doit faire l'objet d'un mesurage loi Carrez.",
        ],
      },
      {
        titre: "Maisons de campagne : attention à l'audit énergétique",
        paragraphes: [
          "Autour de Guingamp, longères et maisons en pierre peu isolées peuvent obtenir un DPE E, F ou G. Dans ce cas, un audit énergétique est obligatoire pour vendre. Mieux vaut le prévoir dès la mise en vente que de le découvrir une fois l'acheteur trouvé.",
          "Pensez aussi aux dépendances : hangars et appentis en fibrociment sont courants et entrent en compte dans le repérage amiante.",
        ],
      },
    ],
    diagnosticsLocaux: [
      { nom: "Plomb (CREP)", texte: "Pour tous les logements d'avant 1949, nombreux dans le centre historique." },
      { nom: "Audit énergétique", texte: "Obligatoire pour vendre une maison classée E, F ou G." },
      { nom: "DPE", texte: "Obligatoire en vente et en location, valable 10 ans." },
      { nom: "Amiante", texte: "Maison et dépendances, si le permis de construire est antérieur à juillet 1997." },
      { nom: "État parasitaire", texte: "Conseillé pour les maisons en pierre, charpentes et planchers anciens." },
      { nom: "Électricité & Gaz", texte: "Pour les installations de plus de 15 ans." },
    ],
    faq: [
      {
        question: "Quels diagnostics pour vendre une longère près de Guingamp ?",
        answer:
          "Le plus souvent : DPE, plomb, amiante, électricité, état des risques, gaz si le logement est équipé, et audit énergétique si le DPE est classé E, F ou G. Un état parasitaire est également conseillé.",
      },
      {
        question: "Et si la maison n'est pas raccordée au tout-à-l'égout ?",
        answer:
          "Un contrôle de l'assainissement non collectif est alors nécessaire pour vendre. Il est réalisé par le service public compétent (SPANC), et non par le diagnostiqueur : contactez-le tôt, car il s'ajoute à nos diagnostics.",
      },
      {
        question: "Intervenez-vous dans les communes autour de Guingamp ?",
        answer: "Oui : Ploumagoar, Pabu, Grâces, Saint-Agathon, Plouisy, Bégard et plus largement toutes les Côtes-d'Armor.",
      },
    ],
    communesVoisines: ["Ploumagoar", "Pabu", "Grâces", "Saint-Agathon", "Plouisy"],
    geo: { latitude: 48.562, longitude: -3.151 },
    autresVilles: ["lannion", "paimpol", "saint-brieuc"],
  },

  paimpol: {
    slug: "diagnostic-immobilier-paimpol",
    btnName: "Diagnostic immobilier Paimpol",
    nom: "Paimpol",
    codePostal: "22500",
    metaTitle: "Diagnostic immobilier Paimpol (22500) – DPE, amiante, plomb | Armorik Diagnostics",
    metaDescription:
      "Diagnostics immobiliers à Paimpol, Ploubazlanec et alentours : DPE, plomb, amiante, état parasitaire, loi Carrez. Diagnostiqueuse certifiée. Devis gratuit.",
    chapeau: [
      "Maison de pêcheur, demeure d'armateur près du port ou pavillon à Kérity : Armorik Diagnostics réalise vos diagnostics immobiliers à Paimpol et dans les communes du Goëlo.",
      "Propriétaire à distance ? Nous organisons l'accès avec votre agence, votre notaire ou un proche, et vous recevez les rapports par email.",
    ],
    sections: [
      {
        titre: "Le bâti du port : pierre, bois et humidité",
        paragraphes: [
          "L'histoire de la pêche à Islande a laissé à Paimpol un centre ancien dense, autour de la place du Martray et des quais. Pour ces maisons d'avant 1949, le constat plomb est obligatoire.",
          "L'air marin et l'occupation saisonnière favorisent l'humidité. Un état parasitaire est donc conseillé pour contrôler charpentes, planchers et boiseries avant une vente.",
        ],
      },
      {
        titre: "Vendre un bien en bord de mer",
        paragraphes: [
          "De Ploubazlanec à Plouézec, l'état des risques mérite une attention particulière : selon l'emplacement, il peut mentionner la submersion marine ou le recul du trait de côte. Il doit être remis dès la première visite et dater de moins de 6 mois à la signature.",
          "Pour les maisons de vacances peu isolées, le DPE peut aussi réserver des surprises : en classe E, F ou G, un audit énergétique complète le dossier de vente.",
        ],
      },
    ],
    diagnosticsLocaux: [
      { nom: "État parasitaire", texte: "Conseillé dans les maisons anciennes et les résidences fermées une partie de l'année." },
      { nom: "Plomb (CREP)", texte: "Pour les logements d'avant 1949 du centre et du port." },
      { nom: "État des risques", texte: "À remettre dès la première visite, avec une attention particulière sur le littoral." },
      { nom: "DPE", texte: "Obligatoire en vente et en location, résidences secondaires comprises pour la vente." },
      { nom: "Amiante", texte: "Pour la vente des biens dont le permis de construire est antérieur à juillet 1997." },
      { nom: "Loi Carrez", texte: "Pour la vente des appartements en copropriété." },
    ],
    faq: [
      {
        question: "Je vends une résidence secondaire à Paimpol sans être sur place, est-ce possible ?",
        answer:
          "Oui. Nous convenons d'un accès avec votre agence, votre notaire ou une personne de confiance, puis nous vous envoyons les rapports par email. Pensez à laisser l'électricité et le gaz ouverts.",
      },
      {
        question: "La recherche de mérule est-elle obligatoire à Paimpol ?",
        answer:
          "Paimpol ne figure pas parmi les quatre communes des Côtes-d'Armor sous arrêté mérule (Lannion, Perros-Guirec, Saint-Brieuc et Saint-Quay-Portrieux). L'état parasitaire y reste conseillé, et souvent demandé par les notaires.",
      },
      {
        question: "Intervenez-vous à Ploubazlanec et Pleubian ?",
        answer: "Oui, comme à Plouézec, Pleudaniel, Lézardrieux et dans toutes les Côtes-d'Armor.",
      },
    ],
    communesVoisines: ["Ploubazlanec", "Plouézec", "Lézardrieux", "Pleudaniel", "Pleubian"],
    geo: { latitude: 48.779, longitude: -3.047 },
    autresVilles: ["perros-guirec", "guingamp", "saint-brieuc"],
  },

  dinan: {
    slug: "diagnostic-immobilier-dinan",
    btnName: "Diagnostic immobilier Dinan",
    nom: "Dinan",
    codePostal: "22100",
    metaTitle: "Diagnostic immobilier Dinan (22100) – DPE, plomb, loi Carrez | Armorik Diagnostics",
    metaDescription:
      "Diagnostics immobiliers à Dinan, Léhon, Lanvallay et Quévert : DPE, plomb, loi Carrez, amiante, électricité, gaz. Diagnostiqueuse certifiée. Devis gratuit.",
    chapeau: [
      "Appartement dans une maison à pans de bois, maison en pierre à Léhon ou pavillon à Quévert : Armorik Diagnostics réalise vos diagnostics immobiliers à Dinan et aux alentours.",
      "Tous les contrôles sont regroupés en une visite, et le devis vous indique précisément ce qui est obligatoire pour votre bien.",
    ],
    sections: [
      {
        titre: "Vendre ou louer dans la cité médiévale",
        paragraphes: [
          "À l'intérieur des remparts, de la place des Merciers à la rue du Jerzual, le bâti est très ancien. Le constat plomb y est obligatoire, et le mesurage loi Carrez demande de la rigueur : murs irréguliers, combles aménagés et faibles hauteurs sous plafond modifient vite la surface retenue.",
          "Attention également aux règles énergétiques : seuls les monuments historiques classés ou inscrits échappent au DPE. Un logement simplement situé dans le centre historique y reste soumis.",
        ],
      },
      {
        titre: "Autour de Dinan, des biens plus récents",
        paragraphes: [
          "À Quévert, Lanvallay ou Taden, les pavillons construits avant juillet 1997 nécessitent un repérage amiante avant la vente. Les installations électriques et de gaz de plus de 15 ans doivent aussi être contrôlées.",
        ],
      },
    ],
    diagnosticsLocaux: [
      { nom: "Loi Carrez", texte: "Pour la vente des appartements en copropriété, souvent complexes à mesurer dans le centre ancien." },
      { nom: "Plomb (CREP)", texte: "Obligatoire pour les logements d'avant 1949, en vente comme en location." },
      { nom: "DPE", texte: "Obligatoire en vente et en location, y compris dans le centre historique." },
      { nom: "Amiante", texte: "Pour la vente des biens dont le permis de construire est antérieur à juillet 1997." },
      { nom: "Électricité & Gaz", texte: "Pour les installations de plus de 15 ans." },
      { nom: "État parasitaire", texte: "Conseillé pour les maisons à pans de bois et les charpentes anciennes." },
    ],
    faq: [
      {
        question: "Mon appartement est dans le centre historique de Dinan, ai-je besoin d'un DPE ?",
        answer:
          "Oui, sauf si l'immeuble lui-même est classé ou inscrit aux monuments historiques. Être situé à proximité d'un monument ne suffit pas à être dispensé.",
      },
      {
        question: "Les surfaces sous combles comptent-elles en loi Carrez ?",
        answer: "Seules les parties d'au moins 1,80 m de hauteur sont comptées. C'est un point important pour les logements sous les toits du centre ancien.",
      },
      {
        question: "Intervenez-vous à Dinan depuis Louannec ?",
        answer: "Oui, nous couvrons toutes les Côtes-d'Armor. Contactez-nous le plus tôt possible pour organiser la visite.",
      },
    ],
    communesVoisines: ["Quévert", "Lanvallay", "Taden", "Trélivan"],
    geo: { latitude: 48.454, longitude: -2.049 },
    autresVilles: ["saint-brieuc", "guingamp"],
  },
};

const BASE_URL = "https://armorik-diagnostics.fr";

export function getVilleMetadata(cle: string): Metadata {
  const ville = villes[cle];
  const url = `${BASE_URL}/${ville.slug}`;
  return {
    title: ville.metaTitle,
    description: ville.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: ville.metaTitle,
      description: ville.metaDescription,
      url,
      siteName: "Armorik Diagnostics",
      locale: "fr_FR",
      type: "website",
      images: [{ url: "/assets/img/logo1.png" }],
    },
  };
}
