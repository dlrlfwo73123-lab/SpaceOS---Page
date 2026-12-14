import { useId } from 'react';

type NumberFieldProps = {
  label: string;
  unit: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
};

export const NumberField = ({ label, unit, value, onChange, min = 0, max, step = 1, hint }: NumberFieldProps) => {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">{label}</label>
      <div className="field-box">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : ''}
          aria-describedby={hintId}
          onChange={(event) => {
            const next = event.target.valueAsNumber;
            onChange(Number.isFinite(next) ? Math.max(min, max !== undefined ? Math.min(max, next) : next) : 0);
          }}
        />
        <span className="field-unit">{unit}</span>
      </div>
      {hint && <p id={hintId} className="text-[13px] leading-snug text-muted">{hint}</p>}
    </div>
  );
};
