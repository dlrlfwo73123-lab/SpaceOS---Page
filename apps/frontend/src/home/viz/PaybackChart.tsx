import { formatManwon } from '../lib/format';
import { useElementWidth } from '../hooks/useElementWidth';

type PaybackChartProps = {
  cumulative: number[];
  paybackMonths: number | null;
};

const PAD = { top: 24, right: 16, bottom: 36, left: 52 };

const niceStep = (span: number) => {
  const raw = span / 4;
  const pow = 10 ** Math.floor(Math.log10(raw || 1));
  const n = raw / pow;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * pow;
};

export const PaybackChart = ({ cumulative, paybackMonths }: PaybackChartProps) => {
  // 실제 렌더 폭을 viewBox 로 써서 축 글자가 항상 11px 로 보이게 한다
  const [wrapRef, W] = useElementWidth<HTMLDivElement>(720);
  const H = Math.round(Math.min(320, Math.max(220, W * 0.46)));
  const narrow = W < 480;
  const months = cumulative.length - 1;
  const minV = Math.min(0, ...cumulative);
  const maxV = Math.max(0, ...cumulative);
  const step = niceStep(maxV - minV || 1);
  const lo = Math.floor(minV / step) * step;
  const hi = Math.ceil(maxV / step) * step || step;
  const x = (m: number) => PAD.left + (m / months) * (W - PAD.left - PAD.right);
  const y = (v: number) => PAD.top + (1 - (v - lo) / (hi - lo)) * (H - PAD.top - PAD.bottom);
  const ticks: number[] = [];
  for (let v = lo; v <= hi + 1e-6; v += step) ticks.push(v);
  const line = cumulative.map((v, m) => `${m ? 'L' : 'M'}${x(m).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const area = `${line}L${x(months)},${y(0)}L${x(0)},${y(0)}Z`;
  const payback = paybackMonths !== null && paybackMonths <= months ? paybackMonths : null;

  return (
    <div ref={wrapRef}>
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img"
      aria-label={payback !== null ? `누적 손익 그래프. 약 ${Math.ceil(payback)}개월 차에 초기 투자금을 회수합니다.` : '누적 손익 그래프. 36개월 안에 초기 투자금을 회수하지 못합니다.'}>
      <defs>
        <clipPath id="above-zero"><rect x={0} y={0} width={W} height={y(0)} /></clipPath>
        <clipPath id="below-zero"><rect x={0} y={y(0)} width={W} height={H} /></clipPath>
      </defs>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="rgb(255 255 255 / 0.09)" />
          <text x={PAD.left - 10} y={y(t)} textAnchor="end" dominantBaseline="middle" fill="rgb(255 255 255 / 0.5)" style={{ fontSize: 11, fontFamily: 'var(--font-mono)' }}>
            {t === 0 ? '0' : `${(t / 10000).toFixed(Math.abs(step) < 10000 ? 1 : 0)}억`}
          </text>
        </g>
      ))}
      {(narrow ? [0, 12, 24, 36] : [0, 6, 12, 18, 24, 30, 36]).filter((m) => m <= months).map((m) => (
        <text key={m} x={x(m)} y={H - 12} textAnchor="middle" fill="rgb(255 255 255 / 0.5)" style={{ fontSize: 11, fontFamily: 'var(--font-mono)' }}>
          {m === 0 ? '개업' : `${m}M`}
        </text>
      ))}
      <path d={area} fill="#C9F36A" opacity={0.16} clipPath="url(#above-zero)" />
      <path d={area} fill="#E07A5F" opacity={0.14} clipPath="url(#below-zero)" />
      <line x1={PAD.left} x2={W - PAD.right} y1={y(0)} y2={y(0)} stroke="rgb(255 255 255 / 0.55)" />
      <path d={line} fill="none" stroke="#C9F36A" strokeWidth={2.4} strokeLinejoin="round" />
      {payback !== null && (
        <g>
          <line x1={x(payback)} x2={x(payback)} y1={PAD.top} y2={y(0)} stroke="#C9F36A" strokeDasharray="3 4" />
          <circle cx={x(payback)} cy={y(0)} r={6} fill="#C9F36A" stroke="#1D3B31" strokeWidth={2} />
          <text x={Math.min(x(payback) + 10, W - 96)} y={PAD.top + 10} fill="#C9F36A" style={{ fontSize: 12, fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
            회수 {Math.ceil(payback)}개월
          </text>
        </g>
      )}
      <text x={x(0) + 8} y={y(cumulative[0]) + 18} fill="rgb(255 255 255 / 0.6)" style={{ fontSize: 11 }}>
        {formatManwon(cumulative[0])}
      </text>
    </svg>
    </div>
  );
};
