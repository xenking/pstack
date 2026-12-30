import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import test from "node:test";

const ROOT = resolve(import.meta.dirname, "..");
const MAX_SKILL_BYTES = 32 * 1024;
const LINK_RE = /\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;

function parseYamlFrontmatter(text) {
  if (!text.startsWith("---\n")) return null;
  const end = text.indexOf("\n---\n", 4);
  if (end === -1) return null;
  const block = text.slice(4, end);
  const out = execFileSync(
    "ruby",
    ["-ryaml", "-rjson", "-e", "data = YAML.safe_load(STDIN.read, permitted_classes: [], aliases: false); abort 'frontmatter must be a mapping' unless data.is_a?(Hash); puts JSON.generate(data)"],
    { input: block, encoding: "utf8" },
  );
  return JSON.parse(out);
}

function validateSkillEntry(name, text, seen) {
  const fm = parseYamlFrontmatter(text);
  assert.ok(fm && typeof fm === "object", `invalid YAML frontmatter in ${name}`);
  assert.ok(typeof fm.name === "string" && fm.name.trim().length > 0, `missing string name in ${name}`);
  assert.ok(
    typeof fm.description === "string" && fm.description.trim().length > 0,
    `missing string description in ${name}`,
  );
  assert.ok(!seen.has(fm.name), `duplicate skill name: ${fm.name}`);
  seen.add(fm.name);
}

test("plugin manifests parse and share name/version", () => {
  const main = JSON.parse(readFileSync(join(ROOT, "plugin.json"), "utf8"));
  const cursor = JSON.parse(readFileSync(join(ROOT, ".cursor-plugin/plugin.json"), "utf8"));
  assert.equal(main.name, cursor.name);
  assert.equal(main.version, cursor.version);
});

test("every skill has valid YAML frontmatter, unique name, and fits byte budget", () => {
  const skillsDir = join(ROOT, "skills");
  const seen = new Set();
  const entries = readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  assert.ok(entries.length > 0, "expected skills in skills/");
  for (const entry of entries) {
    const skillMd = join(skillsDir, entry.name, "SKILL.md");
    assert.ok(existsSync(skillMd), `missing SKILL.md in ${entry.name}`);
    const bytes = statSync(skillMd).size;
    assert.ok(bytes <= MAX_SKILL_BYTES, `${entry.name}/SKILL.md exceeds ${MAX_SKILL_BYTES} bytes (${bytes})`);
    validateSkillEntry(entry.name, readFileSync(skillMd, "utf8"), seen);
  }
});

test("frontmatter validator rejects malformed YAML and quoted duplicate names", () => {
  assert.throws(() => validateSkillEntry("bad-quote", '---\nname: "unterminated\ndescription: ok\n---\n', new Set()));
  assert.throws(() => validateSkillEntry("bad-seq", "---\nname: ok\ndescription: [broken\n---\n", new Set()));
  const seen = new Set();
  validateSkillEntry("first", "---\nname: example\ndescription: one\n---\n", seen);
  assert.throws(() => validateSkillEntry("second", '---\nname: "example"\ndescription: two\n---\n', seen));
});

test("relative markdown links in SKILL.md files resolve", () => {
  const skillsDir = join(ROOT, "skills");
  const broken = [];
  for (const entry of readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    const skillMd = join(skillsDir, entry.name, "SKILL.md");
    const text = readFileSync(skillMd, "utf8").replace(/```[\s\S]*?```/g, "");
    for (const match of text.matchAll(LINK_RE)) {
      const target = match[1].split("#")[0];
      if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("/")) continue;
      if (!existsSync(resolve(dirname(skillMd), target))) {
        broken.push(`skills/${entry.name}/SKILL.md -> ${target}`);
      }
    }
  }
  assert.deepEqual(broken, []);
});
