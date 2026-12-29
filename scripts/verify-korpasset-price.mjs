import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const enPrice =
  'One-time payment with 24 months of access – no subscription. Current price is shown at korpasset.se.';
const svPrice =
  'Engångsbetalning med 24 månaders tillgång – ingen prenumeration. Aktuellt pris visas på korpasset.se.';
const enIphone = 'The free trial cannot currently be started in the iPhone app.';
const svIphone = 'Gratisperioden kan för närvarande inte startas i iPhone-appen.';
const enMsd =
  'A live product: web, iPhone and Android, on the App Store and Google Play, with onboarding and subscriptions in the stores. It is in active development.';
const svMsd =
  'En produkt i drift: webb, iPhone och Android, i App Store och Google Play, med onboarding och prenumerationer i butikerna. Den är i aktiv utveckling.';

const priceAmount = /\b(?:199|249|319|399)\b/;
const bannedPhrases = [
  'Campaign price',
  'Kampanjpris',
  'data-pb-price-switch',
  'data-pb-price-current',
  'data-pb-price-next',
  'KORPASSET_PRICE_SWITCH_AT',
];

const failures = [];

function fail(message) {
  failures.push(message);
}

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

if (!existsSync(dist)) {
  console.error('dist/ is missing. Run the production build first.');
  process.exit(1);
}

const pages = [
  {
    file: 'products.html',
    price: enPrice,
    iphone: enIphone,
    otherStatus: enMsd,
  },
  {
    file: 'sv/products.html',
    price: svPrice,
    iphone: svIphone,
    otherStatus: svMsd,
  },
];

for (const page of pages) {
  const html = readFileSync(join(dist, page.file), 'utf8');
  if (!html.includes(page.price)) {
    fail(`${page.file} is missing the price-neutral Körpasset sentence`);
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
}

const llms = readFileSync(join(dist, 'llms.txt'), 'utf8');
if (!llms.includes(enPrice)) {
  fail('llms.txt is missing the price-neutral Körpasset sentence');
}

const published = walk(dist).filter((path) =>
  /\.(html|txt|xml|js|json|webmanifest)$/i.test(path),
);
for (const path of published) {
  const text = readFileSync(path, 'utf8');
  const relative = path.slice(dist.length + 1);
  if (priceAmount.test(text) && /k[oö]rpasset/i.test(text)) {
    fail(`${relative} still contains a Körpasset price amount`);
  }
  for (const phrase of bannedPhrases) {
    if (text.includes(phrase)) {
      fail(`${relative} still contains “${phrase}”`);
    }
  }
}

const sourceFiles = [
  'src/data/products.ts',
  'src/i18n/sv.ts',
  'src/components/ProductCards.astro',
  'public/site.js',
  'public/llms.txt',
];
for (const file of sourceFiles) {
  const text = readFileSync(join(root, file), 'utf8');
  if (priceAmount.test(text) && /k[oö]rpasset/i.test(text)) {
    fail(`${file} still contains a Körpasset price amount`);
  }
  for (const phrase of bannedPhrases) {
    if (text.includes(phrase)) {
      fail(`${file} still contains “${phrase}”`);
    }
  }
}

if (failures.length) {
  for (const message of failures) console.error(`FAIL: ${message}`);
  process.exit(1);
}

console.log('Körpasset price checks passed:');
console.log('  /products and /sv/products refer to the current price on korpasset.se.');
console.log('  Generated HTML, llms.txt and related sources contain no Körpasset price amount.');
console.log('  iPhone sentences and My Star Day status are unchanged.');
