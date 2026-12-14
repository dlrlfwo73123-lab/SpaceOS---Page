const base = import.meta.env.BASE_URL;

export const homeHref = base;

export const exploreHref = (guCode?: string): string =>
  guCode ? `${base}explore/?gu=${encodeURIComponent(guCode)}` : `${base}explore/`;
