import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import type { Category } from "@/lib/types";
import { Reveal } from "@/components/MotionSystem";

export function CategoryCard({ category, index = 0 }: { category: Category; index?: number }) {
  return <Reveal className={`category-card category-card--${index % 3}`} delay={(index % 3) * 80} as="article">
    <Link href={`/products/${category.slug}`} className="category-card__link">
      <div className="category-card__image" style={{ backgroundImage: `url('${category.image || "/images/material-study.jpg"}')` }}>
        <span className="category-card__count">0{index + 1} <i /> COLLECTION</span>
        <span className="category-card__image-note">ILLUSTRATIVE ENVIRONMENT</span>
        <span className="category-card__view"><MoveUpRight size={17} /></span>
        <div className="category-card__veil" />
      </div>
      <div className="category-card__body"><div><h3>{category.name}</h3><p>Explore the collection</p></div><ArrowUpRight size={18} /></div>
    </Link>
  </Reveal>;
}
