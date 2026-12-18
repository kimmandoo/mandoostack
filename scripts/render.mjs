import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const cfg = JSON.parse(readFileSync(join(root, "mandoo.json"), "utf8"));
const stale = [];

function emit(rel, content) {
  const path = join(root, rel);
  const text = typeof content === "string" ? content : JSON.stringify(content, null, 2) + "\n";
  const current = existsSync(path) ? readFileSync(path, "utf8").replace(/\r\n/g, "\n") : null;
  if (current === text) return;
  if (check) return stale.push(rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

function unquote(file, key, raw) {
  if (raw.startsWith("'")) {
    if (raw.length < 2 || !raw.endsWith("'")) throw new Error(`${file}: unterminated single-quoted ${key}`);
    return raw.slice(1, -1).replace(/''/g, "'");
  }
  if (raw.startsWith('"')) {
    if (raw.length < 2 || !raw.endsWith('"')) throw new Error(`${file}: unterminated double-quoted ${key}`);
    return JSON.parse(raw);
  }
  return raw;
}

function frontmatter(file) {
  const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) throw new Error(`${file}: missing frontmatter`);
  const lines = match[1].split("\n");
  const fields = {};
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const at = line.indexOf(":");
    if (at < 0) throw new Error(`${file}: malformed frontmatter line "${line}"`);
    const key = line.slice(0, at).trim();
    const raw = line.slice(at + 1).trim();
    if (/^[>|][+-]?$/.test(raw)) {
      const block = [];
      while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || lines[i + 1] === "")) {
        block.push(lines[++i]);
      }
      const nonEmpty = block.filter((l) => l.trim().length > 0);
      if (!nonEmpty.length) throw new Error(`${file}: empty block scalar for "${key}"`);
      const indent = Math.min(...nonEmpty.map((l) => l.match(/^\s*/)[0].length));
      const stripped = block.map((l) => l.slice(indent));
      const joined = raw.startsWith(">")
        ? stripped.join("\n").replace(/([^\n])\n([^\n])/g, "$1 $2")
        : stripped.join("\n");
      fields[key] = raw.endsWith("-") ? joined.replace(/\n+$/, "") : joined.replace(/\n*$/, "\n");
    } else {
      fields[key] = unquote(file, key, raw);
    }
  }
  return fields;
}

const yamlString = (s) => JSON.stringify(s);
const { name, version, description, author, license, category, keywords, homepage, repository } = cfg;

const pluginInfo = cfg.plugins.map((p) => {
  const skillsDir = join(root, p.path, "skills");
  const dirs = readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  const orphan = dirs.find((d) => !existsSync(join(skillsDir, d.name, "SKILL.md")));
  if (orphan) throw new Error(`${p.path}/skills/${orphan.name}: folder has no SKILL.md; add one or delete the folder`);
  const skills = dirs
    .map((d) => {
      const skillFile = join(skillsDir, d.name, "SKILL.md");
      const fm = frontmatter(skillFile);
      if (fm.name !== d.name) throw new Error(`${p.path}/skills/${d.name}: name "${fm.name}" must match directory`);
      if (!fm.description || !fm.description.trim()) throw new Error(`${p.path}/skills/${d.name}: missing description`);
      return d.name;
    });
  if (p.logo && !existsSync(join(root, p.path, p.logo))) throw new Error(`${p.path}: logo ${p.logo} not found`);
  if (!existsSync(join(root, p.path, "README.md"))) throw new Error(`${p.path}: README.md not found`);
  return { ...p, skills };
});

for (const p of pluginInfo) {
  const base = { name: p.name, version, description, author, homepage, repository, license, keywords };

  emit(`${p.path}/.claude-plugin/plugin.json`, {
    $schema: "https://json.schemastore.org/claude-code-plugin-manifest.json",
    name: p.name, displayName: p.displayName, version, description, author, homepage, repository, license, keywords,
  });
  emit(`${p.path}/.cursor-plugin/plugin.json`, { ...base, category });
  emit(`${p.path}/.omp-plugin/plugin.json`, base);
  emit(`${p.path}/.grok-plugin/plugin.json`, base);
  emit(`${p.path}/.antigravity-plugin/plugin.json`, {
    $schema: "https://antigravity.google/schemas/v1/plugin.json",
    name: p.name, displayName: p.displayName, version, description, author, homepage, repository, license, keywords,
    ...(p.logo && { logo: p.logo }),
    ...(p.suggestedPrompts?.length && { suggestedPrompts: p.suggestedPrompts }),
  });
  emit(`${p.path}/.codex-plugin/plugin.json`, {
    name: p.name, version, description, keywords, author,
    interface: { displayName: p.displayName, shortDescription: description, category },
  });
  emit(`${p.path}/.kimi-plugin/plugin.json`, {
    name: p.name, version, description, keywords, homepage, license, author, skills: "./skills",
    interface: { displayName: p.displayName, shortDescription: description },
  });
  emit(`${p.path}/.devin-plugin/plugin.json`, { name: p.name, version, description });
  emit(`${p.path}/plugin.yaml`, [
    `name: ${yamlString(p.name)}`,
    `version: ${yamlString(version)}`,
    `description: ${yamlString(description)}`,
    `author: ${yamlString(author.name)}`,
    `manifest_version: 2`,
    `license: ${yamlString(license)}`,
    `tags: ${JSON.stringify(keywords)}`,
    "",
  ].join("\n"));
}

const entry = (p) => ({ name: p.name, source: `./${p.path}`, description, version, author, homepage, license, keywords, category });

emit(".claude-plugin/marketplace.json", {
  $schema: "https://json.schemastore.org/claude-code-marketplace.json",
  name, description, owner: author,
  plugins: pluginInfo.map((p) => ({ name: p.name, source: `./${p.path}`, description, version, author })),
});
emit(".cursor-plugin/marketplace.json", { name, owner: author, metadata: { description, version }, plugins: pluginInfo.map(entry) });
emit(".omp-plugin/marketplace.json", { name, owner: author, metadata: { description, version }, plugins: pluginInfo.map(entry) });
emit(".grok-plugin/marketplace.json", {
  name, description, owner: { name: author.name },
  plugins: pluginInfo.map((p) => ({ name: p.name, description, category, version, keywords, source: { type: "local", path: `./${p.path}` } })),
});
emit(".kimi-plugin/marketplace.json", {
  version: "2",
  plugins: pluginInfo.map((p) => ({ id: p.name, displayName: p.displayName, description, version, homepage, source: `../${p.path}` })),
});
emit(".devin-plugin/plugin.json", { name, version, description, skills: [], requiredPlugins: pluginInfo.map((p) => `./${p.path}`) });

if (stale.length) {
  console.error(`Stale generated files (run node scripts/render.mjs):\n  ${stale.join("\n  ")}`);
  process.exit(1);
}
console.log(check ? "Generated files are up to date." : `Rendered ${pluginInfo.reduce((n, p) => n + p.skills.length, 0)} skills.`);
