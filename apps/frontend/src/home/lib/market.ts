import { getMarketStats, METRIC_LABELS, type MarketStats } from '../../lib/marketData';
import { SEOUL_GU } from '../../lib/seoul';

export type MetricKey = keyof MarketStats;

export const metricLabel = (key: MetricKey) => METRIC_LABELS[key];

/** 구 단위 지표 — 앱과 같은 데이터 모듈(시드 기반 예시 데이터)을 쓴다 */
export const guStats = (guCode: string): MarketStats => getMarketStats(guCode, '', 'ALL');

export const metricByGu = (key: MetricKey): Record<string, number> =>
  Object.fromEntries(SEOUL_GU.map((gu) => [gu.code, guStats(gu.code)[key]]));

export const rankOf = (key: MetricKey, guCode: string, lowerIsBetter = false): number => {
  const values = SEOUL_GU.map((gu) => ({ code: gu.code, value: guStats(gu.code)[key] }));
  values.sort((a, b) => (lowerIsBetter ? a.value - b.value : b.value - a.value));
  return values.findIndex((item) => item.code === guCode) + 1;
};

export const DONG_COUNT = SEOUL_GU.reduce((sum, gu) => sum + gu.dongs.length, 0);
export const GU_COUNT = SEOUL_GU.length;
export const METRIC_COUNT = Object.keys(METRIC_LABELS).length;

export const guName = (code: string) => SEOUL_GU.find((gu) => gu.code === code)?.name ?? '';
