import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Wholesale Catalogue",
  description: "View the four-page KH Wholesale catalogue PDF.",
};

export default function BrandsPage(): never {
  redirect("/catalogues#catalogue-pdf");
}
