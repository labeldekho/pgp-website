const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function photoSm(name: string): string {
  return `${BASE}/photos/${name}-sm.webp`;
}

export function photoLg(name: string): string {
  return `${BASE}/photos/${name}-lg.webp`;
}

export function photoName(ref: string): string {
  if (!ref) return '';
  return ref.replace(/\.[^.]+$/, '').replace(/^.*\//, '');
}
