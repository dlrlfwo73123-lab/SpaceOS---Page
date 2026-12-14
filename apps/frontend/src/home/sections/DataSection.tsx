import { useMemo } from 'react';
import { Eyebrow } from '../ui/Eyebrow';
import { Arrow } from '../ui/Arrow';
import { LogoMark } from '../ui/Logo';
import { Sparkline } from '../viz/Sparkline';
import { FloorStack } from '../viz/FloorStack';
import { exploreHref } from '../lib/links';
import { formatNumber } from '../lib/format';
import { getMarketStats, getMetricQoQTrend, getMetricTrend } from '../../lib/marketData';

const GU = '11440'; // 마포구
const DONG = '11440125'; // 서교동
const INDUSTRY = 'I56'; // 카페·음료

const SURVIVAL_BY_INDUSTRY = [
  { code: 'Q86', name: '의료·약국' },
  { code: 'G4711', name: '편의점' },
  { code: 'S96', name: '미용·뷰티' },
  { code: 'I56', name: '카페·음료' },
  { code: 'F45', name: '음식점' },
];

const SOURCES = [
  { metric: '유동인구', source: '서울 열린데이터광장 · 서울시 생활인구', unit: '행정동', applied: false },
  { metric: '공실률', source: '한국부동산원 · 상업용부동산 임대동향조사', unit: '구', applied: false },
  { metric: '임대시세', source: '서울시 상권분석서비스', unit: '구', applied: false },
  { metric: '인구·세대', source: '행정안전부 · 주민등록 인구통계', unit: '행정동', applied: false },
  { metric: '행정 경계', source: '통계청 경계 데이터 (southkorea/seoul-maps, MIT)', unit: '구', applied: true },
];

const PRINCIPLES = [
  { title: '출처를 붙입니다', body: '화면의 수치마다 어디서 왔는지 표시합니다. 출처가 없는 숫자는 보여 주지 않습니다.' },
  { title: '실측과 추정을 나눕니다', body: '관측값은 실선, 추정은 점선과 빗금으로 그립니다. 같은 색으로 섞지 않습니다.' },
  { title: '예측은 한 걸음만', body: '다음 한 달까지만 예측하고, 그 이상은 그리지 않습니다. 길게 그린 예측선은 근거보다 확신을 줍니다.' },
];

const TREND_ICON = { up: '▲', down: '▼', neutral: '—' } as const;

export const DataSection = () => {
  const stats = useMemo(() => getMarketStats(GU, DONG, INDUSTRY), []);
  const trend = useMemo(() => getMetricTrend(GU, DONG, INDUSTRY, 'revenueIdx'), []);
  const predictedFrom = trend.findIndex((point) => point.predicted);
  const survival = useMemo(
    () => SURVIVAL_BY_INDUSTRY.map((item) => ({ ...item, value: getMarketStats(GU, DONG, item.code).survivalRate3y })),
    [],
  );
  const maxSurvival = Math.max(...survival.map((s) => s.value));

  const kpis = [
    { key: 'floatingPop' as const, label: '유동인구', value: formatNumber(stats.floatingPop), unit: '명' },
    { key: 'vacancyRate' as const, label: '공실률', value: stats.vacancyRate.toFixed(1), unit: '%' },
    { key: 'revenueIdx' as const, label: '매출지수', value: stats.revenueIdx.toFixed(0), unit: 'pt' },
    { key: 'closeRate' as const, label: '폐업률', value: stats.closeRate.toFixed(1), unit: '%' },
  ];

  return (
    <section id="data" aria-labelledby="data-title" className="py-[var(--section-y-lg)]">
      <div className="container-page">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow index="05">데이터 · 대시보드</Eyebrow>
            <h2 id="data-title" className="t-h2 reveal mt-6">
              숫자마다
              <br />
              출처를 붙입니다
            </h2>
          </div>
          <p className="t-lead reveal col-span-12 self-end lg:col-span-4 lg:col-start-9">
            상권 대시보드는 구에서 동으로, 동에서 건물의 층으로 좁혀 갑니다. 아래는 마포구 서교동의 카페·음료 업종을
            본 화면을 옮겨 온 것입니다.
          </p>
        </div>

        <div className="grid-12 mt-16 gap-y-14">
          <figure className="reveal col-span-12 lg:col-span-8">
            <div className="overflow-hidden rounded-[10px] border border-line bg-surface shadow-[0_40px_80px_-60px_rgb(23_35_31/0.55)]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-bg/60 px-5 py-3">
                <LogoMark size={20} />
                <p className="text-[13px] text-muted">
                  서울 상권분석 <span className="mx-1.5 text-line-strong">/</span> 마포구
                  <span className="mx-1.5 text-line-strong">/</span> <b className="font-[600] text-ink">서교동</b>
                </p>
                <span className="ml-auto rounded-[2px] bg-tint px-2 py-0.5 text-[12px] font-[560]">카페·음료</span>
                <span className="t-label text-[10px] text-muted">예시 데이터</span>
              </div>

              <dl className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
                {kpis.map((kpi, index) => {
                  const direction = getMetricQoQTrend(GU, DONG, INDUSTRY, kpi.key);
                  return (
                    <div key={kpi.key} className={`px-5 py-4 ${index > 0 ? 'border-l border-line' : ''} ${index === 2 ? 'border-l-0 border-t sm:border-l sm:border-t-0' : ''} ${index === 3 ? 'border-t sm:border-t-0' : ''}`}>
                      <dt className="text-[12px] text-muted">{kpi.label}</dt>
                      <dd className="mt-1 flex items-baseline gap-1">
                        <span className="t-num text-[24px] font-[680] tracking-[-0.04em]">{kpi.value}</span>
                        <span className="text-[12px] text-muted">{kpi.unit}</span>
                        <span className="t-num ml-auto text-[11px] text-muted" aria-label={`전분기 대비 ${direction === 'up' ? '상승' : direction === 'down' ? '하락' : '유지'}`}>
                          {TREND_ICON[direction]}
                        </span>
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="grid grid-cols-1 sm:grid-cols-[1.5fr_1fr]">
                <div className="border-b border-line p-5 sm:border-b-0 sm:border-r">
                  <div className="flex items-baseline justify-between">
                    <p className="text-[13px] font-[600]">매출지수 · 분기</p>
                    <p className="t-label text-[10px] text-muted">점선 = 1개월 예측</p>
                  </div>
                  <div className="mt-5">
                    <Sparkline
                      values={trend.map((p) => p.value)}
                      predictedFrom={predictedFrom === -1 ? undefined : predictedFrom}
                      width={420}
                      height={150}
                      label="마포구 서교동 카페·음료 매출지수 12분기 추이와 1개월 예측"
                    />
                  </div>
                  <div className="t-label mt-2 flex justify-between text-[10px] text-muted">
                    <span>{trend[0]?.month}</span>
                    <span>{trend[Math.max(0, predictedFrom - 1)]?.month}</span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-[13px] font-[600]">업종별 3년 생존률</p>
                  <ul className="mt-5 grid gap-3">
                    {survival.map((item) => (
                      <li key={item.code} className="grid grid-cols-[72px_1fr_40px] items-center gap-2 text-[12px]">
                        <span className={item.code === INDUSTRY ? 'font-[640]' : 'text-muted'}>{item.name}</span>
                        <span className="h-2 bg-tint">
                          <span className={`block h-full ${item.code === INDUSTRY ? 'bg-accent' : 'bg-primary/70'}`} style={{ width: `${(item.value / maxSurvival) * 100}%` }} />
                        </span>
                        <span className="t-num text-right">{item.value.toFixed(0)}%</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-line pt-4">
                    <p className="mb-2 text-[12px] text-muted">공실 매물 · 층별 상태</p>
                    <FloorStack
                      compact
                      floors={[
                        { label: '3F', state: 'open', tenant: '스튜디오' },
                        { label: '2F', state: 'vacant', tenant: '빈 층 · 24평' },
                        { label: '1F', state: 'open', tenant: '음식점' },
                      ]}
                    />
                  </div>
                </div>
              </div>
            </div>
          </figure>

          <ol className="col-span-12 lg:col-span-4">
            {PRINCIPLES.map((principle, index) => (
              <li key={principle.title} className="reveal border-t border-line py-6 first:border-ink first:pt-6" style={{ '--reveal-delay': `${index * 80}ms` } as React.CSSProperties}>
                <p className="t-label text-muted">0{index + 1}</p>
                <h3 className="mt-2 text-[19px] font-[660] tracking-[-0.025em]">{principle.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.7] text-muted">{principle.body}</p>
              </li>
            ))}
            <li className="pt-2">
              <a href={exploreHref()} className="btn btn-outline w-full justify-between">
                대시보드 열기 <Arrow />
              </a>
            </li>
          </ol>
        </div>

        <div className="mt-[clamp(72px,9vw,128px)]">
          <h3 className="t-label text-ink">Data Sources</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">지표별 데이터 출처와 적용 상태</caption>
              <thead>
                <tr className="border-y border-ink">
                  <th scope="col" className="t-label py-3 pr-4 font-medium text-muted">지표</th>
                  <th scope="col" className="t-label py-3 pr-4 font-medium text-muted">기준 출처</th>
                  <th scope="col" className="t-label hidden py-3 pr-4 font-medium text-muted sm:table-cell">단위</th>
                  <th scope="col" className="t-label hidden py-3 text-right font-medium text-muted sm:table-cell">현재 상태</th>
                </tr>
              </thead>
              <tbody>
                {SOURCES.map((row) => (
                  <tr key={row.metric} className="border-b border-line">
                    <th scope="row" className="w-[88px] py-4 pr-4 align-top text-[16px] font-[600] sm:w-auto">{row.metric}</th>
                    <td className="py-4 pr-4 text-[15px] text-muted">
                      {row.source}
                      <span className="mt-2 block text-[13px] sm:hidden">{row.unit} 단위 · {row.applied ? '적용됨' : '예시 · 연동 준비'}</span>
                    </td>
                    <td className="hidden py-4 pr-4 text-[15px] text-muted sm:table-cell">{row.unit}</td>
                    <td className="hidden py-4 text-right sm:table-cell">
                      <span className={`inline-block rounded-[2px] px-2 py-1 text-[13px] font-[560] ${row.applied ? 'bg-primary text-white' : 'border border-line-strong text-muted'}`}>
                        {row.applied ? '적용됨' : '예시 · 연동 준비'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[13px] text-muted">
            시범 운영 중이라 대부분의 지표는 공공 통계를 기준으로 보정한 예시 데이터입니다. 연동이 끝나는 지표부터 상태가
            바뀝니다.
          </p>
        </div>
      </div>
    </section>
  );
};
