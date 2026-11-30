"use client";

import RollLink from "@/components/motion/RollLink";
import { useCategories } from "./CategoryProvider";

// The footer's "Products" links: the main WordPress categories.
export default function FooterCategories() {
  const categories = useCategories();
  return (
    <ul className="mt-4 space-y-2.5 text-[15px] text-white/75">
      {categories.map((c) => (
        <li key={c.slug}>
          <RollLink href={`/products?cat=${c.slug}`}>{c.title}</RollLink>
        </li>
      ))}
      <li>
        <RollLink href="/products">All products</RollLink>
      </li>
    </ul>
  );
}
