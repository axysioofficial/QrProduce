"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

const BANNER_WIDTH = 468;
const BANNER_HEIGHT = 60;
const BANNER_KEY = "7dcdd76e10ec52fcf649236fe6964408";
const BANNER_SCRIPT_SRC = "https://bicea.org/22/7dcdd76e10ec52fcf649236fe6964408";

const BANNER_SRC_DOC = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '${BANNER_KEY}',
    'format' : 'iframe',
    'height' : ${BANNER_HEIGHT},
    'width' : ${BANNER_WIDTH},
    'params' : {}
  };
</script>
<script data-cfasync="false" src="${BANNER_SCRIPT_SRC}"></script>
</body>
</html>`;

interface AdBanner468Props {
  className?: string;
}

export const AdBanner468: React.FC<AdBanner468Props> = ({ className = "" }) => {
  const pathname = usePathname();
  const slotRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const node = slotRef.current;
    if (!node) return undefined;

    const updateScale = () => {
      const available = node.clientWidth;
      const nextScale = available > 0 && available < BANNER_WIDTH ? available / BANNER_WIDTH : 1;
      setScale(nextScale);
    };

    updateScale();
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateScale) : null;
    observer ? observer.observe(node) : undefined;
    window.addEventListener("resize", updateScale);

    return () => {
      observer ? observer.disconnect() : undefined;
      window.removeEventListener("resize", updateScale);
    };
  }, [mounted]);

  const reservedHeight = Math.round(BANNER_HEIGHT * scale);

  return (
    <aside
      aria-label="Advertisement"
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="flex flex-col items-center justify-center rounded-2xl border border-brand-border/70 bg-brand-card/60 px-3 py-3">
        <span className="mb-2 text-[10px] font-medium uppercase tracking-widest text-brand-muted">
          Advertisement
        </span>
        <div
          ref={slotRef}
          className="relative flex w-full justify-center overflow-hidden"
          style={{ height: `${reservedHeight}px` }}
        >
          {mounted ? (
            <iframe
              key={pathname}
              title="Sponsored banner advertisement"
              srcDoc={BANNER_SRC_DOC}
              width={BANNER_WIDTH}
              height={BANNER_HEIGHT}
              scrolling="no"
              frameBorder={0}
              style={{
                border: "none",
                overflow: "hidden",
                width: `${BANNER_WIDTH}px`,
                height: `${BANNER_HEIGHT}px`,
                minWidth: `${BANNER_WIDTH}px`,
                transform: scale < 1 ? `scale(${scale})` : undefined,
                transformOrigin: "top center",
              }}
            />
          ) : null}
        </div>
      </div>
    </aside>
  );
};
