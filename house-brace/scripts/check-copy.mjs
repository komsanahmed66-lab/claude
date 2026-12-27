// Verifies the typed dictionaries in src/content/*.ts against copy/*.md:
//  1. every line of the copy appears in the dictionary, character for character;
//  2. the dictionary has no visible text that is not in the copy.
// Run: npm run check:copy

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { en } = await import(path.join(root, 'src/content/en.ts'));
const { ar } = await import(path.join(root, 'src/content/ar.ts'));
const { fr } = await import(path.join(root, 'src/content/fr.ts'));
const { contact } = await import(path.join(root, 'src/content/site.ts'));

const norm = (s) => s.replace(/\s+/g, ' ').trim();

function copyLines(md) {
  const sections = {};
  let current = null;
  for (const raw of md.split('\n')) {
    const h = raw.match(/^## (\S+)/);
    if (h) {
      current = h[1];
      sections[current] = [];
      continue;
    }
    const b = raw.match(/^- (.*)$/);
    if (b && current) {
      // **...** marks a heading in the copy; the inner *...* accent is kept.
      sections[current].push(norm(b[1].replace(/^\*\*(.*)\*\*$/, '$1')));
    }
  }
  return sections;
}

function visibleStrings(dict) {
  // meta, the WhatsApp and email prefills and the menu labels are not page copy.
  const page = { ...dict };
  delete page.meta;
  delete page.whatsappInterest;
  delete page.whatsappDiscovery;
  delete page.nav;
  const out = [];
  const walk = (v) => {
    if (typeof v === 'string') out.push(norm(v));
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(page);
  return out;
}

const contactParts = new Set([
  contact.email,
  contact.instagram.handle,
  contact.phone.display,
]);

let failures = 0;
for (const [code, dict] of Object.entries({ en, ar, fr })) {
  const md = await readFile(path.join(root, `copy/copy-${code}.md`), 'utf8');
  const sections = copyLines(md);
  const dictStrings = visibleStrings(dict);
  const dictSet = new Set(dictStrings);
  const copySet = new Set();

  for (const [section, lines] of Object.entries(sections)) {
    for (const line of lines) {
      if (section === 'closing' && line.includes('@')) {
        // Contact lines are rendered from src/content/site.ts.
        for (const part of line.split('·').map((p) => p.trim())) {
          if (!contactParts.has(part)) {
            console.error(`[${code}] closing: "${part}" does not match site.ts contact details`);
            failures++;
          }
        }
        continue;
      }
      if (section === 'closing' && /^\+\d/.test(line)) {
        for (const part of line.split('·').map((p) => p.trim())) {
          if (!contactParts.has(part)) {
            console.error(`[${code}] closing: "${part}" does not match site.ts contact details`);
            failures++;
          }
        }
        continue;
      }
      copySet.add(line);
      if (!dictSet.has(line)) {
        console.error(`[${code}] ${section}: missing or altered in dictionary:\n    "${line}"`);
        failures++;
      }
    }
  }
  for (const s of dictStrings) {
    if (!copySet.has(s)) {
      console.error(`[${code}] dictionary text not found in copy-${code}.md:\n    "${s}"`);
      failures++;
    }
  }
  console.log(`[${code}] ${copySet.size} copy lines checked`);
}

if (failures) {
  console.error(`\n${failures} copy mismatch(es).`);
  process.exit(1);
}
console.log('Copy matches copy/*.md exactly.');
