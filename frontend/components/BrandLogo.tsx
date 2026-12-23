import React from "react";

interface BrandLogoProps {
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => (
  <span className="inline-flex items-center gap-2.5 select-none">
    <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary/15 border border-brand-primary/40 shadow-glow">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.8" stroke="#F8FAFC" strokeWidth="2.2" />
        <rect x="5.5" y="5.5" width="2" height="2" rx="0.5" fill="#8B5CF6" />
        <rect x="14" y="3" width="7" height="7" rx="1.8" stroke="#F8FAFC" strokeWidth="2.2" />
        <rect x="16.5" y="5.5" width="2" height="2" rx="0.5" fill="#A78BFA" />
        <rect x="3" y="14" width="7" height="7" rx="1.8" stroke="#F8FAFC" strokeWidth="2.2" />
        <rect x="5.5" y="16.5" width="2" height="2" rx="0.5" fill="#A78BFA" />
        <rect x="14" y="14" width="3" height="3" rx="0.7" fill="#8B5CF6" />
        <rect x="18" y="14" width="3" height="3" rx="0.7" fill="#F8FAFC" />
        <rect x="14" y="18" width="3" height="3" rx="0.7" fill="#F8FAFC" />
        <rect x="18" y="18" width="3" height="3" rx="0.7" fill="#A78BFA" />
      </svg>
    </span>
    {compact ? null : (
      <span className="text-lg font-bold tracking-tight text-brand-text">
        Qr<span className="text-brand-secondary">Produce</span>
      </span>
    )}
  </span>
);
