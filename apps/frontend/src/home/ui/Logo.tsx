type LogoProps = { tone?: 'dark' | 'light'; className?: string };

/* 심볼: 층을 쌓은 건물 단면 — 가운데 한 층(라임)이 '찾은 자리' */
export const LogoMark = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
    <rect width="28" height="28" rx="6" fill="#1D3B31" />
    <rect x="7" y="6.5" width="14" height="3" rx="0.5" fill="#F7F8F4" opacity="0.55" />
    <rect x="7" y="12.5" width="14" height="3" rx="0.5" fill="#C9F36A" />
    <rect x="7" y="18.5" width="14" height="3" rx="0.5" fill="#F7F8F4" opacity="0.55" />
  </svg>
);

export const Logo = ({ tone = 'dark', className = '' }: LogoProps) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <LogoMark />
    <span
      className={`text-[19px] font-[720] tracking-[-0.04em] ${tone === 'dark' ? 'text-ink' : 'text-white'}`}
    >
      PlaceOS
    </span>
  </span>
);
