import { redirect } from "next/navigation";
import { isAdminSession } from "@/lib/auth";
import { AdminPanel } from "@/components/AdminPanel";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!await isAdminSession()) redirect("/admin/login");
  return <main id="main-content"><AdminPanel /></main>;
}
