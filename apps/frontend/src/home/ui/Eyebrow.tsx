type EyebrowProps = { index?: string; children: React.ReactNode; tone?: 'dark' | 'light' };

export const Eyebrow = ({ index, children, tone = 'dark' }: EyebrowProps) => (
  <p className={`t-label flex items-center gap-3 ${tone === 'dark' ? 'text-muted' : 'text-white/60'}`}>
    {index && <span className={tone === 'dark' ? 'text-ink' : 'text-accent'}>{index}</span>}
    {index && <span aria-hidden="true" className={`h-px w-8 ${tone === 'dark' ? 'bg-line-strong' : 'bg-white/30'}`} />}
    <span>{children}</span>
  </p>
);
