import { useEffect, useRef, useState } from 'react';
import { Logo } from '../ui/Logo';
import { Arrow } from '../ui/Arrow';
import { exploreHref, homeHref } from '../lib/links';
import { useScrolledPast, useScrollSpy } from '../hooks/useScrollSpy';

export const NAV_ITEMS = [
  { id: 'service', label: '서비스' },
  { id: 'explore', label: '상권 탐색' },
  { id: 'cost', label: '입점 비용' },
  { id: 'feasibility', label: '사업성 검증' },
  { id: 'data', label: '데이터' },
  { id: 'process', label: '이용 방법' },
] as const;

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

export const SiteHeader = () => {
  const scrolled = useScrolledPast(8);
  const activeId = useScrollSpy(NAV_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusables = () =>
      Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href], button') ?? []);
    focusables()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = [toggleRef.current, ...focusables()].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || menuOpen ? 'border-b border-line bg-bg/90 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-6">
        <a href={homeHref} className="focus-ring rounded-[4px]" aria-label="PlaceOS 홈">
          <Logo />
        </a>

        <nav aria-label="주요 메뉴" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? 'location' : undefined}
                    className={`focus-ring relative block rounded-[4px] px-3 py-2 text-[15px] font-[540] tracking-[-0.01em] transition-colors ${
                      active ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-[1px] h-[2px] origin-left bg-ink transition-transform duration-300 ${active ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={exploreHref()} className="btn btn-primary hidden !min-h-[42px] !px-4 !text-[15px] sm:inline-flex">
            상권 탐색 시작 <Arrow />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="focus-ring -mr-2 grid h-11 w-11 place-items-center rounded-[6px] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-[1.6px] w-5 bg-ink transition-transform duration-300 ${menuOpen ? 'top-[5px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-[1.6px] w-5 bg-ink transition-transform duration-300 ${menuOpen ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!menuOpen}
        className="h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-line bg-bg lg:hidden"
      >
        <nav aria-label="모바일 메뉴" className="container-page flex min-h-full flex-col justify-between py-8">
          <ol className="divide-y divide-line border-y border-line">
            {NAV_ITEMS.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="focus-ring flex items-baseline gap-4 py-4 text-[26px] font-[640] tracking-[-0.035em]"
                >
                  <span className="t-label text-muted">0{index + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
          <a href={exploreHref()} className="btn btn-primary mt-10 w-full">
            상권 탐색 시작 <Arrow />
          </a>
        </nav>
      </div>
    </header>
  );
};
