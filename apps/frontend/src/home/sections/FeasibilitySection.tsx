import { useId } from 'react';
import { Eyebrow } from '../ui/Eyebrow';
import { PaybackChart } from '../viz/PaybackChart';
import { formatManwon, formatNumber, formatWon } from '../lib/format';
import type { CostResult, FeasibilityInputs, FeasibilityResult } from '../lib/calc';

type SliderSpec = {
  key: keyof FeasibilityInputs;
  label: string;
  min: number;
  max: number;
  step: number;
  display: (value: number) => string;
};

const SLIDERS: SliderSpec[] = [
  { key: 'ticketWon', label: '객단가', min: 3000, max: 60000, step: 500, display: formatWon },
  { key: 'dailyCustomers', label: '하루 평균 손님', min: 10, max: 600, step: 5, display: (v) => `${formatNumber(v)}명` },
  { key: 'daysPerMonth', label: '월 영업일', min: 15, max: 31, step: 1, display: (v) => `${v}일` },
  { key: 'costRatePct', label: '원가율', min: 10, max: 70, step: 1, display: (v) => `${v}%` },
  { key: 'laborPerMonth', label: '월 인건비', min: 0, max: 3000, step: 10, display: formatManwon },
  { key: 'otherPerMonth', label: '기타 운영비', min: 0, max: 1000, step: 10, display: formatManwon },
];

const Slider = ({ spec, value, onChange }: { spec: SliderSpec; value: number; onChange: (v: number) => void }) => {
  const id = useId();
  const fill = ((value - spec.min) / (spec.max - spec.min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-[15px] text-white/75">{spec.label}</label>
        <output htmlFor={id} className="t-num text-[17px] font-[640] text-white">{spec.display(value)}</output>
      </div>
      <input
        id={id}
        type="range"
        className="range mt-1"
        min={spec.min}
        max={spec.max}
        step={spec.step}
        value={value}
        aria-valuetext={spec.display(value)}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        style={{ '--fill': `${fill}%` } as React.CSSProperties}
      />
    </div>
  );
};

type FeasibilitySectionProps = {
  inputs: FeasibilityInputs;
  onChange: (next: FeasibilityInputs) => void;
  result: FeasibilityResult;
  cost: CostResult;
};

export const FeasibilitySection = ({ inputs, onChange, result, cost }: FeasibilitySectionProps) => {
  const profitable = result.operatingProfit > 0;
  const shortfall = Math.max(0, Math.ceil(result.breakEvenDailyCustomers - inputs.dailyCustomers));
  const verdict = !profitable
    ? `지금 가정으로는 매달 ${formatManwon(-result.operatingProfit)} 적자입니다. 손익분기까지 하루 ${formatNumber(shortfall)}명이 더 필요합니다.`
    : result.paybackMonths !== null && result.paybackMonths <= 36
      ? `지금 가정이면 약 ${Math.ceil(result.paybackMonths)}개월 차에 초기 투자금을 회수합니다.`
      : `흑자지만 36개월 안에는 초기 투자금을 회수하지 못합니다. 약 ${Math.ceil(result.paybackMonths ?? 0)}개월이 걸립니다.`;

  return (
    <section id="feasibility" aria-labelledby="feasibility-title" className="on-dark relative overflow-hidden bg-primary py-[var(--section-y-lg)] text-white">
      <div className="container-page relative">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow index="04" tone="light">사업성 검증</Eyebrow>
            <h2 id="feasibility-title" className="t-h2 reveal mt-6">
              하루에 몇 명이 와야
              <br />
              버틸 수 있을까요
            </h2>
          </div>
          <p className="t-lead reveal col-span-12 self-end !text-white/70 lg:col-span-4 lg:col-start-9">
            위에서 계산한 월 고정비 <b className="whitespace-nowrap font-[600] text-white">{formatManwon(cost.monthlyFixed)}</b>와 회수할 돈{' '}
            <b className="whitespace-nowrap font-[600] text-white">{formatManwon(cost.investmentToRecover)}</b>이
            그대로 이어집니다. 객단가와 손님 수를 움직여 손익분기점을 찾아 보세요.
          </p>
        </div>

        <div className="grid-12 mt-16 gap-y-14">
          <form className="col-span-12 grid content-start gap-7 lg:col-span-4" aria-label="사업성 가정 입력" onSubmit={(e) => e.preventDefault()}>
            {SLIDERS.map((spec) => (
              <Slider key={spec.key} spec={spec} value={inputs[spec.key]} onChange={(v) => onChange({ ...inputs, [spec.key]: v })} />
            ))}
            <p className="border-t border-white/15 pt-5 text-[13px] leading-relaxed text-white/55">
              세금, 감가상각, 대출 이자, 카드 수수료는 넣지 않은 단순 추정입니다. 실제 계약 전에는 세무 전문가와 함께
              다시 확인하세요.
            </p>
          </form>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6" aria-live="polite">
            <p className={`t-statement max-w-[20em] !text-[clamp(22px,2.4vw,32px)] ${profitable ? 'text-white' : 'text-[#F2B5A4]'}`}>
              {verdict}
            </p>

            <dl className="mt-10 grid grid-cols-2 border-t border-white/20 sm:grid-cols-4">
              {[
                { label: '월 매출', value: formatManwon(result.monthlyRevenue) },
                { label: '월 영업이익', value: formatManwon(result.operatingProfit), tone: profitable ? 'text-accent' : 'text-[#F2B5A4]' },
                { label: '손익분기 매출', value: Number.isFinite(result.breakEvenRevenue) ? formatManwon(result.breakEvenRevenue) : '—' },
                { label: '손익분기 손님', value: Number.isFinite(result.breakEvenDailyCustomers) ? `하루 ${formatNumber(Math.ceil(result.breakEvenDailyCustomers))}명` : '—' },
              ].map((stat, index) => (
                <div key={stat.label} className={`py-5 pr-4 ${index > 0 ? 'sm:border-l sm:border-white/15 sm:pl-5' : ''} ${index % 2 === 1 ? 'border-l border-white/15 pl-5' : ''} ${index >= 2 ? 'border-t border-white/15 sm:border-t-0' : ''}`}>
                  <dt className="text-[14px] text-white/60">{stat.label}</dt>
                  <dd className={`t-num mt-1 text-[clamp(20px,1.9vw,26px)] font-[680] tracking-[-0.035em] ${stat.tone ?? ''}`}>{stat.value}</dd>
                </div>
              ))}
            </dl>

            <figure className="mt-8 rounded-[10px] border border-white/12 bg-primary-deep/60 p-4 sm:p-6">
              <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="t-label text-white/70">누적 손익 · 36개월</span>
                <span className="flex items-center gap-4 text-[12px] text-white/55">
                  <span className="flex items-center gap-1.5"><span className="h-[2px] w-4 bg-accent" />누적 손익</span>
                  <span className="flex items-center gap-1.5"><span className="h-px w-4 bg-white/55" />회수 기준선</span>
                </span>
              </figcaption>
              <PaybackChart cumulative={result.cumulative} paybackMonths={result.paybackMonths} />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
