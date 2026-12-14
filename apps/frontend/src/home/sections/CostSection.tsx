import { Eyebrow } from '../ui/Eyebrow';
import { Arrow } from '../ui/Arrow';
import { NumberField } from '../ui/NumberField';
import { formatManwon, splitManwon } from '../lib/format';
import type { CostInputs, CostItem, CostKind, CostResult } from '../lib/calc';

export const COST_PRESETS: Array<{ id: string; label: string; inputs: CostInputs }> = [
  {
    id: 'cafe',
    label: '카페 15평',
    inputs: { areaPyeong: 15, deposit: 3000, monthlyRent: 260, maintenance: 25, premium: 4000, interiorPerPyeong: 220, equipment: 2500, reserveMonths: 6 },
  },
  {
    id: 'restaurant',
    label: '한식당 25평',
    inputs: { areaPyeong: 25, deposit: 5000, monthlyRent: 380, maintenance: 40, premium: 6000, interiorPerPyeong: 180, equipment: 3500, reserveMonths: 6 },
  },
  {
    id: 'salon',
    label: '미용실 12평',
    inputs: { areaPyeong: 12, deposit: 2000, monthlyRent: 170, maintenance: 18, premium: 1500, interiorPerPyeong: 200, equipment: 1800, reserveMonths: 4 },
  },
];

const KIND_META: Record<CostKind, { label: string; swatch: string }> = {
  recoverable: { label: '돌려받는 돈', swatch: 'bg-accent' },
  uncertain: { label: '회수 불확실', swatch: 'cost-hatch' },
  sunk: { label: '사라지는 돈', swatch: 'bg-primary' },
};

const SUNK_TONES = ['#1D3B31', '#3D6656', '#6E9283'];

const segmentStyle = (item: CostItem, sunkIndex: number): React.CSSProperties => {
  if (item.kind === 'recoverable') return { background: '#C9F36A' };
  if (item.kind === 'uncertain') return {};
  return { background: SUNK_TONES[sunkIndex % SUNK_TONES.length] };
};

type CostSectionProps = {
  inputs: CostInputs;
  onChange: (next: CostInputs) => void;
  result: CostResult;
};

export const CostSection = ({ inputs, onChange, result }: CostSectionProps) => {
  const set = (key: keyof CostInputs) => (value: number) => onChange({ ...inputs, [key]: value });
  const activePreset = COST_PRESETS.find((preset) =>
    (Object.keys(preset.inputs) as Array<keyof CostInputs>).every((key) => preset.inputs[key] === inputs[key]),
  );
  const totals = (['recoverable', 'uncertain', 'sunk'] as CostKind[]).map((kind) => ({
    kind,
    amount: result.items.filter((item) => item.kind === kind).reduce((sum, item) => sum + item.amount, 0),
  }));
  let sunkCounter = 0;

  return (
    <section id="cost" aria-labelledby="cost-title" className="border-y border-line bg-surface py-[var(--section-y-lg)]">
      <div className="container-page">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <Eyebrow index="03">입점 비용 계산</Eyebrow>
            <h2 id="cost-title" className="t-h2 reveal mt-6">
              총액보다 먼저
              <br />
              구성을 봅니다
            </h2>
          </div>
          <div className="col-span-12 self-end lg:col-span-5 lg:col-start-8">
            <p className="t-lead reveal">
              같은 1억이라도 보증금이 절반이면 계약이 끝날 때 돌아옵니다. 돌려받는 돈, 회수가 불확실한 돈, 쓰고
              나면 사라지는 돈을 나눠 계산합니다.
            </p>
          </div>
        </div>

        <div className="grid-12 mt-16 gap-y-14">
          <form
            className="col-span-12 lg:col-span-4"
            aria-label="입점 비용 입력"
            onSubmit={(event) => event.preventDefault()}
          >
            <fieldset>
              <legend className="t-label text-muted">예시 조건 불러오기</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {COST_PRESETS.map((preset) => {
                  const active = activePreset?.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onChange(preset.inputs)}
                      className={`focus-ring h-9 rounded-[6px] border px-3 text-[14px] font-[560] transition-colors ${
                        active ? 'border-ink bg-ink text-white' : 'border-line-strong text-ink hover:border-ink'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7">
              <NumberField label="전용면적" unit="평" value={inputs.areaPyeong} onChange={set('areaPyeong')} max={500} />
              <NumberField label="보증금" unit="만원" value={inputs.deposit} onChange={set('deposit')} step={100} max={1_000_000} />
              <NumberField label="월 임대료" unit="만원" value={inputs.monthlyRent} onChange={set('monthlyRent')} step={10} max={100_000} />
              <NumberField label="월 관리비" unit="만원" value={inputs.maintenance} onChange={set('maintenance')} max={10_000} />
              <NumberField label="권리금" unit="만원" value={inputs.premium} onChange={set('premium')} step={100} max={1_000_000} />
              <NumberField label="평당 인테리어" unit="만원" value={inputs.interiorPerPyeong} onChange={set('interiorPerPyeong')} step={10} max={5_000} />
              <NumberField label="설비·집기" unit="만원" value={inputs.equipment} onChange={set('equipment')} step={100} max={1_000_000} />
              <NumberField label="운영 예비비" unit="개월" value={inputs.reserveMonths} onChange={set('reserveMonths')} max={24} />
            </div>
          </form>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6" aria-live="polite">
            <p className="t-label text-muted">초기 입점 비용 · 추정</p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2 leading-none" aria-label={formatManwon(result.total)}>
              {splitManwon(result.total).map((part) => (
                <span key={part.unit} className="whitespace-nowrap">
                  <span className="t-num text-[clamp(56px,7.4vw,104px)] font-[720] tracking-[-0.055em]">{part.value}</span>
                  <span className="ml-1 text-[clamp(20px,2vw,28px)] font-[620] tracking-[-0.03em]">{part.unit}</span>
                </span>
              ))}
            </p>

            <div className="mt-10 flex h-14 w-full overflow-hidden rounded-[2px]" role="img" aria-label="비용 구성 비율 막대">
              {result.total > 0 &&
                result.items
                  .filter((item) => item.amount > 0)
                  .map((item) => {
                    const style = segmentStyle(item, item.kind === 'sunk' ? sunkCounter++ : 0);
                    return (
                      <span
                        key={item.key}
                        className={`h-full border-r-2 border-surface transition-[flex-grow] duration-500 last:border-r-0 ${item.kind === 'uncertain' ? 'cost-hatch' : ''}`}
                        style={{ ...style, flexGrow: item.amount, flexBasis: 0 }}
                        title={`${item.label} ${formatManwon(item.amount)}`}
                      />
                    );
                  })}
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {totals.map((total) => (
                <div key={total.kind} className="flex items-start gap-3">
                  <span className={`mt-1.5 h-3 w-3 shrink-0 rounded-[2px] ${KIND_META[total.kind].swatch}`} aria-hidden="true" />
                  <div>
                    <dt className="text-[14px] text-muted">{KIND_META[total.kind].label}</dt>
                    <dd className="t-num text-[19px] font-[660] tracking-[-0.03em]">{formatManwon(total.amount)}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <table className="mt-12 w-full border-collapse text-left">
              <caption className="sr-only">항목별 입점 비용</caption>
              <thead>
                <tr className="border-b border-ink">
                  <th scope="col" className="t-label pb-3 font-medium text-muted">항목</th>
                  <th scope="col" className="t-label hidden pb-3 font-medium text-muted sm:table-cell">성격</th>
                  <th scope="col" className="t-label pb-3 text-right font-medium text-muted">금액</th>
                  <th scope="col" className="t-label w-16 pb-3 text-right font-medium text-muted">비중</th>
                </tr>
              </thead>
              <tbody>
                {result.items.map((item) => (
                  <tr key={item.key} className="border-b border-line align-top">
                    <th scope="row" className="py-3.5 pr-4 font-[560]">
                      {item.label}
                      <span className="block text-[13px] font-normal text-muted">{item.note}</span>
                    </th>
                    <td className="hidden py-3.5 pr-4 text-[14px] text-muted sm:table-cell">{KIND_META[item.kind].label}</td>
                    <td className="t-num py-3.5 text-right font-[600]">{formatManwon(item.amount)}</td>
                    <td className="t-num py-3.5 text-right text-muted">
                      {result.total > 0 ? Math.round((item.amount / result.total) * 100) : 0}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-3">
              {[
                { label: '월 고정비', value: formatManwon(result.monthlyFixed), note: '임대료 + 관리비' },
                { label: '평당 월 임대료', value: `${result.rentPerPyeong.toFixed(1)}만원`, note: '상권 시세와 비교할 값' },
                { label: '영업으로 회수할 돈', value: formatManwon(result.investmentToRecover), note: '보증금을 뺀 금액' },
              ].map((cell, index) => (
                <div key={cell.label} className={`p-5 ${index === 2 ? 'bg-tint' : 'bg-surface'}`}>
                  <p className="text-[14px] text-muted">{cell.label}</p>
                  <p className="t-num mt-1 text-[22px] font-[680] tracking-[-0.035em]">{cell.value}</p>
                  <p className="mt-1 text-[13px] text-muted">{cell.note}</p>
                </div>
              ))}
            </div>
            <a href="#feasibility" className="focus-ring mt-6 inline-flex items-center gap-2 rounded-[2px] text-[15px] font-[600]">
              <span className="link-quiet">이 금액으로 사업성 검증하기</span>
              <Arrow direction="down" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
