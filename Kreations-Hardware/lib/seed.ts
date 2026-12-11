import type { SiteContent } from "@/lib/types";

/** Product, brand and catalogue entries are intentionally empty; the active catalogue is the supplied PDF. */
export const seedContent: SiteContent = {
  categories: [],
  brands: [],
  products: [],
  catalogues: [],
  settings: {
    legalName: "",
    tagline: "Create A Modern Look For Your Home.",
    homepageIntroduction: "A considered selection for the spaces we touch, move through and make our own.",
    aboutIntroduction: "We share the current wholesale catalogue source and welcome project enquiries.",
    email: "Kreationshardwaresupport@gmail.com",
    phone: "",
    whatsappNumber: "",
    address: "",
    socialLinks: [],
  },
};
