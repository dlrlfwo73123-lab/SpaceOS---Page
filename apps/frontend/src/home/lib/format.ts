const krNumber = new Intl.NumberFormat('ko-KR');

export const formatNumber = (value: number, fractionDigits = 0): string =>
  new Intl.NumberFormat('ko-KR', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);

/** 만원 단위 금액을 "1억 2,340만원" 형태로 */
export const formatManwon = (manwon: number): string => {
  const rounded = Math.round(manwon);
  const sign = rounded < 0 ? '−' : '';
  const abs = Math.abs(rounded);
  const eok = Math.floor(abs / 10000);
  const rest = abs % 10000;
  if (eok === 0) return `${sign}${krNumber.format(rest)}만원`;
  if (rest === 0) return `${sign}${eok}억원`;
  return `${sign}${eok}억 ${krNumber.format(rest)}만원`;
};

/** 숫자와 단위를 분리해 타이포 위계를 다르게 줄 때 사용 */
export const splitManwon = (manwon: number): Array<{ value: string; unit: string }> => {
  const rounded = Math.round(manwon);
  const sign = rounded < 0 ? '−' : '';
  const abs = Math.abs(rounded);
  const eok = Math.floor(abs / 10000);
  const rest = abs % 10000;
  if (eok === 0) return [{ value: `${sign}${krNumber.format(rest)}`, unit: '만원' }];
  if (rest === 0) return [{ value: `${sign}${eok}`, unit: '억원' }];
  return [
    { value: `${sign}${eok}`, unit: '억' },
    { value: krNumber.format(rest), unit: '만원' },
  ];
};

export const formatWon = (won: number): string => `${krNumber.format(Math.round(won))}원`;
