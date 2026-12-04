type SiennaRuntime = typeof globalThis & { SIENNA_API_URL?: string };

export function siennaApiOrigin(): string {
  const value = (globalThis as SiennaRuntime).SIENNA_API_URL;
  return typeof value === 'string' ? value.trim().replace(/\/+$/, '') : '';
}

export function siennaApiUrl(path: string): string {
  return `${siennaApiOrigin()}${path}`;
}
