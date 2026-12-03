import { ArrowDownToLine, ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";
import type { CatalogueDirectoryEntry } from "@/lib/catalogue-library";
import { Reveal } from "@/components/MotionSystem";

export function CatalogueCard({ catalogue, index = 0 }: { catalogue: CatalogueDirectoryEntry; index?: number }) {
  const available = catalogue.linkStatus === "available" && Boolean(catalogue.previewUrl && catalogue.downloadUrl);
  return <div className="catalogue-card-anchor" id={catalogue.id}>
    <Reveal className="catalogue-card" delay={(index % 3) * 65} as="article">
      <div className="catalogue-card__cover" aria-hidden="true">
        <div className="catalogue-cover-design">
          <div className="catalogue-cover-design__top"><span>BRAND CATALOGUE LIBRARY</span><span>PDF / {String(index + 1).padStart(2, "0")}</span></div>
          <div className="catalogue-cover-design__identity"><span className="catalogue-cover-design__brand">{catalogue.brandName}</span><span className="catalogue-cover-design__rule" /></div>
          <div className="catalogue-cover-design__document"><FileText size={36} strokeWidth={1.1} /><span>PDF DOCUMENT</span></div>
          <div className="catalogue-cover-design__bottom"><span>{catalogue.edition}</span><span>{catalogue.type}</span></div>
        </div>
        <span className="catalogue-card__pdf">PDF</span>
      </div>
      <div className="catalogue-card__info">
        <div className="catalogue-card__eyebrow"><span>{catalogue.brandName}</span><span className={`catalogue-status${available ? "" : " catalogue-status--pending"}`}>{available ? "DRIVE LINK" : "LINK PENDING"}</span></div>
        <h3>{catalogue.title}</h3>
        <div className="catalogue-card__metadata"><span>{catalogue.edition}</span><span>{catalogue.type}</span></div>
        {available ? <p className="catalogue-card__note">Preview opens in a new tab. PDF access and download are provided by Google Drive.</p> : <p className="catalogue-card__note catalogue-card__note--pending">The QR rescan link has not been supplied yet. Contact us and we can help locate this document.</p>}
        <div className="catalogue-card__actions">
          {available && catalogue.previewUrl && <a className="catalogue-action catalogue-action--preview" href={catalogue.previewUrl} target="_blank" rel="noreferrer" aria-label={`Preview ${catalogue.title} in Google Drive`}><FileText size={15} /> Preview catalogue <ArrowUpRight size={13} /></a>}
          {available && catalogue.downloadUrl && <a className="catalogue-action catalogue-action--download" href={`/api/catalogues/${encodeURIComponent(catalogue.id)}/download`} download={catalogue.downloadFileName} aria-label={`Download ${catalogue.title} PDF`}><ArrowDownToLine size={15} /> Download PDF</a>}
          {!available && <Link className="catalogue-action catalogue-action--request" href={`/contact?interest=${encodeURIComponent(catalogue.title)}`}>Request this catalogue <ArrowUpRight size={14} /></Link>}
        </div>
      </div>
    </Reveal>
  </div>;
}
