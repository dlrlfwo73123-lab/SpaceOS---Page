type SparklineProps = {
  values: number[];
  width?: number;
  height?: number;
  stroke?: string;
  label: string;
  highlightLast?: boolean;
  predictedFrom?: number;
};

export const Sparkline = ({ values, width = 240, height = 64, stroke = '#1D3B31', label, highlightLast = true, predictedFrom }: SparklineProps) => {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pad = 4;
  const points = values.map((value, index) => [
    pad + (index / (values.length - 1)) * (width - pad * 2),
    pad + (1 - (value - min) / span) * (height - pad * 2),
  ]);
  const toPath = (pts: number[][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('');
  const split = predictedFrom ?? values.length;
  const solid = points.slice(0, split);
  const dashed = points.slice(Math.max(0, split - 1));
  const last = points[points.length - 1];
  const area = `${toPath(solid)}L${solid[solid.length - 1][0]},${height}L${solid[0][0]},${height}Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full overflow-visible" role="img" aria-label={label}>
      <path d={area} fill={stroke} opacity={0.07} />
      <path d={toPath(solid)} fill="none" stroke={stroke} strokeWidth={1.6} strokeLinejoin="round" />
      {dashed.length > 1 && <path d={toPath(dashed)} fill="none" stroke={stroke} strokeWidth={1.6} strokeDasharray="3 3" />}
      {highlightLast && <circle cx={last[0]} cy={last[1]} r={3.2} fill="#C9F36A" stroke={stroke} strokeWidth={1.4} />}
    </svg>
  );
};
