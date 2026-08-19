// Verifies every external URL in the content layer and the resume file.
// Usage: node scripts/check-links.mjs   (exit 1 on any failure)
import { existsSync } from 'node:fs';
import { PROFILE } from '../src/data/profile.js';
import { FEATURED, MORE } from '../src/data/projects.js';
import { EDUCATION, CERTIFICATIONS, RESEARCH } from '../src/data/education.js';
import { EXPERIENCE } from '../src/data/experience.js';
import { walkStrings } from '../src/lib/text.js';

const TIMEOUT_MS = 20000;
const urls = new Set();
walkStrings({ PROFILE, FEATURED, MORE, EDUCATION, CERTIFICATIONS, RESEARCH, EXPERIENCE }, (s) => {
  if (/^https:\/\//.test(s)) urls.add(s);
});

let failed = 0;

const resumePath = `public${PROFILE.resume.path}`;
if (!existsSync(resumePath)) {
  console.log(`FAIL missing ${resumePath}`);
  failed += 1;
} else {
  console.log(`ok   file ${resumePath}`);
}

async function check(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (portfolio link check)' },
    });
    // LinkedIn returns 999 / 403 to bots; treat that as reachable.
    const ok = res.status < 400 || (/linkedin\.com/.test(url) && [403, 429, 999].includes(res.status));
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${res.status} ${url}`);
    return ok;
  } catch (e) {
    console.log(`FAIL err ${url} ${e.name === 'AbortError' ? 'timeout' : e.message}`);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

const results = await Promise.all([...urls].sort().map(check));
failed += results.filter((ok) => !ok).length;

console.log(failed ? `\n${failed} link(s) failed` : `\nall ${urls.size} links ok`);
process.exit(failed ? 1 : 0);
