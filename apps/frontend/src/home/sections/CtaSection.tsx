import { Arrow } from '../ui/Arrow';
import { exploreHref } from '../lib/links';

export const CtaSection = () => (
  <section aria-labelledby="cta-title" className="relative overflow-hidden bg-accent py-[var(--section-y-md)]">
    <svg aria-hidden="true" className="pointer-events-none absolute right-[4%] top-1/2 hidden h-[118%] -translate-y-1/2 xl:block" viewBox="0 0 360 440">
      {Array.from({ length: 8 }, (_, i) => {
        const floor = 8 - i;
        const active = floor === 4;
        return (
          <g key={floor}>
            <rect x={0} y={i * 54} width={360} height={46} fill="#1D3B31" fillOpacity={active ? 1 : 0.07} />
            <text x={16} y={i * 54 + 28} fill={active ? '#C9F36A' : '#1D3B31'} fillOpacity={active ? 1 : 0.45} style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500 }}>
              {floor}F
            </text>
            {active && (
              <text x={344} y={i * 54 + 28} textAnchor="end" fill="#C9F36A" style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500 }}>
                38평 · 입점 검토
              </text>
            )}
          </g>
        );
      })}
    </svg>
    <div className="container-page relative">
      <p className="t-label text-primary">Start with your location</p>
      <h2 id="cta-title" className="mt-6 text-[clamp(40px,6.4vw,88px)] font-[720] leading-[1.06] tracking-[-0.05em] text-ink">
        내 업종으로 서울을
        <br />
        다시 읽어 보세요
      </h2>
      <div className="mt-12 flex flex-wrap items-center gap-3">
        <a href={exploreHref()} className="btn btn-ink">
          상권 탐색 시작 <Arrow />
        </a>
        <a href="#cost" className="btn border border-ink/30 text-ink hover:border-ink">
          비용부터 계산하기
        </a>
      </div>
      <p className="mt-8 text-[14px] text-ink/70">시범 운영 중 · 가입 없이 사용 · 결제 없음</p>
    </div>
  </section>
);
