export const Arrow = ({ direction = 'right' }: { direction?: 'right' | 'down' | 'up-right' }) => {
  const rotate = direction === 'down' ? 90 : direction === 'up-right' ? -45 : 0;
  return (
    <svg className="btn-arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ rotate: `${rotate}deg` }}>
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
};
