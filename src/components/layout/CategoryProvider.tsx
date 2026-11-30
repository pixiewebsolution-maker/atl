"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { CategoryNode } from "@/lib/category-data";

const CategoryContext = createContext<CategoryNode[]>([]);

/** The WordPress category tree, for the navbar and footer. */
export const useCategories = () => useContext(CategoryContext);

/**
 * Wraps the whole site. Pages arrive with the category list already in them (`initial`), and it is
 * refreshed once per visit, in case the page was built a while ago or while WordPress was down.
 */
export function CategoryProvider({ initial, children }: { initial: CategoryNode[]; children: React.ReactNode }) {
  const [tree, setTree] = useState(initial);

  useEffect(() => {
    let active = true;
    fetch("/api/menu")
      .then((res) => {
        if (!res.ok) throw new Error(`Menu request failed (${res.status})`);
        return res.json() as Promise<CategoryNode[]>;
      })
      // An empty answer means WordPress couldn't be reached: keep the list we have.
      .then((live) => active && live.length > 0 && setTree(live))
      .catch((error) => console.warn("Category menu could not be refreshed", error));
    return () => {
      active = false;
    };
  }, []);

  return <CategoryContext.Provider value={tree}>{children}</CategoryContext.Provider>;
}
