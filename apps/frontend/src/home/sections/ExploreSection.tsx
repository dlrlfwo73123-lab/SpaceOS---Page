import { useMemo, useState } from 'react';
import { Eyebrow } from '../ui/Eyebrow';
import { Arrow } from '../ui/Arrow';
import { SeoulMap, CHOROPLETH, getBreaks } from '../viz/SeoulMap';
import { exploreHref } from '../lib/links';
import { GU_COUNT, guName, guStats, metricByGu, rankOf, type MetricKey } from '../lib/market';
import { formatNumber } from '../lib/format';
import { SEOUL_GU } from '../../lib/seoul';

type MetricOption = {
  key: MetricKey;
  label: string;
  unit: string;
  lowerIsBetter: boolean;
  format: (value: number) => string;
  reading: string;
};

const METRICS: MetricOption[] = [
  { key: 'vacancyRate', label: '공실률', unit: '%', lowerIsBetter: true, format: (v) => v.toFixed(1), reading: '낮을수록 빈 점포가 적습니다' },
  { key: 'floatingPop', label: '유동인구', unit: '명/일', lowerIsBetter: false, format: (v) => formatNumber(v), reading: '하루 평균 오가는 사람 수' },
  { key: 'rentPer33', label: '임대시세', unit: '만원/3.3㎡', lowerIsBetter: false, format: (v) => v.toFixed(1), reading: '3.3㎡당 월 임대료' },
  { key: 'survivalRate3y', label: '3년 생존률', unit: '%', lowerIsBetter: false, format: (v) => v.toFixed(1), reading: '개업 후 3년을 넘긴 점포 비율' },
];

const DEFAULT_GU = '11440'; // 마포구

export const ExploreSection = () => {
  const [metricKey, setMetricKey] = useState<MetricKey>('vacancyRate');
  const [selectedCode, setSelectedCode] = useState(DEFAULT_GU);
  const [hoverCode, setHoverCode] = useState<string | null>(null);

  const metric = METRICS.find((m) => m.key === metricKey) ?? METRICS[0];
  const values = useMemo(() => metricByGu(metric.key), [metric.key]);
  const breaks = useMemo(() => getBreaks(Object.values(values)), [values]);
  const focusCode = hoverCode ?? selectedCode;
  const stats = guStats(focusCode);

  const ranking = useMemo(
    () =>
      SEOUL_GU.map((gu) => ({ code: gu.code, name: gu.name, value: values[gu.code] }))
        .sort((a, b) => (metric.lowerIsBetter ? a.value - b.value : b.value - a.value))
        .slice(0, 5),
    [values, metric.lowerIsBetter],
  );
  const maxValue = Math.max(...Object.values(values));
  const legendStops = metric.lowerIsBetter ? [...CHOROPLETH].reverse() : [...CHOROPLETH];
  const legendMin = Math.min(...Object.values(values));

  return (
    <section id="explore" aria-labelledby="explore-title" className="py-[var(--section-y-lg)]">
      <div className="container-page">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow index="02">상권 탐색</Eyebrow>
            <h2 id="explore-title" className="t-h2 reveal mt-6">
              서울 25개 구를
              <br />
              같은 기준으로 비교합니다
            </h2>
          </div>
          <p className="t-lead reveal col-span-12 self-end lg:col-span-4 lg:col-start-9">
            지도에서 구를 고르면 핵심 지표와 25개 구 가운데 위치가 함께 나옵니다. 같은 데이터를 동 단위, 공실 매물
            단위까지 내려가 보는 것이 PlaceOS 대시보드입니다.
          </p>
        </div>

        <div className="-mx-[var(--gutter)] mt-14 flex items-center gap-2 overflow-x-auto border-b border-line px-[var(--gutter)] pb-4 sm:mx-0 sm:px-0" role="group" aria-label="지도에 표시할 지표">
          <span className="t-label mr-3 text-muted">Layer</span>
          {METRICS.map((option) => {
            const active = option.key === metric.key;
            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={active}
                onClick={() => setMetricKey(option.key)}
                className={`focus-ring h-10 shrink-0 whitespace-nowrap rounded-[6px] px-4 text-[15px] font-[580] tracking-[-0.01em] transition-colors ${
                  active ? 'bg-ink text-white' : 'text-muted hover:bg-tint hover:text-ink'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="grid-12 mt-10 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <SeoulMap
              values={values}
              selectedCode={selectedCode}
              interactive
              showLabels
              lowerIsBetter={metric.lowerIsBetter}
              onSelect={setSelectedCode}
              onHover={setHoverCode}
              title={`서울 구별 ${metric.label} 지도. 구를 선택하면 오른쪽에 상세 지표가 표시됩니다.`}
              width={760}
            />
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="t-num text-[12px] text-muted">{metric.format(metric.lowerIsBetter ? maxValue : legendMin)}</span>
                <span className="flex">
                  {legendStops.map((color) => (
                    <span key={color} className="h-2.5 w-9" style={{ background: color }} />
                  ))}
                </span>
                <span className="t-num text-[12px] text-muted">{metric.format(metric.lowerIsBetter ? legendMin : maxValue)}</span>
                <span className="text-[12px] text-muted">{metric.unit} · 5분위</span>
              </div>
              <p className="text-[13px] text-muted">{metric.reading}</p>
            </div>
            <p className="sr-only">5분위 경계값: {breaks.map((b) => metric.format(b)).join(', ')}</p>
          </div>

          <aside className="col-span-12 lg:col-span-5 lg:col-start-8" aria-live="polite">
            <div className="flex items-end justify-between gap-4 border-b border-ink pb-5">
              <div>
                <p className="t-label text-muted">{hoverCode ? 'Preview' : 'Selected'}</p>
                <p className="mt-2 text-[clamp(36px,3.8vw,52px)] font-[700] leading-none tracking-[-0.045em]">{guName(focusCode)}</p>
              </div>
              <label className="flex flex-col items-end gap-1">
                <span className="t-label text-[11px] text-muted">구 선택</span>
                <select
                  value={selectedCode}
                  onChange={(event) => setSelectedCode(event.target.value)}
                  className="focus-ring h-10 rounded-[6px] border border-line-strong bg-surface px-3 text-[15px] font-[560]"
                >
                  {SEOUL_GU.map((gu) => (
                    <option key={gu.code} value={gu.code}>{gu.name}</option>
                  ))}
                </select>
              </label>
            </div>

            <dl className="divide-y divide-line">
              {METRICS.map((option) => {
                const rank = rankOf(option.key, focusCode, option.lowerIsBetter);
                const position = (rank - 1) / (GU_COUNT - 1);
                const active = option.key === metric.key;
                return (
                  <div key={option.key} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-4">
                    <dt className={`text-[15px] ${active ? 'font-[640] text-ink' : 'text-muted'}`}>{option.label}</dt>
                    <dd className="t-num text-right text-[22px] font-[660] tracking-[-0.03em]">
                      {option.format(stats[option.key])}
                      <span className="ml-1 text-[13px] font-[500] text-muted">{option.unit}</span>
                    </dd>
                    <dd className="col-span-2 mt-3 flex items-center gap-3">
                      <span className="relative h-px flex-1 bg-line-strong" aria-hidden="true">
                        <span
                          className={`absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left] duration-300 ${active ? 'bg-accent ring-1 ring-ink' : 'bg-ink'}`}
                          style={{ left: `${position * 100}%` }}
                        />
                      </span>
                      <span className="t-num w-[92px] text-right text-[13px] text-muted">
                        {GU_COUNT}개 구 중 <b className="font-[640] text-ink">{rank}위</b>
                      </span>
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="mt-6 rounded-[6px] bg-tint p-5">
              <p className="t-label text-muted">{metric.label} 상위 5개 구</p>
              <ol className="mt-4 grid gap-2.5">
                {ranking.map((item, index) => {
                  const share = metric.lowerIsBetter ? Math.min(1, legendMin / item.value) : item.value / maxValue;
                  return (
                    <li key={item.code} className="grid grid-cols-[18px_64px_1fr_auto] items-center gap-3 text-[14px]">
                      <span className="t-num text-muted">{index + 1}</span>
                      <button
                        type="button"
                        className="focus-ring link-quiet justify-self-start text-left font-[560]"
                        onClick={() => setSelectedCode(item.code)}
                      >
                        {item.name}
                      </button>
                      <span className="h-1.5 bg-line" aria-hidden="true">
                        <span className="block h-full bg-primary" style={{ width: `${Math.max(8, share * 100)}%` }} />
                      </span>
                      <span className="t-num text-right">{metric.format(item.value)}</span>
                    </li>
                  );
                })}
              </ol>
            </div>

            <a href={exploreHref(selectedCode)} className="btn btn-primary mt-8 w-full sm:w-auto">
              {guName(selectedCode)} 동별 상권 자세히 보기 <Arrow />
            </a>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              예시 데이터입니다. 소상공인시장진흥공단 통계를 기준으로 보정한 합성 수치이며 실제 값과 다를 수 있습니다.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
};
