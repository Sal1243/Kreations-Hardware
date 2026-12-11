import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return <main id="main-content" className="not-found"><div className="not-found__grid" /><div className="not-found__inner"><span className="not-found__code">404 · NOT FOUND</span><h1>That detail<br /><em>isn’t here.</em></h1><p>The page may have moved, or the information has not been published yet.</p><div><Link className="button button--dark" href="/"><ArrowLeft size={15} /> Return home</Link><Link className="text-link" href="/contact">Ask our team <ArrowUpRight size={15} /></Link></div></div></main>;
}
