import { Eyebrow } from '../ui/Eyebrow';

const STEPS = [
  {
    title: '업종과 예산을 정합니다',
    body: '열고 싶은 업종과 쓸 수 있는 돈의 범위를 먼저 적습니다. 이 두 가지가 이후 모든 비교의 기준이 됩니다.',
    output: '업종 · 예산 범위',
  },
  {
    title: '상권을 비교해 후보 동을 고릅니다',
    body: '구 단위 지도에서 출발해 동 단위로 좁힙니다. 유동인구, 공실률, 업종별 생존률을 나란히 놓고 후보를 줄입니다.',
    output: '후보 상권 2~3곳',
  },
  {
    title: '빈 자리와 층을 확인합니다',
    body: '후보 동의 공실 매물을 지도에서 보고, 건물의 어느 층이 비었는지, 그 자리에 어떤 점포가 있었는지 이력을 봅니다.',
    output: '검토할 매물 목록',
  },
  {
    title: '비용과 사업성으로 결정합니다',
    body: '매물 조건을 넣어 초기 비용과 손익분기점을 계산합니다. 회수 기간이 감당할 만한지 확인한 뒤 건물주와 이야기합니다.',
    output: '입점 여부 판단 근거',
  },
];

export const ProcessSection = () => (
  <section id="process" aria-labelledby="process-title" className="border-t border-line bg-surface py-[var(--section-y-lg)]">
    <div className="container-page grid-12 gap-y-14">
      <div className="col-span-12 lg:col-span-4">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)]">
          <Eyebrow index="06">이용 방법</Eyebrow>
          <h2 id="process-title" className="t-h2 reveal mt-6">
            네 단계면
            <br />
            입점 검토가
            <br />
            끝납니다
          </h2>
          <p className="t-lead reveal mt-6 max-w-[24rem]">
            가입 없이 대시보드를 바로 열 수 있습니다. 시범 운영 기간에는 결제가 필요 없습니다.
          </p>
        </div>
      </div>

      <ol className="relative col-span-12 lg:col-span-7 lg:col-start-6">
        <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-px bg-line-strong" />
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="reveal relative grid grid-cols-[40px_1fr] gap-x-6 pb-14 last:pb-0 sm:gap-x-10"
            style={{ '--reveal-delay': `${index * 70}ms` } as React.CSSProperties}
          >
            <span
              aria-hidden="true"
              className={`t-label relative z-10 grid h-10 w-10 place-items-center rounded-[2px] border text-[13px] ${
                index === STEPS.length - 1 ? 'border-primary bg-accent text-ink' : 'border-line-strong bg-surface text-ink'
              }`}
            >
              0{index + 1}
            </span>
            <div className="pt-1">
              <h3 className="t-h3">
                <span className="sr-only">{index + 1}단계: </span>
                {step.title}
              </h3>
              <p className="mt-3 max-w-[36rem] text-[16px] leading-[1.75] text-muted">{step.body}</p>
              <p className="mt-5 inline-flex items-center gap-3 border-t border-line pt-3 text-[14px]">
                <span className="t-label text-muted">Output</span>
                <span className="font-[600]">{step.output}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
