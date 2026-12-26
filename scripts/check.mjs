// Checks the Skill package in skill/lingo-night. This is a small extra check for CI;
// the official one is check-skill.mjs in UGREEN's uliya-skill-kit.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'skill', 'lingo-night');
const errors = [];
const files = readdirSync(root, { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile())
  .map((e) => join(e.parentPath, e.name));
const name = (f) => f.slice(root.length + 1);
const text = new Map(files.map((f) => [f, readFileSync(f, 'utf8')]));
const skill = text.get(join(root, 'SKILL.md')) ?? '';

if (!/^---\nname: lingo-night\ndescription: .+\n---\n/.test(skill)) errors.push('SKILL.md: bad frontmatter');
for (const h of ['Goal', 'Required input', 'Generation-time capability evidence', 'Workflow', 'Completion and failure']) {
  if (!skill.includes(`\n# ${h}\n`)) errors.push(`SKILL.md: missing section "${h}"`);
}
const experts = new Set([...skill.matchAll(/^- `[\w-]+` → `([\w-]+)`$/gm)].map((m) => m[1]));
const linked = new Set(['SKILL.md']);

for (const [f, body] of text) {
  if (!f.endsWith('.md')) errors.push(`${name(f)}: only Markdown files are allowed`);
  for (const [, target] of body.matchAll(/\]\((?!https?:)([^)#]+)\)/g)) {
    const to = join(dirname(f), target);
    if (existsSync(to)) linked.add(name(to));
    else errors.push(`${name(f)}: broken link ${target}`);
  }
  body.split('\n').forEach((line, i) => {
    const at = `${name(f)}:${i + 1}`;
    if (!line.includes('delegate --')) return;
    const m = line.match(/^ +`delegate --target ([\w-]+) --instruction '([^']+)'`$/);
    if (!m) errors.push(`${at}: malformed delegation`);
    else if (!experts.has(m[1])) errors.push(`${at}: ${m[1]} is not in the capability evidence`);
    else if (/<[^>]+>/.test(m[2])) errors.push(`${at}: placeholder in an instruction`);
  });
  // Numbered steps must count up, so that "step 3" in the text points at the right one.
  let last = 0;
  for (const line of body.split('\n')) {
    if (line.startsWith('#')) last = 0;
    const n = Number(line.match(/^(\d+)\. /)?.[1]);
    if (!n) continue;
    if (n !== last + 1 && n !== 1) errors.push(`${name(f)}: step ${n} after step ${last}`);
    last = n;
  }
}
for (const f of files) if (!linked.has(name(f))) errors.push(`${name(f)}: not linked from any file`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${files.length} files, ${experts.size} experts`);
