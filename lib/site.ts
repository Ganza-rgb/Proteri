export const site = {
  name: "Proteri",
  phoneDisplay: "0794 556 595",
  phoneIntl: "+250794556595",
  whatsapp: "250794556595",
  email: "ganzaeliphaz@gmail.com",
};

/** Main pages, in nav order. Labels come from the dictionary (nav.*). */
export const pages = [
  { path: "/", key: "home" },
  { path: "/pricing", key: "pricing" },
  { path: "/about", key: "about" },
] as const;
