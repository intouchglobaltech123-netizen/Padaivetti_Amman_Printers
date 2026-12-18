"use client";

import type { ReactNode } from "react";

export const SELECT_SERVICE_EVENT = "pap:select-service";

/** Opens the order form (on the contact page) with the chosen service pre-selected. */
export function EnquireLink({
  service,
  className,
  children,
}: {
  service: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={`/contact?service=${encodeURIComponent(service)}#order`}
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent<string>(SELECT_SERVICE_EVENT, { detail: service }));
      }}
    >
      {children}
    </a>
  );
}
