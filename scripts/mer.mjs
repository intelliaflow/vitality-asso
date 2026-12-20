// Fetches the week's tide and weather forecast from Open-Meteo and writes it to
// public/mer.json, served by the site itself (visitors never contact Open-Meteo).
// Never fails the build: without data the "La mer" panel simply stays hidden.
import { writeFile, rm } from 'node:fs/promises';
import { URL_METEO, URL_MER } from '../src/lib/mer-sources.mjs';

const cible = new URL('../public/mer.json', import.meta.url);

async function json(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

try {
  const [meteo, mer] = await Promise.all([json(URL_METEO), json(URL_MER)]);
  if (!Array.isArray(mer) || mer.length !== 2) throw new Error('unexpected marine response');
  const garder = (d) => ({ hourly: d.hourly });
  await writeFile(cible, JSON.stringify({
    genere: new Date().toISOString(),
    meteo: garder(meteo),
    mer: garder(mer[0]),
    brest: garder(mer[1]),
  }));
  console.log('mer.json written');
} catch (e) {
  await rm(cible, { force: true });
  console.warn(`mer.json skipped: ${e.message}`);
}
