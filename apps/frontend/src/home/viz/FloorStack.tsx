export type FloorState = 'open' | 'vacant' | 'estimated' | 'other';

type Floor = { label: string; state: FloorState; tenant?: string };

const FILL: Record<FloorState, string> = {
  open: 'bg-primary-soft/15 text-ink',
  vacant: 'bg-accent text-ink',
  estimated: 'hatch-accent text-ink',
  other: 'bg-transparent text-muted border border-dashed border-line-strong',
};

export const FloorStack = ({ floors, compact = false }: { floors: Floor[]; compact?: boolean }) => (
  <ol className="grid gap-[3px]" aria-label="층별 점포 현황">
    {floors.map((floor) => (
      <li
        key={floor.label}
        className={`flex items-center justify-between rounded-[2px] px-2.5 ${compact ? 'h-6 text-[11px]' : 'h-8 text-[13px]'} ${FILL[floor.state]}`}
      >
        <span className="font-mono font-medium">{floor.label}</span>
        <span className="truncate pl-3 font-medium">{floor.tenant}</span>
      </li>
    ))}
  </ol>
);
