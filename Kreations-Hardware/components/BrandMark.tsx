import Link from "next/link";

export function BrandMark({ inverse = false, href = "/" }: { inverse?: boolean; href?: string }) {
  return (
    <Link className={`brand-mark${inverse ? " brand-mark-inverse" : ""}`} href={href} aria-label="Kreations Hardware home">
      <span className="brand-mark__symbol" aria-hidden="true"><span>K</span></span>
      <span className="brand-mark__wording">
        <strong>KREATIONS</strong>
        <small>HARDWARE</small>
      </span>
    </Link>
  );
}
