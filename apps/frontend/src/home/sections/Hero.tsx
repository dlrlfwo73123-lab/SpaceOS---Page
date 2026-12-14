import { useMemo } from 'react';
import { SeoulMap } from '../viz/SeoulMap';
import { FloorStack } from '../viz/FloorStack';
import { Arrow } from '../ui/Arrow';
import { exploreHref } from '../lib/links';
import { DONG_COUNT, GU_COUNT, METRIC_COUNT, guStats, metricByGu } from '../lib/market';
import { formatNumber } from '../lib/format';

const FEATURED_GU = '11200'; // 성동구

const FACTS = [
  { label: 'Coverage', value: `${GU_COUNT}`, unit: '개 구', note: '서울 전역을 같은 기준으로' },
  { label: 'Districts', value: formatNumber(DONG_COUNT), unit: '개 행정동', note: '동 단위까지 내려가 비교' },
  { label: 'Metrics', value: `${METRIC_COUNT}`, unit: '개 지표', note: '유동인구부터 3년 생존률까지' },
  { label: 'Workflow', value: '3', unit: '단계 검토', note: '탐색 → 비용 → 사업성' },
];

export const Hero = () => {
  const vacancy = useMemo(() => metricByGu('vacancyRate'), []);
  const featured = guStats(FEATURED_GU);

  return (
    <section aria-labelledby="hero-title" className="relative pt-[calc(var(--header-h)+clamp(40px,7vw,96px))]">
      <div className="container-page">
        <div className="grid-12 items-end gap-y-14">
          <div className="col-span-12 lg:col-span-8 xl:col-span-5 xl:pb-6">
            <p className="t-label reveal text-muted">
              <span className="mr-2 inline-block h-2 w-2 translate-y-[-1px] rounded-full bg-accent ring-1 ring-primary" aria-hidden="true" />
              Location Intelligence for Founders
            </p>
            <h1 id="hero-title" className="t-display reveal mt-7" style={{ '--reveal-delay': '60ms' } as React.CSSProperties}>
              좋은 자리는
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">숫자로</span>
                <span aria-hidden="true" className="absolute inset-x-[-0.06em] bottom-[0.08em] z-0 h-[0.34em] bg-accent" />
              </span>{' '}
              먼저
              <br />
              보입니다
            </h1>
            <p className="t-lead reveal mt-8 max-w-[34rem] xl:max-w-[29rem]" style={{ '--reveal-delay': '120ms' } as React.CSSProperties}>
              PlaceOS는 창업자가 입지를 고르고, 입점 비용을 따지고, 사업성을 검증하는 과정을 하나의 작업
              공간에서 이어 줍니다. 계약서에 서명하기 전에 필요한 숫자를 먼저 보여 드립니다.
            </p>
            <div className="reveal mt-10 flex flex-wrap items-center gap-3" style={{ '--reveal-delay': '180ms' } as React.CSSProperties}>
              <a href={exploreHref()} className="btn btn-primary">
                상권 탐색 시작 <Arrow />
              </a>
              <a href="#cost" className="btn btn-outline">
                입점 비용 계산하기 <Arrow direction="down" />
              </a>
            </div>
          </div>

          <figure className="reveal relative col-span-12 xl:col-span-7 xl:col-start-6" style={{ '--reveal-delay': '140ms' } as React.CSSProperties}>
            <div className="relative overflow-hidden rounded-[10px] border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <span className="t-label text-ink">Seoul · Vacancy Index</span>
                <span className="t-label text-muted">예시 데이터</span>
              </div>
              <div
                className="relative px-4 pb-4 pt-3 sm:px-8 xl:pb-6 xl:pl-[230px] xl:pr-6"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgb(23 35 31 / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(23 35 31 / 0.045) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              >
                <span className="t-label absolute left-3 top-3 text-[10px] text-muted/80" aria-hidden="true">37.70°N</span>
                <span className="t-label absolute bottom-3 left-3 text-[10px] text-muted/80" aria-hidden="true">37.43°N</span>
                <span className="t-label absolute bottom-3 right-3 text-[10px] text-muted/80" aria-hidden="true">127.18°E</span>
                <SeoulMap values={vacancy} selectedCode={FEATURED_GU} showLabels title="서울 25개 구 공실률 지도, 성동구 강조 (예시 데이터)" width={620} />
              </div>
            </div>

            <div className="relative z-10 mx-4 -mt-8 max-w-[360px] rounded-[10px] border border-line bg-surface p-5 shadow-[0_24px_48px_-28px_rgb(23_35_31/0.35)] sm:ml-auto sm:mr-6 xl:absolute xl:-left-10 xl:bottom-8 xl:mx-0 xl:mt-0 xl:w-[290px]">
              <div className="flex items-baseline justify-between">
                <p className="text-[15px] font-[680] tracking-[-0.02em]">성동구 · 성수동2가</p>
                <span className="t-label text-[10px] text-muted">Bldg. 214</span>
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-3 border-y border-line py-3">
                {[
                  { label: '공실률', value: `${featured.vacancyRate.toFixed(1)}%` },
                  { label: '임대시세', value: `${featured.rentPer33.toFixed(1)}만` },
                  { label: '3년 생존', value: `${featured.survivalRate3y.toFixed(0)}%` },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[11px] text-muted">{stat.label}</dt>
                    <dd className="t-num mt-0.5 text-[17px] font-[680]">{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3">
                <FloorStack
                  compact
                  floors={[
                    { label: '5F', state: 'open', tenant: '사무실' },
                    { label: '4F', state: 'vacant', tenant: '빈 층 · 38평' },
                    { label: '3F', state: 'estimated', tenant: '빈 층 추정' },
                    { label: '2F', state: 'open', tenant: '필라테스' },
                    { label: '1F', state: 'open', tenant: '카페' },
                  ]}
                />
              </div>
            </div>
          </figure>
        </div>

        <dl className="mt-24 grid grid-cols-2 border-t border-ink lg:mt-32 lg:grid-cols-4">
          {FACTS.map((fact, index) => (
            <div
              key={fact.label}
              className={`reveal py-6 pr-6 ${index % 2 === 1 ? 'border-l border-line pl-6' : ''} ${index >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${index === 2 ? 'lg:border-l lg:pl-6' : ''}`}
              style={{ '--reveal-delay': `${index * 60}ms` } as React.CSSProperties}
            >
              <dt className="t-label text-muted">{fact.label}</dt>
              <dd className="mt-3">
                <span className="t-num text-[clamp(34px,3.6vw,48px)] font-[700] leading-none tracking-[-0.045em]">{fact.value}</span>
                <span className="ml-1 text-[15px] font-[560]">{fact.unit}</span>
                <span className="mt-2 block text-[14px] text-muted">{fact.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
