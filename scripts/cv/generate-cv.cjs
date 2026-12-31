// Genera public/cv.pdf (A4) a partir de scripts/cv/cv.html usando Chrome headless.
// Uso: node scripts/cv/generate-cv.cjs
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const root = path.resolve(__dirname, '..', '..');
const htmlPath = path.join(__dirname, 'cv.html');
const outPath = path.join(root, 'public', 'cv.pdf');

const candidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean);

const chrome = candidates.find((p) => fs.existsSync(p));
if (!chrome) {
  console.error('No se encontró Chrome/Edge. Define CHROME_PATH.');
  process.exit(1);
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
if (fs.existsSync(outPath)) fs.unlinkSync(outPath);

const result = spawnSync(
  chrome,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--no-pdf-header-footer',
    `--print-to-pdf=${outPath}`,
    pathToFileURL(htmlPath).href,
  ],
  { encoding: 'utf8', timeout: 60000 }
);

if (result.error) {
  console.error(result.error);
  process.exit(1);
}

if (!fs.existsSync(outPath)) {
  console.error('No se generó el PDF.');
  console.error(result.stderr || result.stdout);
  process.exit(1);
}

const size = fs.statSync(outPath).size;
console.log(`OK: public/cv.pdf (${(size / 1024).toFixed(1)} KB)`);
