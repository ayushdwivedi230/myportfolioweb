import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';

const output = path.resolve('dist');
const originSetting = process.env.VITE_SITE_URL?.trim();
const origin = originSetting ? new URL(originSetting) : null;
if (origin && (!['http:', 'https:'].includes(origin.protocol) || origin.href !== origin.origin + '/')) {
  throw new Error('VITE_SITE_URL must be an HTTP(S) origin with no path, credentials, query or fragment.');
}
const base = origin?.origin;
const indexPath = path.join(output, 'index.html');
const template = await readFile(indexPath, 'utf8');
const projectSource = await readFile('src/data/projects.ts', 'utf8');
const projectJS = ts.transpileModule(projectSource, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { projects } = await import('data:text/javascript;base64,' + Buffer.from(projectJS).toString('base64'));
const pages = [
  ...projects.map(project => ({ route: '/work/' + project.id, title: project.title, description: project.description })),
  { route: '/playground', title: 'Engineering Playground', description: 'Explore Dijkstra’s shortest-path algorithm, seat reservations, and order processing in interactive simulations.' },
];

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
function metadata(html, route, title, description) {
  if (title) {
    const escaped = escape(title + ' | Ayush Dwivedi');
    html = html.replace(/<title>[^<]*<\/title>/, () => '<title>' + escaped + '</title>');
    html = html.replace(/((?:og|twitter):title" content=")[^"]+/g, (_, prefix) => prefix + escaped);
    html = html.replace(/(description" content=")[^"]+/g, (_, prefix) => prefix + escape(description));
  }
  if (!base) return html;
  const canonical = base + route;
  return html.replace('</head>', () => '<link rel="canonical" href="' + canonical + '" />\n<meta property="og:url" content="' + canonical + '" />\n</head>')
    .replace(/((?:og|twitter):image" content=")\/og-preview.png/g, (_, prefix) => prefix + base + '/og-preview.png')
    .replace('"@type":"Person","name"', () => '"@type":"Person","url":"' + base + '/","name"');
}
await writeFile(indexPath, metadata(template, '/'));
await mkdir(path.join(output, 'work'), { recursive: true });
for (const { route, title, description } of pages) {
  await writeFile(path.join(output, route.slice(1) + '.html'), metadata(template, route, title, description));
}
if (base) {
  const urls = ['/', ...pages.map(page => page.route)].map(route => '<url><loc>' + escape(base + route) + '</loc></url>').join('\n');
  await writeFile(path.join(output, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n');
  await writeFile(path.join(output, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + base + '/sitemap.xml\n');
}
