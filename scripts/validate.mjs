// Checks the plugin's skills, docs and fixtures. No dependencies: `node scripts/validate.mjs`.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const errors = [];
const fail = (file, msg) => errors.push(`${relative(root, file)}: ${msg}`);

// Tools the Sabli MCP server offers, or that a skill may call only when available.
const TOOLS = new Set([
  "ask", "list_minds", "match_minds", "about_mind", "feedback", "founder_team",
  "ask_book", "review_page", "add_to_my_mind", "remove_from_my_mind", "my_skills",
  "save_grill_draft", "quote_ask", "start_my_mind",
]);

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const fields = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-z-]+):\s*(.*)$/);
    if (kv) fields[kv[1]] = kv[2];
  }
  return { fields, body: text.slice(m[0].length) };
}

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name === ".git" || name === "node_modules") return [];
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

// 1. Every skill: frontmatter, name, description, one h1, known tools.
const skillsDir = join(root, "skills");
const skills = readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory());
for (const dir of skills) {
  const file = join(skillsDir, dir, "SKILL.md");
  if (!existsSync(file)) { fail(file, "missing SKILL.md"); continue; }
  const text = readFileSync(file, "utf8");
  const fm = frontmatter(text);
  if (!fm) { fail(file, "no frontmatter"); continue; }
  const { fields, body } = fm;
  if (fields.name !== dir) fail(file, `name "${fields.name}" must match folder "${dir}"`);
  if (!fields.description || fields.description.length < 40) fail(file, "description missing or too short");
  if (fields.description && fields.description.length > 1024) fail(file, "description over 1024 characters");
  for (const key of Object.keys(fields)) {
    if (!["name", "description", "disable-model-invocation"].includes(key)) fail(file, `unknown frontmatter key "${key}"`);
  }
  if ("disable-model-invocation" in fields && fields["disable-model-invocation"] !== "true") {
    fail(file, "disable-model-invocation must be true when present");
  }
  const h1 = body.split("\n").filter((l) => /^# /.test(l));
  if (h1.length !== 1) fail(file, `expected one "# " title, found ${h1.length}`);
  for (const m of body.matchAll(/(?:[Cc]all(?:s|ing)?|then) `([a-z_]+)`|`([a-z_]+)` tool/g)) {
    const tool = m[1] || m[2];
    if (!TOOLS.has(tool)) fail(file, `unknown tool \`${tool}\``);
  }
}

// 2. The README lists every skill.
const readme = readFileSync(join(root, "README.md"), "utf8");
for (const dir of skills) {
  if (!readme.includes(`| \`${dir}\` |`)) fail(join(root, "README.md"), `skills table is missing \`${dir}\``);
}

// 3. Skills that run only on request keep the shared shape.
const ON_REQUEST = {
  "debrief-meeting": [
    "## 1. Get the meeting", "## 2. Pick the mind", "## 3. Price first", "## 4. The debrief",
    "## 5. Check the quotes", "## 6. The rules, saved only on a yes", "## 7. Close",
  ],
};
for (const [dir, headings] of Object.entries(ON_REQUEST)) {
  const file = join(skillsDir, dir, "SKILL.md");
  const text = readFileSync(file, "utf8");
  const fm = frontmatter(text);
  if (fm?.fields["disable-model-invocation"] !== "true") fail(file, "must set disable-model-invocation: true");
  let at = -1;
  for (const h of headings) {
    const i = text.indexOf(`\n${h}\n`);
    if (i < 0) fail(file, `missing heading "${h}"`);
    else if (i < at) fail(file, `heading "${h}" out of order`);
    else at = i;
  }
  for (const must of ["live: true", "verified: true", "/mcp", "`save_grill_draft`", "yes: true", "Answers come from an AI mind licensed from the expert"]) {
    if (!text.includes(must)) fail(file, `missing "${must}"`);
  }
}

// 3b. The two grill skills keep one shape, and both can start from scratch.
const GRILL = [
  "## 1. Something to show, or from scratch", "## 2. The rounds (4 by default)", "## 3. The closing review",
  "## 4. The next stage, one line at a time", "## 5. One offer, then stop", "## 6. A real expert's mind, only if they ask", "## 7. Close",
];
for (const dir of ["grill-a-design", "grill-a-prd"]) {
  const file = join(skillsDir, dir, "SKILL.md");
  const text = readFileSync(file, "utf8");
  if (frontmatter(text)?.fields["disable-model-invocation"] !== "true") fail(file, "must set disable-model-invocation: true");
  let at = -1;
  for (const h of GRILL) {
    const i = text.indexOf(`\n${h}\n`);
    if (i < 0) fail(file, `missing heading "${h}"`);
    else if (i < at) fail(file, `heading "${h}" out of order`);
    else at = i;
  }
  for (const must of ["or are you starting from scratch?", "**From scratch,** the four questions", "**From scratch,** the closing review", "Not decided yet.", "never make anything without a yes", "never call Sabli for a stage", "If they'd rather make it in another tool, give them the prompt instead", "live: true", "verified: true", "yes: true"]) {
    if (!text.includes(must)) fail(file, `missing "${must}"`);
  }
}

// 4. The debrief fixture: the sample has the sections, and every quote is in the transcript.
const fx = join(root, "tests", "fixtures", "debrief-meeting");
// Quote marks inside a quote may change style ("overdue" as 'overdue'); the words may not.
const norm = (t) => t.toLowerCase().replace(/["'\u2018\u2019\u201c\u201d]/g, "'");
const transcript = norm(readFileSync(join(fx, "customer-discovery-call.md"), "utf8"));
const sampleFile = join(fx, "sample-output.md");
const sample = readFileSync(sampleFile, "utf8");
const SECTIONS = ["## What the room missed", "## Polite lies and weak signals", "## The 1 question to ask next", "## Spoken rules"];
for (const s of SECTIONS) if (!sample.includes(`\n${s}\n`)) fail(sampleFile, `missing section "${s}"`);
if (!/licensed from .+, not by .+ personally/.test(sample)) fail(sampleFile, "missing the attribution line");
// The next question is the mind's own words, not a quote from the call.
const quoted = sample.replace(/## The 1 question to ask next[\s\S]*?(?=\n## )/, "");
// The sample is kept as returned; a phrase the mind put in quote marks that is not a quote is named in its header.
const notQuotes = [...sample.matchAll(/<!-- not a quote: "([^"]+)"/g)].map((m) => norm(m[1]));
let checked = 0;
for (const m of quoted.matchAll(/"([^"\n]+)"/g)) {
  const q = norm(m[1].trim().replace(/[.,?!]+$/, ""));
  if (q.length < 6 || notQuotes.includes(q) || m.index < sample.indexOf("-->")) continue;
  checked++;
  if (!transcript.includes(q)) fail(sampleFile, `quote not in the transcript: "${m[1]}"`);
}
if (checked < 5) fail(sampleFile, `expected at least 5 quotes from the call, found ${checked}`);

// A quote given to a role ("Designer: "...") must come from that role's own lines.
const raw = readFileSync(join(fx, "customer-discovery-call.md"), "utf8");
const said = {};
for (const line of raw.split("\n")) {
  const m = line.match(/^([A-Z][A-Za-z ]{0,20}): (.+)$/);
  if (m && !["Type"].includes(m[1])) said[m[1]] = (said[m[1]] || "") + "\n" + norm(m[2]);
}
let attributed = 0;
for (const m of quoted.matchAll(/\b([A-Z][A-Za-z]{1,20}): "([^"\n]+)"/g)) {
  if (!(m[1] in said)) continue;
  attributed++;
  const q = norm(m[2].trim().replace(/[.,?!]+$/, ""));
  if (!said[m[1]].includes(q)) fail(sampleFile, `"${m[2]}" is given to ${m[1]}, who didn't say it`);
}
if (attributed < 3) fail(sampleFile, `expected at least 3 quotes with their speaker, found ${attributed}`);

// 5. House style: no em dashes, no emojis.
for (const file of files(root)) {
  if (!/\.(md|json|mjs|yml)$/.test(file)) continue;
  const text = readFileSync(file, "utf8");
  if (text.includes("\u2014")) fail(file, "em dash");
  if (/\p{Extended_Pictographic}/u.test(text)) fail(file, "emoji");
}

if (errors.length) {
  console.error(errors.map((e) => `x ${e}`).join("\n"));
  process.exit(1);
}
console.log(`ok: ${skills.length} skills, README, debrief fixture (${checked} quotes, ${attributed} speakers checked), house style`);
