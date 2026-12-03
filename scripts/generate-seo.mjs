import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const siteUrl = process.env.VITE_SITE_URL?.trim().replace(/\/+$/, '');
const output = path.resolve('dist');

if (!siteUrl) {
  console.warn('VITE_SITE_URL is unset; canonical, sitemap, and absolute social URLs are skipped.');
  process.exit(0);
}

let parsed;
try {
  parsed = new URL(siteUrl);
  if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('URL must use HTTP or HTTPS.');
} catch (error) {
  console.error(`Invalid VITE_SITE_URL: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}

const canonical = `${siteUrl}/`;
const socialImage = `${siteUrl}/og-preview.png`;
const indexPath = path.join(output, 'index.html');
let html = await readFile(indexPath, 'utf8');
html = html.replace('</head>', `    <link rel="canonical" href="${canonical}" />\n    </head>`);
html = html.replace(/(<meta property="og:image" content=")[^"]+("\s*\/>)/, `$1${socialImage}$2`);
html = html.replace(/(<meta name="twitter:image" content=")[^"]+("\s*\/>)/, `$1${socialImage}$2`);
html = html.replace('"@type":"Person","name"', `"@type":"Person","url":"${canonical}","name"`);
await writeFile(indexPath, html);

const escapedCanonical = canonical.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
await writeFile(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapedCanonical}</loc></url></urlset>\n`);
await writeFile(path.join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
