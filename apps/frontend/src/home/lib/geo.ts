import { GU_POLYGONS, type LL } from '../../lib/seoulBoundaries';
import { SEOUL_GU } from '../../lib/seoul';

export type GuShape = {
  code: string;
  name: string;
  d: string;
  centroid: [number, number];
};

export type SeoulGeometry = {
  width: number;
  height: number;
  shapes: GuShape[];
  project: (point: LL) => [number, number];
};

/* 위경도 → SVG 좌표. 서울 규모에선 위도 보정만 한 등장방형 투영으로 충분하다. */
export const buildSeoulGeometry = (width: number, padding = 0): SeoulGeometry => {
  const all = Object.values(GU_POLYGONS).flat();
  const lats = all.map(([lat]) => lat);
  const lngs = all.map(([, lng]) => lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const kx = Math.cos(((minLat + maxLat) / 2) * (Math.PI / 180));
  const spanX = (maxLng - minLng) * kx;
  const spanY = maxLat - minLat;
  const scale = (width - padding * 2) / spanX;
  const height = spanY * scale + padding * 2;

  const project = ([lat, lng]: LL): [number, number] => [
    padding + (lng - minLng) * kx * scale,
    padding + (maxLat - lat) * scale,
  ];

  const shapes = SEOUL_GU.flatMap((gu) => {
    const polygon = GU_POLYGONS[gu.code];
    if (!polygon) return [];
    const points = polygon.map(project);
    const d = `M${points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L')}Z`;
    const centroid = polygonCentroid(points);
    return [{ code: gu.code, name: gu.name, d, centroid }];
  });

  return { width, height, shapes, project };
};

const polygonCentroid = (points: Array<[number, number]>): [number, number] => {
  let area = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < points.length; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[(i + 1) % points.length];
    const cross = x0 * y1 - x1 * y0;
    area += cross;
    cx += (x0 + x1) * cross;
    cy += (y0 + y1) * cross;
  }
  if (area === 0) return points[0];
  return [cx / (3 * area), cy / (3 * area)];
};
