#!/usr/bin/env node
// Single source of truth: mandoo.json plus each skill folder.
// `node scripts/render.mjs` rewrites every generated file and block;
// `node scripts/render.mjs --check` writes nothing and exits 1 on drift.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHECK_ONLY = process.argv.slice(2).includes("--check");
const drift = [];
const rendered = new Set();

const abs = (rel) => path.join(ROOT, rel);
const has = (rel) => fs.existsSync(abs(rel));
const load = (rel) => fs.readFileSync(abs(rel), "utf8").replace(/\r\n/g, "\n");

function die(message) {
  console.error(`render: ${message}`);
  process.exit(1);
}

function put(rel, body) {
  const text = typeof body === "string" ? body : `${JSON.stringify(body, null, 2)}\n`;
  rendered.add(rel);
  if (has(rel) && load(rel) === text) return;
  if (CHECK_ONLY) {
    drift.push(`out of date: ${rel}`);
    return;
  }
  fs.mkdirSync(path.dirname(abs(rel)), { recursive: true });
  fs.writeFileSync(abs(rel), text);
  console.log(`wrote ${rel}`);
}

// ---------- skill folders ----------

// Only the frontmatter subset these skills use: one `key: value` per line,
// value plain, 'single-quoted', or "double-quoted". Anything else is rejected
// so a skill never parses differently here than in an agent's YAML loader.
function scalar(where, raw) {
  const v = raw.trim();
  if (v.startsWith("'")) {
    if (!/^'(?:[^']|'')*'$/.test(v)) die(`${where}: broken single-quoted value`);
    return v.slice(1, -1).replaceAll("''", "'");
  }
  if (v.startsWith('"')) {
    try {
      const s = JSON.parse(v);
      if (typeof s === "string") return s;
    } catch {}
    die(`${where}: broken double-quoted value`);
  }
  if (v === "" || /^[>|&*!%@`{[]/.test(v)) die(`${where}: use a one-line quoted value`);
  if (/: | #/.test(v)) die(`${where}: plain value contains ": " or " #"; quote it`);
  return v;
}

function readSkill(pluginPath, dir) {
  const rel = `${pluginPath}/skills/${dir}/SKILL.md`;
  if (!has(rel)) die(`${pluginPath}/skills/${dir}: folder has no SKILL.md`);
  const text = load(rel);
  const head = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!head) die(`${rel}: frontmatter must open and close with ---`);
  const meta = {};
  for (const line of head[1].split("\n")) {
    if (!line.trim()) continue;
    const kv = /^([a-z][a-z0-9-]*):(.*)$/.exec(line);
    if (!kv) die(`${rel}: unsupported frontmatter line: ${line}`);
    meta[kv[1]] = scalar(`${rel} ${kv[1]}`, kv[2]);
  }
  if (meta.name !== dir) die(`${rel}: name "${meta.name}" must equal the folder name`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(dir) || dir.length > 64) die(`${rel}: name must be lowercase-hyphenated, at most 64 chars`);
  const description = (meta.description ?? "").trim();
  if (!description || description.length > 1024) die(`${rel}: description must be 1-1024 chars`);
  const motto = /^> (.+)$/m.exec(text.slice(head[0].length));
  if (!motto) die(`${rel}: missing "> motto" line`);
  return { name: dir, rel, description, motto: motto[1].trim() };
}

function skillsOf(plugin, listed) {
  const dir = `${plugin.path}/skills`;
  const found = fs.readdirSync(abs(dir), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  const missing = listed.filter((s) => !found.includes(s.name)).map((s) => s.name);
  const unlisted = found.filter((n) => !listed.some((s) => s.name === n));
  if (missing.length) die(`mandoo.json lists skills with no folder: ${missing.join(", ")}`);
  if (unlisted.length) die(`skill folders missing from mandoo.json "skills": ${unlisted.join(", ")}`);
  return listed.map((s) => ({ ...s, ...readSkill(plugin.path, s.name) }));
}

// ---------- shared doc blocks ----------

const cell = (s) => String(s).replaceAll("|", "\\|");
const table = (head, rows) =>
  [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`)].join("\n") + "\n";

const COURSE = [
  "```",
  "clarify -> plan -> [grill-me] -> build -> [tidy] -> [review] -> verify -> commit",
  "                                                                  ^",
  "                                                        debug ----+",
  "[ ] = optional; handoff pauses or resumes at any step",
  "```",
  "",
].join("\n");

// The receipt is printed as Markdown (not in a code block); a trailing `\` is a
// CommonMark hard break that keeps the three lines from merging into one.
const RECEIPT = [
  "```markdown",
  "> 🥟 **Result** one line, what is now true\\",
  "> **Evidence** the command and its output, or file:line\\",
  '> **Next** the next skill, or "nothing"',
  "```",
  "",
].join("\n");

// Every skill and rule carries a `ko` translation for README.ko.md; a missing one fails the render.
function requireKo(cfg, skills) {
  for (const r of cfg.rules) if (!r.ko) die(`mandoo.json rule "${r.name}": missing "ko"`);
  for (const s of skills) {
    const missing = ["when", "motto", "example", "does"].filter((k) => !s.ko?.[k]);
    if (missing.length) die(`mandoo.json skill "${s.name}": missing ko.${missing.join(", ko.")}`);
  }
}

function blocksFor(cfg, skills) {
  return {
    course: COURSE,
    receipt: RECEIPT,
    "skills-ko": table(["스킬", "언제", "모토"], skills.map((s) => [`\`${s.name}\``, s.ko.when, `*${s.ko.motto}*`])),
    "rules-short-ko": table(["규칙", "뜻"], cfg.rules.map((r) => [`**${r.name}**`, r.ko])),
    "examples-ko": skills.map((s) => `- **\`${s.name}\`**: \`${s.ko.example}\`\n  - ${s.ko.does}`).join("\n") + "\n",
    rules: table(["Rule", "Meaning", "Breaks when"], cfg.rules.map((r) => [`**${r.name}**`, r.meaning, r.breaks])),
    "rules-short": table(["Rule", "Meaning"], cfg.rules.map((r) => [`**${r.name}**`, r.short])),
    "rules-list": cfg.rules.map((r) => `- **${r.name}**: ${r.meaning}`).join("\n") + "\n",
    skills: table(["Skill", "When to use", "Motto"], skills.map((s) => [`\`${s.name}\``, s.when, `*${s.motto}*`])),
    situations: table(["Situation", "Start with"], skills.filter((s) => s.name !== "guide").map((s) => [s.when, `\`${s.name}\``])),
    invoke: table(["Agent", "Form", "Example"], cfg.invoke.map((i) => [i.agents, `\`${i.form}\``, `\`${i.example}\``])),
    "invoke-list": cfg.invoke.map((i) => `- ${i.agents}: \`${i.form}\``).join("\n") + "\n",
    examples: skills.map((s) => `- **\`${s.name}\`**: \`${s.example}\`\n  - ${s.does}`).join("\n") + "\n",
  };
}

// Replaces the body of every <!-- render:NAME --> ... <!-- /render:NAME --> pair.
function fillBlocks(rel, blocks, required) {
  const text = load(rel);
  const opens = (text.match(/<!-- render:[a-z-]+ -->/g) ?? []).length;
  const seen = [];
  const out = text.replace(/<!-- render:([a-z-]+) -->\n[\s\S]*?<!-- \/render:\1 -->/g, (_, name) => {
    if (!(name in blocks)) die(`${rel}: unknown block "${name}"`);
    seen.push(name);
    return `<!-- render:${name} -->\n${blocks[name]}<!-- /render:${name} -->`;
  });
  if (seen.length !== opens) die(`${rel}: a render block is not closed`);
  const absent = required.filter((n) => !seen.includes(n));
  if (absent.length) die(`${rel}: missing block(s) ${absent.join(", ")}`);
  put(rel, out);
}

function pluginReadme(cfg, plugin, blocks) {
  return [
    "<!-- Generated by scripts/render.mjs from mandoo.json and the skill folders. Edit those, then rerender. -->",
    `# ${plugin.displayName}`,
    "",
    `*${cfg.description}*`,
    "",
    `Full documentation: ${cfg.homepage}`,
    "",
    "## The course",
    "",
    blocks.course + "",
    blocks.skills + "",
    "## Invoke",
    "",
    blocks.invoke + "",
    "## Examples",
    "",
    "Examples use `/mandoo:<skill>`; swap in your agent's form from **Invoke**.",
    "",
    blocks.examples + "",
    "## The mandoo way",
    "",
    blocks.rules + "",
    "## The receipt",
    "",
    "Every skill ends its run with this block. A question round in the middle of `clarify` or `grill-me` is not the end of the run and needs no receipt.",
    "",
    RECEIPT,
  ].join("\n");
}

// ---------- agent manifests ----------

function hermesEntry(skills) {
  const rows = skills.map((s) => `    (${JSON.stringify(s.name)}, ${JSON.stringify(s.description)}),`);
  return [
    "# Generated by scripts/render.mjs from the skill folders. Edit those, then rerender.",
    "from pathlib import Path",
    "",
    '_SKILLS_DIR = Path(__file__).resolve().parent / "skills"',
    "",
    "_SKILLS = (",
    ...rows,
    ")",
    "",
    "",
    "def register(ctx):",
    "    for name, description in _SKILLS:",
    '        ctx.register_skill(name, _SKILLS_DIR / name / "SKILL.md", description)',
    "",
  ].join("\n");
}

function renderPlugin(cfg, plugin, skills) {
  const { version, description, author, homepage, repository, license, keywords, category } = cfg;
  const { name, displayName } = plugin;
  const at = (rel) => `${plugin.path}/${rel}`;
  const common = { name, version, description, author, homepage, repository, license, keywords };

  if (plugin.logo && !has(at(plugin.logo))) die(`${plugin.path}: logo ${plugin.logo} not found`);

  put(at(".claude-plugin/plugin.json"), {
    $schema: "https://json.schemastore.org/claude-code-plugin-manifest.json",
    name, displayName, version, description, author, homepage, repository, license, keywords,
  });
  put(at(".antigravity-plugin/plugin.json"), {
    $schema: "https://antigravity.google/schemas/v1/plugin.json",
    name, displayName, version, description, author, homepage, repository, license, keywords,
    ...(plugin.logo ? { logo: plugin.logo } : {}),
    ...(plugin.suggestedPrompts?.length ? { suggestedPrompts: plugin.suggestedPrompts } : {}),
  });
  put(at(".codex-plugin/plugin.json"), {
    name, version, description, keywords, author,
    interface: { displayName, shortDescription: description, category },
  });
  put(at(".omp-plugin/plugin.json"), common);
  put(at(".cursor-plugin/plugin.json"), { ...common, category });
  put(at(".grok-plugin/plugin.json"), common);
  put(at(".kimi-plugin/plugin.json"), {
    name, version, description, keywords, homepage, license, author, skills: "./skills",
    interface: { displayName, shortDescription: description },
  });
  put(at(".devin-plugin/plugin.json"), { name, version, description });
  put(at("plugin.yaml"), [
    `name: ${JSON.stringify(name)}`,
    `version: ${JSON.stringify(version)}`,
    `description: ${JSON.stringify(description)}`,
    `author: ${JSON.stringify(author.name)}`,
    "manifest_version: 2",
    `license: ${JSON.stringify(license)}`,
    `tags: ${JSON.stringify(keywords)}`,
    "",
  ].join("\n"));
  put(at("__init__.py"), hermesEntry(skills));
}

function renderMarketplaces(cfg) {
  const { name, version, description, author, homepage, license, keywords, category } = cfg;
  const src = (p) => `./${p.path}`;
  const listing = (p) => ({ name: p.name, source: src(p), description, version, author, homepage, license, keywords, category });

  put(".claude-plugin/marketplace.json", {
    $schema: "https://json.schemastore.org/claude-code-marketplace.json",
    name, description, owner: author,
    plugins: cfg.plugins.map((p) => ({ name: p.name, source: src(p), description, version, author })),
  });
  put(".omp-plugin/marketplace.json", { name, owner: author, metadata: { description, version }, plugins: cfg.plugins.map(listing) });
  put(".cursor-plugin/marketplace.json", { name, owner: author, metadata: { description, version }, plugins: cfg.plugins.map(listing) });
  put(".grok-plugin/marketplace.json", {
    name, description, owner: { name: author.name },
    plugins: cfg.plugins.map((p) => ({ name: p.name, description, category, version, keywords, source: { type: "local", path: src(p) } })),
  });
  put(".kimi-plugin/marketplace.json", {
    version: "2",
    plugins: cfg.plugins.map((p) => ({ id: p.name, displayName: p.displayName, description, version, homepage, source: `.${src(p)}` })),
  });
  put(".devin-plugin/plugin.json", { name, version, description, skills: [], requiredPlugins: cfg.plugins.map(src) });
}

// Files inside a .<agent>-plugin/ folder that this script did not produce are leftovers.
function findLeftovers(bases) {
  const walk = (rel) =>
    fs.readdirSync(abs(rel), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${rel}/${e.name}`) : [`${rel}/${e.name}`]));
  for (const base of bases) {
    for (const e of fs.readdirSync(abs(base), { withFileTypes: true })) {
      if (!e.isDirectory() || !/^\.[a-z0-9]+-plugin$/.test(e.name)) continue;
      const dir = base === "." ? e.name : `${base}/${e.name}`;
      for (const file of walk(dir)) if (!rendered.has(file)) drift.push(`not produced by render (delete it or render it): ${file}`);
    }
  }
}

// ---------- main ----------

const cfg = JSON.parse(load("mandoo.json"));
if (cfg.plugins.length !== 1) die("docs blocks assume exactly one plugin in mandoo.json");
const plugin = cfg.plugins[0];
const skills = skillsOf(plugin, cfg.skills);
requireKo(cfg, skills);
const blocks = blocksFor(cfg, skills);

renderPlugin(cfg, plugin, skills);
renderMarketplaces(cfg);
put(`${plugin.path}/README.md`, pluginReadme(cfg, plugin, blocks));
fillBlocks("README.md", blocks, ["rules-short", "course", "skills", "invoke", "examples", "receipt"]);
fillBlocks("README.ko.md", blocks, ["rules-short-ko", "course", "skills-ko", "invoke", "examples-ko", "receipt"]);
fillBlocks("PRINCIPLES.md", blocks, ["rules", "receipt"]);
fillBlocks("PROMPT.md", blocks, ["rules-list", "course"]);
fillBlocks(`${plugin.path}/skills/guide/SKILL.md`, blocks, ["course", "situations", "invoke-list"]);
findLeftovers([".", plugin.path]);

if (drift.length) die(`${drift.length} problem(s):\n  ${drift.join("\n  ")}\nRun: node scripts/render.mjs`);
console.log(CHECK_ONLY ? "Generated files are up to date." : `Rendered ${skills.length} skills.`);
