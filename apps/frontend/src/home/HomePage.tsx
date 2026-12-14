import { useMemo, useState } from 'react';
import { SiteHeader } from './sections/SiteHeader';
import { Hero } from './sections/Hero';
import { ServiceIntro } from './sections/ServiceIntro';
import { ExploreSection } from './sections/ExploreSection';
import { COST_PRESETS, CostSection } from './sections/CostSection';
import { FeasibilitySection } from './sections/FeasibilitySection';
import { DataSection } from './sections/DataSection';
import { ProcessSection } from './sections/ProcessSection';
import { CtaSection } from './sections/CtaSection';
import { SiteFooter } from './sections/SiteFooter';
import { computeCost, computeFeasibility, type CostInputs, type FeasibilityInputs } from './lib/calc';
import { useReveal } from './hooks/useReveal';

const DEFAULT_FEASIBILITY: FeasibilityInputs = {
  ticketWon: 7500,
  dailyCustomers: 160,
  daysPerMonth: 28,
  costRatePct: 32,
  laborPerMonth: 650,
  otherPerMonth: 120,
};

export const HomePage = () => {
  useReveal();
  // 비용 계산 결과(월 고정비·회수할 돈)가 사업성 검증으로 그대로 이어지도록 상태를 여기서 들고 있는다
  const [costInputs, setCostInputs] = useState<CostInputs>(COST_PRESETS[0].inputs);
  const [feasibilityInputs, setFeasibilityInputs] = useState<FeasibilityInputs>(DEFAULT_FEASIBILITY);
  const cost = useMemo(() => computeCost(costInputs), [costInputs]);
  const feasibility = useMemo(
    () => computeFeasibility(feasibilityInputs, cost.monthlyFixed, cost.investmentToRecover),
    [feasibilityInputs, cost.monthlyFixed, cost.investmentToRecover],
  );

  return (
    <>
      <a href="#main" className="btn btn-ink sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60]">
        본문으로 건너뛰기
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ServiceIntro />
        <ExploreSection />
        <CostSection inputs={costInputs} onChange={setCostInputs} result={cost} />
        <FeasibilitySection inputs={feasibilityInputs} onChange={setFeasibilityInputs} result={feasibility} cost={cost} />
        <DataSection />
        <ProcessSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
};
