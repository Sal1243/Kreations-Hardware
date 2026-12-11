import Image from "next/image";
import Link from "next/link";

type BrandMarkSize = "header" | "footer" | "intro";

type BrandMarkProps = {
  inverse?: boolean;
  href?: string;
  priority?: boolean;
  size?: BrandMarkSize;
};

const imageSizes: Record<BrandMarkSize, string> = {
  header: "(max-width: 760px) 128px, 174px",
  footer: "260px",
  intro: "(max-width: 760px) 82vw, 580px",
};

export function BrandMark({ inverse = false, href = "/", priority = false, size = "header" }: BrandMarkProps) {
  return (
    <Link
      className={`brand-mark brand-mark--${size}${inverse ? " brand-mark-inverse" : ""}`}
      href={href}
      aria-label="Kreations Hardware home"
    >
      <Image
        className="brand-mark__image"
        src="/images/kreations-hardware-logo.png"
        alt=""
        width={1800}
        height={780}
        sizes={imageSizes[size]}
        priority={priority}
      />
    </Link>
  );
}
