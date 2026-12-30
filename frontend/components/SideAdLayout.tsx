"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

const NATIVE_CONTAINER_ID = "container-ed2b6d9ece8b26cdc3c8b4e5eee8b7bd";
const NATIVE_SCRIPT_SRC = "https://bicea.org/21/ed2b6d9ece8b26cdc3c8b4e5eee8b7bd";

const SIDE_AD_SRC_DOC = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    overflow: hidden;
    background: transparent;
  }
</style>
</head>
<body>
<script async fetchpriority="high" data-cfasync="false" src="${NATIVE_SCRIPT_SRC}"></script>
<div id="${NATIVE_CONTAINER_ID}"></div>
</body>
</html>`;

interface SideAdRailProps {
  side: "left" | "right";
}

const SideAdRail: React.FC<SideAdRailProps> = ({ side }) => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <aside
      aria-label={side === "left" ? "Left sidebar advertisement" : "Right sidebar advertisement"}
      className={`hidden shrink-0 xl:block xl:w-[144px] 2xl:w-[180px] ${
        side === "left" ? "pl-3 pt-6" : "pr-3 pt-6"
      }`}
    >
      <div className="sticky top-20 flex flex-col items-center rounded-2xl border border-brand-border/70 bg-brand-card/60 p-2">
        <span className="mb-2 text-[9px] font-medium uppercase tracking-widest text-brand-muted">
          Advertisement
        </span>
        <div className="min-h-[260px] w-full overflow-hidden rounded-xl">
          {mounted ? (
            <iframe
              key={`${side}-${pathname}`}
              title={side === "left" ? "Left sponsored advertisement" : "Right sponsored advertisement"}
              srcDoc={SIDE_AD_SRC_DOC}
              scrolling="no"
              frameBorder={0}
              className="h-[520px] w-full border-0 bg-transparent"
            />
          ) : null}
        </div>
      </div>
    </aside>
  );
};

interface SideAdLayoutProps {
  children: React.ReactNode;
}

export const SideAdLayout: React.FC<SideAdLayoutProps> = ({ children }) => (
  <div className="flex w-full flex-1 items-stretch">
    <SideAdRail side="left" />
    <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    <SideAdRail side="right" />
  </div>
);
