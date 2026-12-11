import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <span className={`eyebrow${light ? " eyebrow--light" : ""}`}><i aria-hidden="true" />{children}</span>;
}

export function SectionHeading({ eyebrow, title, text, light = false, className = "" }: { eyebrow: string; title: ReactNode; text?: string; light?: boolean; className?: string }) {
  return <div className={`section-heading${light ? " section-heading--light" : ""} ${className}`}>
    <Eyebrow light={light}>{eyebrow}</Eyebrow>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

export function TextLink({ href, children, light = false, external = false }: { href: string; children: ReactNode; light?: boolean; external?: boolean }) {
  return external
    ? <a className={`text-link${light ? " text-link--light" : ""}`} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={16} /></a>
    : <Link className={`text-link${light ? " text-link--light" : ""}`} href={href}>{children}<ArrowRight size={16} /></Link>;
}
