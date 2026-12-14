import { memo, useMemo } from 'react';
import { buildSeoulGeometry } from '../lib/geo';
import { useElementWidth } from '../hooks/useElementWidth';

export const CHOROPLETH = ['#E4EADF', '#C2D2BF', '#93B09B', '#5E8673', '#2C5345'] as const;

type SeoulMapProps = {
  values: Record<string, number>;
  selectedCode?: string;
  /** true 면 구를 키보드·포인터로 고를 수 있다 */
  interactive?: boolean;
  onSelect?: (code: string) => void;
  onHover?: (code: string | null) => void;
  showLabels?: boolean;
  lowerIsBetter?: boolean;
  className?: string;
  title: string;
  width?: number;
};

const quantile = (sorted: number[], q: number) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))];

export const getBreaks = (values: number[]): number[] => {
  const sorted = [...values].sort((a, b) => a - b);
  return [0.2, 0.4, 0.6, 0.8].map((q) => quantile(sorted, q));
};

export const classIndex = (value: number, breaks: number[]) => {
  let index = 0;
  while (index < breaks.length && value >= breaks[index]) index++;
  return index;
};

const SeoulMapBase = ({
  values,
  selectedCode,
  interactive = false,
  onSelect,
  onHover,
  showLabels = false,
  lowerIsBetter = false,
  className = '',
  title,
  width = 640,
}: SeoulMapProps) => {
  const geometry = useMemo(() => buildSeoulGeometry(width, 6), [width]);
  const breaks = useMemo(() => getBreaks(Object.values(values)), [values]);
  // 면의 실제 명도 단계 — 어두운 면(3·4단계) 위 이름은 밝은 글자로
  const toneIndex = (value: number) => {
    const rank = classIndex(value, breaks);
    return lowerIsBetter ? CHOROPLETH.length - 1 - rank : rank;
  };
  const selected = geometry.shapes.find((shape) => shape.code === selectedCode);
  const [wrapRef, renderedWidth] = useElementWidth<HTMLDivElement>(width);
  // 글자는 화면 픽셀 기준 11px 로 유지하고, 좁은 화면에서는 선택한 구 이름만 남긴다
  const pxToUnits = width / renderedWidth;
  const labelSize = 11 * pxToUnits;
  const roomForAllLabels = renderedWidth >= 400;

  return (
    <div ref={wrapRef}>
    <svg
      viewBox={`0 0 ${geometry.width} ${geometry.height.toFixed(0)}`}
      className={`block h-auto w-full ${className}`}
      role={interactive ? 'group' : 'img'}
      aria-label={title}
    >
      {geometry.shapes.map((shape) => {
        const value = values[shape.code] ?? 0;
        const rank = classIndex(value, breaks);
        const tone = lowerIsBetter ? CHOROPLETH[CHOROPLETH.length - 1 - rank] : CHOROPLETH[rank];
        const isSelected = shape.code === selectedCode;
        return (
          <path
            key={shape.code}
            d={shape.d}
            className={`gu-shape ${interactive ? 'cursor-pointer' : ''}`}
            fill={isSelected ? '#C9F36A' : tone}
            stroke="#F7F8F4"
            strokeWidth={1.2}
            strokeLinejoin="round"
            tabIndex={interactive ? 0 : undefined}
            role={interactive ? 'button' : undefined}
            aria-pressed={interactive ? isSelected : undefined}
            aria-label={interactive ? shape.name : undefined}
            onClick={interactive ? () => onSelect?.(shape.code) : undefined}
            onKeyDown={
              interactive
                ? (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onSelect?.(shape.code);
                    }
                  }
                : undefined
            }
            onPointerEnter={interactive ? () => onHover?.(shape.code) : undefined}
            onPointerLeave={interactive ? () => onHover?.(null) : undefined}
            onFocus={interactive ? () => onHover?.(shape.code) : undefined}
            onBlur={interactive ? () => onHover?.(null) : undefined}
          />
        );
      })}
      {selected && (
        <path d={selected.d} fill="none" stroke="#17231F" strokeWidth={1.6} pointerEvents="none" />
      )}
      {showLabels &&
        geometry.shapes
          .filter((shape) => roomForAllLabels || shape.code === selectedCode)
          .map((shape) => (
          <text
            key={`label-${shape.code}`}
            x={shape.centroid[0]}
            y={shape.centroid[1]}
            textAnchor="middle"
            dominantBaseline="middle"
            pointerEvents="none"
            className="select-none"
            style={{ fontSize: labelSize, fontWeight: shape.code === selectedCode ? 700 : 500, letterSpacing: '-0.02em' }}
            fill={shape.code === selectedCode || toneIndex(values[shape.code] ?? 0) < 3 ? '#17231F' : '#F7F8F4'}
          >
            {shape.name.replace(/구$/, '')}
          </text>
        ))}
    </svg>
    </div>
  );
};

export const SeoulMap = memo(SeoulMapBase);
