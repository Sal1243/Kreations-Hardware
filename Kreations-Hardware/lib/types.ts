export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
  sortOrder: number;
  published: boolean;
};

export type Brand = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logoUrl?: string;
  websiteUrl?: string;
  published: boolean;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  brandId?: string;
  summary: string;
  description?: string;
  image?: string;
  images: string[];
  specifications: { label: string; value: string }[];
  published: boolean;
};

export type Catalogue = {
  id: string;
  title: string;
  brandId?: string;
  description?: string;
  revision?: string;
  pdfUrl: string;
  coverUrl?: string;
  qrDestinationUrl?: string;
  categoryId?: string;
  published: boolean;
};

export type BusinessSettings = {
  legalName: string;
  tagline: string;
  homepageIntroduction: string;
  aboutIntroduction: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  socialLinks: { label: string; url: string }[];
};

export type SiteContent = {
  categories: Category[];
  brands: Brand[];
  products: Product[];
  catalogues: Catalogue[];
  settings: BusinessSettings;
};

export type EnquiryStatus = "new" | "in-progress" | "responded" | "closed";
export type EnquiryType = "product" | "wholesale" | "quote" | "contact";

export type Enquiry = {
  id: string;
  type: EnquiryType;
  name: string;
  company?: string;
  email: string;
  phone: string;
  product?: string;
  quantity?: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
  source?: string;
};
