import type { Dict } from "../i18n";

// English
const en: Dict = {
  meta: {
    title: "Proteri — Guards your rice. Powered by the sun.",
    description:
      "Proteri protects rice harvests from birds with a solar-powered, automated and non-lethal service. For rice farmers and cooperatives in Rwanda's marshlands.",
  },
  nav: {
    home: "Product",
    pricing: "Pricing",
    about: "About",
    join: "Register my ikibaya",
    open: "Open menu",
    close: "Close menu",
    language: "Language",
  },
  hero: {
    title: "Guards your rice.\nPowered by the sun.",
    lead: "Automated, non-lethal bird protection for rice farmers.",
    cta: "Register my ikibaya",
    more: "See how it works",
  },
  marquee: ["Solar powered", "Non-lethal", "Motion sensing", "Always changing", "Fully maintained", "Built for the ibibaya"],
  story: {
    eyebrow: "How it protects",
    aria: "How Proteri protects your field",
    phases: [
      { title: "Sound.", text: "Calls birds fear. Never the same twice." },
      { title: "Light.", text: "Bright flashes they read as danger." },
      { title: "Motion.", text: "Reflective ribbons that never sit still." },
    ],
  },
  features: {
    title: "Built to just work.",
    solar: { t: "Solar powered.", p: "No cables. No fuel. No bills." },
    safe: { t: "Non-lethal.", p: "Scares birds. Never harms them." },
    sensor: { t: "Smart sensor.", p: "Wakes up when birds arrive." },
    change: { t: "Always changing.", p: "Birds never get used to it." },
    forget: { t: "Set and forget.", p: "We install, check and repair." },
  },
  value: {
    title: "Cheaper than a guard.\nBetter, too.",
    lead: "One monthly fee. Installation and upkeep included.",
    guard: "Human guard",
    rows: [
      { guard: "Some hours of the day", proteri: "Every daylight hour" },
      { guard: "Takes days off", proteri: "Never misses a day" },
      { guard: "A full monthly wage", proteri: "A lower monthly fee" },
      { guard: "Birds get used to it", proteri: "Keeps changing" },
    ],
    cta: "See pricing",
  },
  steps: {
    title: "Three steps.\nZero effort.",
    items: [
      { t: "We visit.", p: "Free. We check your field." },
      { t: "We install.", p: "Solar units, no wiring." },
      { t: "You relax.", p: "We keep it running." },
    ],
  },
  audience: [
    { t: "For farmers.", p: "Your days back. Your harvest safe." },
    { t: "For cooperatives.", p: "One contract for the whole ikibaya." },
  ],
  faq: {
    title: "Questions.",
    items: [
      { q: "Does it hurt the birds?", a: "No. Only sound, light and movement. No nets, traps or poison." },
      { q: "Do I need electricity?", a: "No. Each unit runs on its own solar panel and battery." },
      { q: "Won't birds get used to it?", a: "Proteri keeps changing its sounds and patterns, so the field never feels safe." },
      { q: "How much does it cost?", a: "Less per month than a human guard. We quote after a free site visit, based on your field size." },
    ],
  },
  cta: {
    title: "Protect your\nnext harvest.",
    lead: "Leave your number. We'll call you back.",
    phone: "Your phone number",
    submit: "Call me back",
    invalid: "Enter a valid number.",
    opening: "Opening WhatsApp…",
    join: "Or register your ikibaya",
    message: "Hello Proteri, please call me back on:",
  },
  contact: { call: "Call", whatsapp: "WhatsApp", email: "Email" },
  footer: { tagline: "Guards your rice. Powered by the sun.", rights: "All rights reserved." },

  pricing: {
    metaTitle: "Pricing",
    eyebrow: "Pricing",
    title: "One simple price.\nPer month.",
    lead: "Pay only for the months your rice needs protecting.",
    quote: "On quote",
    perMonth: "/ month",
    from: "From",
    plans: [
      {
        id: "farmer",
        name: "Ipariseri",
        for: "For one family plot",
        items: ["Units sized to your plot", "Installation and removal", "Upkeep and repairs", "Pay only in season"],
        cta: "Get started",
      },
      {
        id: "cooperative",
        name: "Ikibaya",
        for: "For a cooperative or a whole marshland",
        items: ["A network of units across the marsh", "One contract, one bill", "A dedicated technician", "Season report"],
        cta: "Register our ikibaya",
      },
    ],
    popular: "For cooperatives",
    includedTitle: "Always included.",
    included: ["Free site visit", "Installation", "Upkeep", "Repairs", "Removal after harvest", "Phone support"],
    vsTitle: "Compared with a guard.",
    vsText: "A guard is paid every month, there or not. Proteri protects all day, every day, for less.",
    day: {
      label: "A typical day in the field",
      ticks: ["6 am", "9 am", "12 pm", "3 pm", "6 pm"],
      gap: "Birds feed",
    },
    faq: [
      { q: "How is the price set?", a: "By field size and the number of units needed. We confirm it during the free site visit." },
      { q: "Do I pay all year?", a: "No. You only pay during the season your rice needs protecting." },
      { q: "Any hidden fees?", a: "No. Installation, upkeep, repairs and removal are all included." },
    ],
  },

  about: {
    metaTitle: "About",
    eyebrow: "About",
    title: "Protéger le Riz.",
    lead: "French for “protect the rice”. Our name, and our mission.",
    nameTitle: "Where does Proteri come from?",
    nameText: "Proteri comes from « Protéger le Riz », French for “protect the rice”. One idea, one word.",
    missionTitle: "Our mission.",
    mission:
      "Every season, families spend their days chasing birds away from their rice. We want to give them that time back, and protect their harvest better than a guard could.",
    valuesTitle: "What guides us.",
    values: [
      { t: "The sun.", p: "Clean, free energy, available in every marshland." },
      { t: "Respect.", p: "No bird is harmed. We send them away, that's all." },
      { t: "Simplicity.", p: "A service, not a complicated device. We take care of everything." },
      { t: "The field.", p: "Built for Rwanda's ibibaya and the people who work them." },
    ],
    cta: "Register my ikibaya",
  },

  join: {
    metaTitle: "Register my ikibaya",
    eyebrow: "Register",
    title: "Bring in your\nikibaya or ipariseri.",
    lead: "Three questions. We'll call you for a free site visit.",
    step: "Step",
    of: "of",
    back: "Back",
    next: "Continue",
    who: {
      title: "You are…",
      farmer: { t: "Farmer", p: "One or more ipariseri" },
      coop: { t: "Cooperative", p: "A whole ikibaya" },
    },
    field: {
      title: "Your field.",
      marsh: "Ikibaya name",
      district: "District",
      districtPick: "Choose a district",
      size: "Size",
      sizeUnit: { ares: "ares", ha: "hectares", plots: "ipariseri" },
    },
    you: {
      title: "Your details.",
      name: "Your name",
      phone: "Phone number",
      coop: "Cooperative name",
    },
    review: {
      title: "All set.",
      lead: "Send your registration. We'll call you shortly.",
      whatsapp: "Send on WhatsApp",
      email: "Send by email",
    },
    done: { title: "Thank you!", text: "Your message is ready to send. We'll call you back very soon.", again: "New registration" },
    errors: { required: "This field is required.", phone: "Enter a valid number." },
    message: { intro: "Hello Proteri, I'd like to register my field.", who: "Profile", name: "Name", coop: "Cooperative", phone: "Phone", marsh: "Ikibaya", district: "District", size: "Size" },
    subject: "Proteri registration",
  },
};

export default en;
