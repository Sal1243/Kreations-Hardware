import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Brand Marks | Wholesale Catalogue",
  description: "View the original brand artwork in the supplied wholesale catalogue pages.",
};

export default function BrandsPage(): never {
  redirect("/catalogues#brand-logos");
}
