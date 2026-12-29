import { readFileSync, existsSync } from 'node:fs';

const db = JSON.parse(readFileSync(new URL('../db.json', import.meta.url), 'utf8'));
const checks = [];
const check = (name, ok) => checks.push([name, Boolean(ok)]);

check('db.json has at least 8 notices', db.notices?.length >= 8);
check('db.json has at least 6 events', db.events?.length >= 6);
check('every notice has title/description/category/date/status', db.notices.every((n) => n.title && n.description && n.category && n.date && n.status));
check('every event has title/description/date/time/venue/category/status', db.events.every((e) => e.title && e.description && e.date && e.time && e.venue && e.category && e.status));
check('at least one upcoming event by date', db.events.some((e) => new Date(`${e.date}T00:00:00`) >= new Date(new Date().toDateString())));
check('Events page exists', existsSync(new URL('../src/pages/Events.jsx', import.meta.url)));
check('API service uses Fetch', readFileSync(new URL('../src/services/api.js', import.meta.url), 'utf8').includes('fetch('));
const srcFiles = ['../src/pages/Home.jsx', '../src/pages/Notices.jsx', '../src/pages/Events.jsx'];
check('pages do not import db.json directly', srcFiles.every((f) => !readFileSync(new URL(f, import.meta.url), 'utf8').includes('db.json')));
check('.gitignore excludes node_modules', readFileSync(new URL('../.gitignore', import.meta.url), 'utf8').includes('node_modules'));

let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed += 1;
}
console.log(`\n${checks.length - failed}/${checks.length} checks passed (${db.notices.length} notices, ${db.events.length} events)`);
if (failed) process.exit(1);
