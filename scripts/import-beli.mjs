#!/usr/bin/env node
// Import Beli data into the café dataset.
//
//   1. Refresh the private export:   cd ~/beli-export && .venv/bin/python -I build.py
//   2. Import into the site:         npm run import:beli [-- path/to/beli-full.json]
//
// Reads the private full export (never committed), applies the publishing
// rules in scripts/beli.config.mjs, and writes src/data/cafe/restaurants.json
// with only the fields the café needs. Also writes caption-review.md next to
// the private export so free text can be reviewed before it is published.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './beli.config.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src/data/cafe/restaurants.json');
const SOURCE = path.resolve(
  (process.argv[2] || process.env.BELI_EXPORT || '~/beli-export/private/beli-full.json').replace(/^~(?=$|\/)/, os.homedir()),
);

const PRICE = { $: 1, $$: 2, $$$: 3, $$$$: 4 };

const clean = (s) => (typeof s === 'string' ? s.replace(/\s+/g, ' ').trim() : '') || null;
const fold = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
const slug = (s) => fold(s).replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const uniq = (xs) => [...new Map(xs.filter(Boolean).map((x) => [fold(x), x])).values()];

// "Austin, TX" -> { city: "Austin", region: "TX" }; "Milan" -> { city: "Milan" }
function splitCity(raw) {
  const m = /^(.*),\s*([A-Z]{2})$/.exec(raw);
  return m ? { city: m[1], region: m[2] } : { city: raw, region: null };
}

function httpsUrl(u) {
  try {
    const url = new URL(u);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

function main() {
  if (!fs.existsSync(SOURCE)) {
    console.error(`No export at ${SOURCE}. Run build.py in ~/beli-export first, or pass a path.`);
    process.exit(1);
  }
  const raw = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));
  const hidden = new Set(config.hide.map(String));
  const withheld = new Set(config.withheldCaptions.map(fold));
  const problems = [...(raw.problems || [])];

  // Normalize and deduplicate. Same place = same name + city + category;
  // the same name in two cities is two locations, not a duplicate.
  const byKey = new Map();
  for (const r of raw.ranked) {
    if (hidden.has(String(r.business_id))) continue;
    const name = clean(r.name);
    const { city, region } = splitCity(clean(r.city) || '');
    const key = [fold(name), fold(city), r.category].join('|');
    const rec = {
      id: '',
      name,
      category: r.category,
      rank: r.rank,
      score: r.score == null ? null : Math.round(r.score * 10) / 10,
      neighborhood: clean(r.neighborhood),
      city,
      region,
      country: clean(r.country),
      cuisines: uniq((r.cuisines || []).map(clean)),
      price: PRICE[r.price] ?? null,
      tags: uniq((r.tags || []).map(clean)),
      website: r.website ? httpsUrl(r.website) : null,
      _lat: r.lat,
      _lng: r.lng,
    };
    if (config.publish.notes && clean(r.note)) rec.note = clean(r.note);
    if (config.publish.favoriteDishes) {
      const dishes = uniq((r.favorite_dishes || []).map(clean)).filter((d) => !withheld.has(fold(d)));
      if (dishes.length) rec.favoriteDishes = dishes;
    }
    const prev = byKey.get(key);
    if (prev) {
      problems.push(`duplicate: ${name} (${city}, ${r.category}); kept the better rank`);
      if (prev.rank <= rec.rank) continue;
    }
    byKey.set(key, rec);
  }

  const restaurants = [...byKey.values()];
  const used = new Set();
  for (const r of restaurants) {
    let id = slug(`${r.name} ${r.city}`);
    if (used.has(id)) id = slug(`${r.name} ${r.city} ${r.category}`);
    used.add(id);
    r.id = id;
  }

  // City-level aggregates for the wall map. Per-place coordinates are not
  // published; each city gets one rounded centroid.
  const cityMap = new Map();
  for (const r of restaurants) {
    const k = `${r.city}|${r.region ?? ''}|${r.country}`;
    const c = cityMap.get(k) ?? { city: r.city, region: r.region, country: r.country, count: 0, lat: 0, lng: 0 };
    c.count += 1;
    c.lat += r._lat;
    c.lng += r._lng;
    cityMap.set(k, c);
  }
  const cities = [...cityMap.values()]
    .map((c) => ({ ...c, lat: +(c.lat / c.count).toFixed(1), lng: +(c.lng / c.count).toFixed(1) }))
    .sort((a, b) => b.count - a.count || a.city.localeCompare(b.city));
  for (const r of restaurants) {
    delete r._lat;
    delete r._lng;
  }

  const order = ['Restaurants', 'Coffee & Tea', 'Bakeries', 'Dessert', 'Bars'];
  restaurants.sort(
    (a, b) => order.indexOf(a.category) - order.indexOf(b.category) || a.rank - b.rank,
  );

  const out = {
    source: 'Beli',
    exportedOn: raw.exported_at?.slice(0, 10) ?? null,
    count: restaurants.length,
    categories: order.filter((c) => restaurants.some((r) => r.category === c)),
    restaurants,
    cities,
  };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out) + '\n');

  writeReview(raw.ranked, hidden);

  console.log(
    `Wrote ${path.relative(ROOT, OUT)}: ${out.count} places, ${cities.length} cities` +
      ` (${raw.ranked.length - out.count} hidden or merged).` +
      ` Notes ${config.publish.notes ? 'published' : 'withheld'},` +
      ` favorite dishes ${config.publish.favoriteDishes ? 'published' : 'withheld'}.`,
  );
  if (problems.length) {
    console.warn('Problems:\n  ' + problems.join('\n  '));
    process.exitCode = 1;
  }
}

// Private review sheet: every note and caption, with simple flags. Written
// beside the raw export, never into the repo.
function writeReview(ranked, hidden) {
  const people = /\b(mom|dad|sister|brother|friends?|boyfriend|girlfriend|bf|gf|roommate|birthday|anniversary|[A-Z][a-z]+ (got|ordered|had|said))\b/;
  const lines = ['# Café captions review', '', 'Flags: PERSON = may mention someone else; LOW = score under 4.', ''];
  for (const r of ranked) {
    if (hidden.has(String(r.business_id))) continue;
    const texts = [
      ...(r.note ? [['note', r.note]] : []),
      ...(r.favorite_dishes || []).map((d) => ['favorite dish', d]),
    ];
    if (!texts.length) continue;
    lines.push(`## ${r.name} (${r.city}) · ${r.category} #${r.rank} · ${r.score}`);
    for (const [kind, t] of texts) {
      const flags = [people.test(t) && 'PERSON', r.score < 4 && 'LOW'].filter(Boolean);
      lines.push(`- ${kind}${flags.length ? ` [${flags.join(', ')}]` : ''}: ${t.replace(/\n+/g, ' / ')}`);
    }
    lines.push('');
  }
  const dest = path.join(path.dirname(SOURCE), 'caption-review.md');
  fs.writeFileSync(dest, lines.join('\n'), { mode: 0o600 });
  console.log(`Review sheet: ${dest}`);
}

main();
