import { Logo } from '../ui/Logo';
import { NAV_ITEMS } from './SiteHeader';
import { exploreHref } from '../lib/links';

export const SiteFooter = () => (
  <footer className="on-dark bg-ink text-white">
    <div className="container-page py-[var(--section-y-sm)]">
      <div className="grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-5">
          <Logo tone="light" />
          <p className="mt-6 max-w-[26rem] text-[15px] leading-[1.75] text-white/60">
            창업자를 위한 상권 분석과 입점 검토 작업 공간. 부동산 중개를 하지 않으며 수수료를 받지 않습니다.
          </p>
        </div>
        <nav aria-label="페이지 안내" className="col-span-6 lg:col-span-2 lg:col-start-7">
          <p className="t-label text-white/45">Home</p>
          <ul className="mt-4 grid gap-2.5 text-[15px]">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="link-quiet text-white/80 hover:text-white">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-6 lg:col-span-3 lg:col-start-10">
          <p className="t-label text-white/45">Product</p>
          <ul className="mt-4 grid gap-2.5 text-[15px]">
            <li><a href={exploreHref()} className="link-quiet text-white/80 hover:text-white">상권 분석 대시보드</a></li>
            <li><a href="#cost" className="link-quiet text-white/80 hover:text-white">입점 비용 계산기</a></li>
            <li><a href="#feasibility" className="link-quiet text-white/80 hover:text-white">손익분기 시뮬레이터</a></li>
            <li><a href="#data" className="link-quiet text-white/80 hover:text-white">데이터 출처</a></li>
          </ul>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-6 text-[13px] text-white/50 sm:flex-row sm:items-start sm:justify-between">
        <p className="max-w-[40rem] leading-relaxed">
          PlaceOS는 시범 운영 중입니다. 화면의 상권 수치는 공공 통계를 기준으로 보정한 예시 데이터이며 실제 시장과 다를 수
          있습니다. 계산 결과는 판단을 돕는 추정치이며 투자 권유가 아닙니다.
        </p>
        <p className="t-num shrink-0">© 2026 PlaceOS</p>
      </div>
    </div>
  </footer>
);
