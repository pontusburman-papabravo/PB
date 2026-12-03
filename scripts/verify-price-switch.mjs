import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const switchAt = '2027-01-01T00:00:00+01:00';

const instants = [
  { iso: '2026-12-31T23:59:59+01:00', expectAfter: false, label: '31 dec 2026 23:59:59 Europe/Stockholm' },
  { iso: '2027-01-01T00:00:00+01:00', expectAfter: true, label: '1 jan 2027 00:00:00 Europe/Stockholm' },
  { iso: '2027-01-01T00:00:01+01:00', expectAfter: true, label: '1 jan 2027 00:00:01 Europe/Stockholm' },
  // Same instants in UTC, to catch a switch at UTC midnight instead of Stockholm midnight.
  { iso: '2026-12-31T22:59:59Z', expectAfter: false, label: '31 dec 2026 22:59:59 UTC (23:59:59 Stockholm)' },
  { iso: '2026-12-31T23:00:00Z', expectAfter: true, label: '31 dec 2026 23:00:00 UTC (00:00:00 Stockholm)' },
];

const enBefore =
  'Campaign price 249 SEK including VAT through 31 December 2026, then 399 SEK. One purchase gives 24 months of access. No automatic renewal.';
const enAfter = '399 SEK including VAT for 24 months of access. No automatic renewal.';
const svBefore =
  'Kampanjpris 249 kr inklusive moms till och med 31 december 2026, därefter 399 kr. Ett köp ger 24 månaders tillgång. Ingen automatisk förnyelse.';
const svAfter = '399 kr inklusive moms för 24 månaders tillgång. Ingen automatisk förnyelse.';
const enIphone = 'The free trial cannot currently be started in the iPhone app.';
const svIphone = 'Gratisperioden kan för närvarande inte startas i iPhone-appen.';
const enMsd =
  'A live product: web, iPhone and Android, on the App Store and Google Play, with onboarding and subscriptions in the stores. It is in active development.';
const svMsd =
  'En produkt i drift: webb, iPhone och Android, i App Store och Google Play, med onboarding och prenumerationer i butikerna. Den är i aktiv utveckling.';

const failures = [];

function fail(message) {
  failures.push(message);
}

function shouldShowAfterPrice(nowMs, at) {
  const when = Date.parse(at);
  return Number.isFinite(when) && nowMs >= when;
}

const siteJs = readFileSync(join(root, 'public/site.js'), 'utf8');
if (!siteJs.includes(`function shouldShowAfterPrice(nowMs, switchAt)`)) {
  fail('public/site.js is missing shouldShowAfterPrice');
}
if (!siteJs.includes('Number.isFinite(when) && nowMs >= when')) {
  fail('public/site.js does not switch at or after the cutoff instant');
}
if (!siteJs.includes("querySelectorAll('[data-pb-price-switch]')")) {
  fail('public/site.js does not look up data-pb-price-switch');
}

const productsTs = readFileSync(join(root, 'src/data/products.ts'), 'utf8');
const svTs = readFileSync(join(root, 'src/i18n/sv.ts'), 'utf8');
if (!productsTs.includes(`export const KORPASSET_PRICE_SWITCH_AT = '${switchAt}'`)) {
  fail('src/data/products.ts does not define the Stockholm cutoff instant');
}
if (!svTs.includes('KORPASSET_PRICE_SWITCH_AT')) {
  fail('src/i18n/sv.ts does not reuse KORPASSET_PRICE_SWITCH_AT');
}

for (const instant of instants) {
  const nowMs = Date.parse(instant.iso);
  const shown = shouldShowAfterPrice(nowMs, switchAt);
  if (shown !== instant.expectAfter) {
    fail(
      `${instant.label}: expected ${instant.expectAfter ? '399' : '249'} but shouldShowAfterPrice returned ${shown}`,
    );
  }
}

function runSiteJsAt(nowMs) {
  const current = {
    hidden: false,
    setAttribute(name) {
      if (name === 'hidden') this.hidden = true;
    },
    removeAttribute(name) {
      if (name === 'hidden') this.hidden = false;
    },
  };
  const next = {
    hidden: true,
    setAttribute(name) {
      if (name === 'hidden') this.hidden = true;
    },
    removeAttribute(name) {
      if (name === 'hidden') this.hidden = false;
    },
  };
  const rootEl = {
    getAttribute(name) {
      return name === 'data-pb-price-switch' ? switchAt : null;
    },
    querySelector(sel) {
      if (sel === '[data-pb-price-current]') return current;
      if (sel === '[data-pb-price-next]') return next;
      return null;
    },
  };
  const RealDate = Date;
  function FrozenDate(...args) {
    if (args.length === 0) return new RealDate(nowMs);
    return new RealDate(...args);
  }
  FrozenDate.now = () => nowMs;
  FrozenDate.parse = (value) => RealDate.parse(value);
  FrozenDate.UTC = RealDate.UTC;
  FrozenDate.nowMs = nowMs;

  const document = {
    querySelector() {
      return null;
    },
    querySelectorAll(sel) {
      if (sel === '[data-pb-price-switch]') return [rootEl];
      return [];
    },
    addEventListener() {},
  };

  vm.runInNewContext(siteJs, { document, Date: FrozenDate });
  return { currentHidden: current.hidden, nextHidden: next.hidden };
}

for (const instant of instants) {
  const nowMs = Date.parse(instant.iso);
  const result = runSiteJsAt(nowMs);
  const showingAfter = result.currentHidden && !result.nextHidden;
  const showingBefore = !result.currentHidden && result.nextHidden;
  if (instant.expectAfter && !showingAfter) {
    fail(`${instant.label}: site.js did not reveal the 399 text (current hidden=${result.currentHidden}, next hidden=${result.nextHidden})`);
  }
  if (!instant.expectAfter && !showingBefore) {
    fail(`${instant.label}: site.js did not keep the 249 text (current hidden=${result.currentHidden}, next hidden=${result.nextHidden})`);
  }
}

if (!existsSync(dist)) {
  fail('dist/ is missing. Run the production build first.');
} else {
  const pages = [
    {
      file: 'products.html',
      before: enBefore,
      after: enAfter,
      iphone: enIphone,
      otherStatus: enMsd,
      lead: 'Try Körpasset free for 3 days. Buy if you want to continue. ',
    },
    {
      file: 'sv/products.html',
      before: svBefore,
      after: svAfter,
      iphone: svIphone,
      otherStatus: svMsd,
      lead: 'Prova Körpasset gratis i 3 dagar. Köp om du vill fortsätta. ',
    },
  ];

  for (const page of pages) {
    const html = readFileSync(join(dist, page.file), 'utf8');
    const snippet = `${page.lead}<span data-pb-price-switch="${switchAt}"><span data-pb-price-current>${page.before}</span><span data-pb-price-next hidden>${page.after}</span></span> ${page.iphone}`;
    if (!html.includes(snippet)) {
      fail(`${page.file} is missing the expected tight price-switch markup`);
    }
    if (!html.includes(page.iphone)) {
      fail(`${page.file} is missing the unchanged iPhone sentence`);
    }
    if ((html.split(page.iphone).length - 1) !== 1) {
      fail(`${page.file} should contain the iPhone sentence exactly once`);
    }
    if (!html.includes(page.otherStatus)) {
      fail(`${page.file} changed the My Star Day status text`);
    }
    if (html.includes(`data-pb-price-switch`) && html.split('data-pb-price-switch').length - 1 !== 1) {
      fail(`${page.file} should have exactly one price switch`);
    }
  }

  for (const file of ['index.html', 'sv.html']) {
    const html = readFileSync(join(dist, file), 'utf8');
    if (html.includes('data-pb-price-switch')) {
      fail(`${file} should not include the price switch (status is not shown on the homepage)`);
    }
  }
}

if (failures.length) {
  for (const message of failures) console.error(`FAIL: ${message}`);
  process.exit(1);
}

console.log('Price switch checks passed:');
for (const instant of instants) {
  console.log(`  ${instant.label} → ${instant.expectAfter ? '399' : '249'}`);
}
console.log('  Built /products and /sv/products keep 249 visible and 399 hidden without JavaScript.');
console.log('  iPhone sentences and My Star Day status are unchanged.');
