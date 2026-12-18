// Français — langue par défaut. Proteri vient de « Protéger le Riz ».
const fr = {
  meta: {
    title: "Proteri — Protège votre riz. Grâce au soleil.",
    description:
      "Proteri protège les récoltes de riz contre les oiseaux grâce à un service solaire, automatique et sans danger pour les oiseaux. Pour les riziculteurs et les coopératives des marais du Rwanda.",
  },
  nav: {
    home: "Produit",
    pricing: "Tarifs",
    about: "À propos",
    join: "Inscrire mon ikibaya",
    open: "Ouvrir le menu",
    close: "Fermer le menu",
    language: "Langue",
  },
  hero: {
    title: "Protège votre riz.\nGrâce au soleil.",
    lead: "La protection automatique et sans danger contre les oiseaux, pour les riziculteurs.",
    cta: "Inscrire mon ikibaya",
    more: "Voir comment ça marche",
  },
  marquee: ["Énergie solaire", "Sans danger", "Détection de mouvement", "Toujours différent", "Entretien inclus", "Conçu pour les ibibaya"],
  story: {
    eyebrow: "Comment il protège",
    aria: "Comment Proteri protège votre champ",
    phases: [
      { title: "Le son.", text: "Des cris que les oiseaux craignent. Jamais deux fois pareils." },
      { title: "La lumière.", text: "Des flashs vifs, signes de danger." },
      { title: "Le mouvement.", text: "Des rubans réfléchissants qui ne restent jamais immobiles." },
    ],
  },
  features: {
    title: "Conçu pour fonctionner. Tout simplement.",
    solar: { t: "Énergie solaire.", p: "Pas de câbles. Pas de carburant. Pas de facture." },
    safe: { t: "Sans danger.", p: "Il fait fuir les oiseaux. Sans jamais les blesser." },
    sensor: { t: "Capteur intelligent.", p: "Il s'active quand les oiseaux arrivent." },
    change: { t: "Toujours différent.", p: "Les oiseaux ne s'y habituent jamais." },
    forget: { t: "Installez et oubliez.", p: "Nous installons, vérifions et réparons." },
  },
  value: {
    title: "Moins cher qu'un garde.\nEt plus efficace.",
    lead: "Un seul tarif mensuel. Installation et entretien inclus.",
    guard: "Garde humain",
    rows: [
      { guard: "Quelques heures par jour", proteri: "Toute la journée" },
      { guard: "Prend des jours de congé", proteri: "Jamais absent" },
      { guard: "Un salaire mensuel complet", proteri: "Un tarif mensuel réduit" },
      { guard: "Les oiseaux s'y habituent", proteri: "Change sans cesse" },
    ],
    cta: "Voir les tarifs",
  },
  steps: {
    title: "Trois étapes.\nZéro effort.",
    items: [
      { t: "Nous visitons.", p: "Gratuit. Nous étudions votre champ." },
      { t: "Nous installons.", p: "Des unités solaires, sans câbles." },
      { t: "Vous êtes tranquille.", p: "Nous assurons le fonctionnement." },
    ],
  },
  audience: [
    { t: "Pour les agriculteurs.", p: "Vos journées libérées. Votre récolte protégée." },
    { t: "Pour les coopératives.", p: "Un seul contrat pour tout l'ikibaya." },
  ],
  faq: {
    title: "Questions.",
    items: [
      { q: "Est-ce que ça blesse les oiseaux ?", a: "Non. Seulement du son, de la lumière et du mouvement. Pas de filets, de pièges ni de poison." },
      { q: "Faut-il de l'électricité ?", a: "Non. Chaque unité fonctionne avec son propre panneau solaire et sa batterie." },
      { q: "Les oiseaux vont-ils s'y habituer ?", a: "Proteri change sans cesse de sons et de rythmes, pour que le champ ne paraisse jamais sûr." },
      { q: "Combien ça coûte ?", a: "Moins cher par mois qu'un garde. Nous établissons un devis après une visite gratuite, selon la taille de votre champ." },
    ],
  },
  cta: {
    title: "Protégez votre\nprochaine récolte.",
    lead: "Laissez votre numéro. Nous vous rappelons.",
    phone: "Votre numéro de téléphone",
    submit: "Me rappeler",
    invalid: "Entrez un numéro valide.",
    opening: "Ouverture de WhatsApp…",
    join: "Ou inscrivez votre ikibaya",
    message: "Bonjour Proteri, merci de me rappeler au :",
  },
  contact: { call: "Appeler", whatsapp: "WhatsApp", email: "E-mail" },
  footer: { tagline: "Protège votre riz. Grâce au soleil.", rights: "Tous droits réservés." },

  pricing: {
    metaTitle: "Tarifs",
    eyebrow: "Tarifs",
    title: "Un prix simple.\nPar mois.",
    lead: "Payez seulement les mois où votre riz doit être protégé.",
    quote: "Sur devis",
    perMonth: "/ mois",
    from: "À partir de",
    plans: [
      {
        id: "farmer",
        name: "Ipariseri",
        for: "Pour une parcelle familiale",
        items: ["Unités adaptées à votre parcelle", "Installation et retrait", "Entretien et réparations", "Payez seulement en saison"],
        cta: "Commencer",
      },
      {
        id: "cooperative",
        name: "Ikibaya",
        for: "Pour une coopérative ou un marais entier",
        items: ["Un réseau d'unités sur tout le marais", "Un contrat, une facture", "Un technicien dédié", "Rapport de saison"],
        cta: "Inscrire notre ikibaya",
      },
    ],
    popular: "Pour les coopératives",
    includedTitle: "Toujours inclus.",
    included: ["Visite gratuite", "Installation", "Entretien", "Réparations", "Retrait après la récolte", "Assistance par téléphone"],
    vsTitle: "Comparé à un garde.",
    vsText: "Un garde est payé chaque mois, présent ou non. Proteri protège toute la journée, chaque jour, pour moins cher.",
    day: {
      label: "Une journée type dans le champ",
      ticks: ["6 h", "9 h", "12 h", "15 h", "18 h"],
      gap: "Les oiseaux mangent",
    },
    faq: [
      { q: "Comment le prix est-il calculé ?", a: "Selon la taille du champ et le nombre d'unités nécessaires. Nous le confirmons lors de la visite gratuite." },
      { q: "Dois-je payer toute l'année ?", a: "Non. Vous payez uniquement pendant la saison où votre riz doit être protégé." },
      { q: "Y a-t-il des frais cachés ?", a: "Non. Installation, entretien, réparations et retrait sont inclus." },
    ],
  },

  about: {
    metaTitle: "À propos",
    eyebrow: "À propos",
    title: "Protéger le Riz.",
    lead: "C'est notre nom. Et notre mission.",
    nameTitle: "D'où vient Proteri ?",
    nameText: "Proteri vient de « Protéger le Riz ». Une seule idée, en un seul mot.",
    missionTitle: "Notre mission.",
    mission:
      "Chaque saison, des familles passent leurs journées à chasser les oiseaux de leurs rizières. Nous voulons leur rendre ce temps, et protéger leur récolte mieux qu'un garde ne le pourrait.",
    valuesTitle: "Ce qui nous guide.",
    values: [
      { t: "Le soleil.", p: "Une énergie propre, gratuite et disponible dans chaque marais." },
      { t: "Le respect.", p: "Aucun oiseau n'est blessé. Nous les éloignons, c'est tout." },
      { t: "La simplicité.", p: "Un service, pas un appareil compliqué. Nous nous occupons de tout." },
      { t: "Le terrain.", p: "Conçu pour les ibibaya du Rwanda et les gens qui y travaillent." },
    ],
    cta: "Inscrire mon ikibaya",
  },

  join: {
    metaTitle: "Inscrire mon ikibaya",
    eyebrow: "Inscription",
    title: "Inscrivez votre\nikibaya ou ipariseri.",
    lead: "Trois questions. Nous vous rappelons pour une visite gratuite.",
    step: "Étape",
    of: "sur",
    back: "Retour",
    next: "Continuer",
    who: {
      title: "Vous êtes…",
      farmer: { t: "Agriculteur", p: "Une ou plusieurs ipariseri" },
      coop: { t: "Coopérative", p: "Un ikibaya entier" },
    },
    field: {
      title: "Votre champ.",
      marsh: "Nom de l'ikibaya",
      district: "District",
      districtPick: "Choisir un district",
      size: "Taille",
      sizeUnit: { ares: "ares", ha: "hectares", plots: "ipariseri" },
    },
    you: {
      title: "Vos coordonnées.",
      name: "Votre nom",
      phone: "Numéro de téléphone",
      coop: "Nom de la coopérative",
    },
    review: {
      title: "Tout est prêt.",
      lead: "Envoyez votre inscription. Nous vous appelons sous peu.",
      whatsapp: "Envoyer sur WhatsApp",
      email: "Envoyer par e-mail",
    },
    done: { title: "Merci !", text: "Votre message est prêt à être envoyé. Nous vous rappelons très vite.", again: "Nouvelle inscription" },
    errors: { required: "Ce champ est requis.", phone: "Entrez un numéro valide." },
    message: { intro: "Bonjour Proteri, je souhaite inscrire mon champ.", who: "Profil", name: "Nom", coop: "Coopérative", phone: "Téléphone", marsh: "Ikibaya", district: "District", size: "Taille" },
    subject: "Inscription Proteri",
  },
};

export default fr;
