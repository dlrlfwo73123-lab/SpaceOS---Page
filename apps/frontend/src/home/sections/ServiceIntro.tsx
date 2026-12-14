import { Eyebrow } from '../ui/Eyebrow';
import { Arrow } from '../ui/Arrow';

const QUESTIONS = [
  {
    no: 'Q1',
    title: '어디에 열 것인가',
    body: '구·동 단위로 유동인구, 공실률, 임대시세, 3년 생존률을 같은 기준에 놓고 비교합니다. 마음에 둔 동네가 숫자로도 맞는지 먼저 확인합니다.',
    href: '#explore',
    cta: '상권 탐색',
  },
  {
    no: 'Q2',
    title: '얼마가 드는가',
    body: '보증금·권리금·인테리어·예비비를 나눠 계산하고, 그중 돌려받는 돈과 사라지는 돈을 구분합니다. 총액보다 그 구성이 계약 판단을 바꿉니다.',
    href: '#cost',
    cta: '입점 비용 계산',
  },
  {
    no: 'Q3',
    title: '버틸 수 있는가',
    body: '객단가와 하루 손님 수로 월 매출을 세우고, 손익분기점과 투자 회수 시점을 확인합니다. 낙관적인 가정이 어디서 무너지는지 미리 봅니다.',
    href: '#feasibility',
    cta: '사업성 검증',
  },
];

const KEYWORDS = ['PropTech', 'Commercial Real Estate', 'Location Intelligence', 'Business Analytics', 'Data-driven Decision'];

export const ServiceIntro = () => (
  <section id="service" aria-labelledby="service-title" className="bg-surface py-[var(--section-y-lg)]">
    <div className="container-page">
      <Eyebrow index="01">PlaceOS 서비스</Eyebrow>
      <h2 id="service-title" className="sr-only">PlaceOS 서비스 소개</h2>
      <p className="t-statement reveal mt-10 max-w-[22em]">
        창업 준비는 결국 세 가지 질문으로 모입니다.{' '}
        <span className="text-muted">어디에 열 것인가, 얼마가 드는가, 그리고 버틸 수 있는가.</span> PlaceOS는 이 질문을
        한 흐름으로 잇는 창업자의 작업 공간입니다.
      </p>

      <div className="grid-12 mt-[clamp(64px,8vw,120px)] gap-y-12">
        <aside className="reveal col-span-12 lg:col-span-4">
          <p className="max-w-[24rem] text-[16px] leading-[1.75] text-muted">
            새로 창업하는 분, 업종을 바꾸려는 분, 같은 업종으로 자리를 옮기려는 분을 위해 만들었습니다. 부동산을
            중개하지 않고 수수료도 받지 않습니다. 판단에 필요한 근거를 정리해 드릴 뿐입니다.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-2 gap-y-2" aria-label="핵심 영역">
            {KEYWORDS.map((keyword) => (
              <li key={keyword} className="t-label rounded-[2px] border border-line px-2 py-1 text-[11px] text-muted">
                {keyword}
              </li>
            ))}
          </ul>
        </aside>

        <ol className="col-span-12 border-t border-ink lg:col-span-7 lg:col-start-6">
          {QUESTIONS.map((question, index) => (
            <li
              key={question.no}
              className="reveal group grid grid-cols-[56px_1fr] gap-x-4 border-b border-line py-8 sm:grid-cols-[72px_1fr_auto] sm:gap-x-6"
              style={{ '--reveal-delay': `${index * 80}ms` } as React.CSSProperties}
            >
              <span className="t-label pt-2 text-muted">{question.no}</span>
              <div>
                <h3 className="t-h3">{question.title}</h3>
                <p className="mt-3 max-w-[34rem] text-[16px] leading-[1.75] text-muted">{question.body}</p>
              </div>
              <a
                href={question.href}
                className="focus-ring col-start-2 mt-5 inline-flex items-center gap-2 self-start rounded-[2px] text-[15px] font-[600] sm:col-start-3 sm:mt-1.5"
              >
                <span className="link-quiet">{question.cta}</span>
                <Arrow direction="down" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
