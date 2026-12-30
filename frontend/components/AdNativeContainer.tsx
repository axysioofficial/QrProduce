"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useRef } from "react";

const NATIVE_CONTAINER_ID = "container-ed2b6d9ece8b26cdc3c8b4e5eee8b7bd";
const NATIVE_SCRIPT_SRC = "https://bicea.org/21/ed2b6d9ece8b26cdc3c8b4e5eee8b7bd";

interface AdNativeContainerProps {
  className?: string;
}

export const AdNativeContainer: React.FC<AdNativeContainerProps> = ({ className = "" }) => {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return undefined;

    wrapper.innerHTML = "";

    const container = document.createElement("div");
    container.id = NATIVE_CONTAINER_ID;

    const script = document.createElement("script");
    script.async = true;
    script.src = NATIVE_SCRIPT_SRC;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");

    wrapper.appendChild(script);
    wrapper.appendChild(container);

    return () => {
      wrapper.innerHTML = "";
    };
  }, [pathname]);

  return (
    <aside
      aria-label="Advertisement"
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="rounded-2xl border border-brand-border/70 bg-brand-card/60 px-3 py-3 sm:px-4">
        <span className="mb-2 block text-center text-[10px] font-medium uppercase tracking-widest text-brand-muted">
          Advertisement
        </span>
        <div
          ref={wrapperRef}
          className="min-h-[60px] w-full overflow-hidden text-center"
        />
      </div>
    </aside>
  );
};
