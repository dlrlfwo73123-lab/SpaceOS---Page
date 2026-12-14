import { Arrow } from '../ui/Arrow';
import { exploreHref } from '../lib/links';

export const CtaSection = () => (
  <section aria-labelledby="cta-title" className="relative overflow-hidden bg-accent py-[var(--section-y-md)]">
    <svg aria-hidden="true" className="pointer-events-none absolute -right-28 top-1/2 hidden h-[130%] -translate-y-1/2 lg:block xl:right-0" viewBox="0 0 400 400">
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={40} y={20 + i * 42} width={320} height={30} fill="none" stroke="#1D3B31" strokeOpacity={i === 4 ? 1 : 0.18} strokeWidth={i === 4 ? 2 : 1} />
      ))}
      <rect x={40} y={188} width={320} height={30} fill="#1D3B31" fillOpacity={0.08} />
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
