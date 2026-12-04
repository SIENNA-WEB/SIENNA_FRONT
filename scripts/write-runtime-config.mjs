import { writeFile } from 'node:fs/promises';

const value = process.env.SIENNA_API_URL?.trim() ?? '';
let origin = '';

if (value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('SIENNA_API_URL must be a valid HTTPS origin.');
  }

  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SIENNA_API_URL must be an HTTPS origin without credentials, path, query, or fragment.');
  }

  origin = url.origin;
}

await writeFile(
  new URL('../public/sienna-runtime-config.js', import.meta.url),
  `globalThis.SIENNA_API_URL = ${JSON.stringify(origin)};\n`,
  'utf8',
);
