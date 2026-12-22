import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const skillRoot = join(root, ".agents", "skills", "comins-reference");
const skill = readFileSync(join(skillRoot, "SKILL.md"), "utf8");
const openaiYaml = readFileSync(join(skillRoot, "agents", "openai.yaml"), "utf8");

test("defines the focused Comins guidance initialization and update triggers", () => {
  assert.match(skill, /^name: comins-reference$/m);
  assert.match(skill, /^description: Use when /m);
  assert.match(skill, /new independent Comins module/i);
  assert.match(skill, /shared governance guidance changes/i);
  assert.doesNotMatch(skill, /TODO|TBD|FIXME/);
  assert.ok(skill.split(/\s+/).length < 500);
});

test("routes initialization and marked updates through the deterministic helper", () => {
  assert.match(skill, /scripts\/sync-guidance\.mjs init --target/);
  assert.match(skill, /scripts\/sync-guidance\.mjs update --target/);
  assert.ok(skill.includes("git fetch --no-tags origin refs/heads/main:refs/remotes/origin/main"));
  assert.match(skill, /git show <sha>:<path>/);
  assert.match(skill, /--expected-main <sha>$/m);
  assert.doesNotMatch(skill, /--with-roles/);
  assert.match(skill, /run settings such as `sandbox_mode` to a module-owned\s+agent file/);
  assert.match(skill, /retired `comins_\*` role files but never\s+deletes them/);
  assert.doesNotMatch(skill, /version-mismatch stop/);
  assert.match(skill, /COMINS_CONTRACT\.md/);
  assert.match(skill, /CHANGELOG\.md/);
  assert.match(skill, /templates\/module\/AGENTS\.template\.md/);
  assert.match(skill, /templates\/module\/\.codex\/config\.toml/);
  assert.match(skill, /repository trust/i);
  assert.match(skill, /preserve[^\n]*module-specific guidance/i);
  assert.match(skill, /only existing sources needed/i);
  assert.match(skill, /guidance\/config alone/i);
});

test("fails closed for legacy guidance and protects external operations", () => {
  assert.match(skill, /unmarked[^\n]*reviewed[^\n]*migration/i);
  assert.match(skill, /Refuse symlinked managed surfaces/i);
  assert.match(skill, /Do not[^\n]*push[^\n]*merge[^\n]*publish/i);
  assert.match(skill, /explicit maintainer request/i);
});

test("exposes the requested user-facing skill metadata", () => {
  assert.match(openaiYaml, /display_name: "Comins-reference"/);
  assert.match(openaiYaml, /short_description: "Sync Comins guidance and project config"/);
  assert.match(openaiYaml, /default_prompt: "Use \$comins-reference /);
});
