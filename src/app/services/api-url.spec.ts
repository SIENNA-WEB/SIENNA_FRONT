import { afterEach, describe, expect, it } from 'vitest';
import { siennaApiOrigin, siennaApiUrl } from './api-url';

const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'SIENNA_API_URL');

afterEach(() => {
  if (descriptor) Object.defineProperty(globalThis, 'SIENNA_API_URL', descriptor);
  else delete (globalThis as typeof globalThis & { SIENNA_API_URL?: string }).SIENNA_API_URL;
});

describe('Sienna API URL configuration', () => {
  it('keeps same-origin API paths when no public origin is configured', () => {
    delete (globalThis as typeof globalThis & { SIENNA_API_URL?: string }).SIENNA_API_URL;
    expect(siennaApiOrigin()).toBe('');
    expect(siennaApiUrl('/api/v1/health')).toBe('/api/v1/health');
  });

  it('uses the configured origin for API calls', () => {
    (globalThis as typeof globalThis & { SIENNA_API_URL?: string }).SIENNA_API_URL = 'https://demo.trycloudflare.com/';
    expect(siennaApiOrigin()).toBe('https://demo.trycloudflare.com');
    expect(siennaApiUrl('/api/v1/health')).toBe('https://demo.trycloudflare.com/api/v1/health');
  });
});
