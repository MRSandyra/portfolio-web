/** Static social previews use the site's palette and project source data. */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { projects } from '../src/data/projects.js';
import { editorial } from '../src/data/editorial.js';
const C = { bg: '#f1eee7', ink: '#25241f', body: '#47463f', muted: '#68645b', accent: '#a13d2d', line: '#cec8bc' };
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
function wrap(text, maxChars = 30) {
  const lines = []; let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && (line + ' ' + word).length > maxChars) { lines.push(line); line = word; }
    else line += (line ? ' ' : '') + word;
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}
const pages = [
  { file: 'default', title: 'Data you can trace. AI you can question.', subtitle: 'Data pipelines, analytics, and applied AI.' },
  { file: 'projects', title: 'The work, and the reasoning.', subtitle: `${projects.length} projects, with their evidence and decisions.` },
  { file: 'resume', title: 'Muhammad Rizky Sandyra', subtitle: 'Data engineering · Analytics · Applied AI' },
  { file: 'contact', title: 'Have a problem worth examining?', subtitle: 'Roles, projects, and research collaboration.' },
  ...projects.map(project => ({ file: project.slug, title: project.shortTitle, subtitle: editorial[project.slug].subtitle })),
];
const out = new URL('../public/og/', import.meta.url);
await mkdir(out, { recursive: true });
for (const page of pages) {
  const lines = wrap(page.title);
  const subtitle = wrap(page.subtitle, 65).slice(0, 2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${C.bg}"/>
    <text x="72" y="76" fill="${C.ink}" font-family="Georgia,serif" font-size="28">Rizky Sandyra</text>
    <path d="M72 106h1056" stroke="${C.line}"/>
    ${lines.map((line, i) => `<text x="72" y="${216+i*82}" fill="${i===lines.length-1?C.accent:C.ink}" font-family="Georgia,serif" font-size="72" letter-spacing="-2">${esc(line)}</text>`).join('')}
    ${subtitle.map((line,i)=>`<text x="76" y="${448+i*34}" fill="${C.body}" font-family="'Segoe UI',sans-serif" font-size="25">${esc(line)}</text>`).join('')}
    <path d="M72 546h1056" stroke="${C.line}"/>
    <text x="76" y="588" fill="${C.muted}" font-family="'Segoe UI',sans-serif" font-size="20">mrsandyra.netlify.app</text>
  </svg>`;
  const image = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  await writeFile(new URL(page.file+'.png',out),image);
}
console.log(`${pages.length} social previews generated.`);
