import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { createWhatsAppHref } from "@/lib/utils";

export function WhatsAppLink({ number, className = "" }: { number?: string; className?: string }) {
  const href = createWhatsAppHref(number);
  if (href) return <a className={className} href={href} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp enquiry <ArrowUpRight size={15} /></a>;
  return <Link className={`${className} whatsapp-pending`} href="/contact"><MessageCircle size={17} /> WhatsApp details to be confirmed <ArrowUpRight size={15} /></Link>;
}
