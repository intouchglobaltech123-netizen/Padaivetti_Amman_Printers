"use client";

import type { ReactNode } from "react";
import { BROWSE_CATEGORY_EVENT } from "./Products";

/** Jumps to the product catalogue showing one category ("all" for everything). */
export function BrowseLink({ category, className, children }: { category: string; className?: string; children: ReactNode }) {
  return (
    <a
      href="#products"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent<string>(BROWSE_CATEGORY_EVENT, { detail: category }));
      }}
    >
      {children}
    </a>
  );
}
