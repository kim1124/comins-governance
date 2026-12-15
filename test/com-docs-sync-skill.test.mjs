import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const script = join(root, ".agents/skills/com-docs-sync/scripts/inventory.mjs");

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), "docs-sync-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const options = { cwd, encoding: "utf8", env: { PATH: process.env.PATH, GIT_CONFIG_NOSYSTEM: "1" } };
  const git = (...args) => execFileSync("git", args, options);
  git("clone", "--quiet", "--shared", "--no-checkout", root, ".");
  const write = (file, data) => {
    mkdirSync(dirname(join(cwd, file)), { recursive: true });
    writeFileSync(join(cwd, file), data);
  };
  write("package.json", JSON.stringify({
    name: "fixture", version: "0.1.0", scripts: { "docs:sync": "exit 1", "check:docs": "exit 1" },
  }));
  return { git, write, options, run: (...args) => JSON.parse(execFileSync(process.execPath, [script, ...args], options)) };
}

test("inventories staged, unstaged and new files without changing the working tree", t => {
  const { git, write, run } = fixture(t);
  write("docs/user/01-usage.md", "# Usage");
  write("src/index.ts", "export {}");
  git("add", "docs/user/01-usage.md", "src/index.ts");
  write("docs/ko/02-output.md", "# 출력");
  write("examples/usage.ts", "export {}");
  write("CHANGELOG.md", "## Unreleased\n## 0.1.0\n");
  git("add", "CHANGELOG.md");
  write("CHANGELOG.md", "## Unreleased\n## 0.1.0\n## Unreleased — candidate\n");
  const before = git("status", "--porcelain", "-uall");
  const result = run("HEAD");
  assert.equal(result.sourcesChanged, 2); // package.json and src/index.ts
  assert.equal(result.examplesChanged, 1);
  assert.deepEqual(result.missingPeers.sort(), ["docs/ko/01-usage.md", "docs/user/02-output.md"]);
  assert.deepEqual(result.changelog, { unreleased: [1, 3], duplicate: true, afterRelease: [3] });
  assert.deepEqual(result.scripts, ["docs:sync", "check:docs"]);
  assert.equal(git("status", "--porcelain", "-uall"), before);
  write("docs/ko/01-usage.md", "# 사용법");
  write("docs/user/02-output.md", "# Output");
  assert.deepEqual(run().missingPeers, []);
});

test("reports a staged guide even when the worktree cancels the addition", t => {
  const { write, git, run, options } = fixture(t);
  const guide = "docs/user/staged.md";
  write(guide, "# Staged only");
  git("add", guide);
  rmSync(join(options.cwd, guide));
  const result = run();
  assert.ok(result.documentsChanged.includes(guide));
  assert.ok(result.documentsWithIndexDifferences.includes(guide));
});

test("ignores fenced examples and refuses invalid revisions or nested roots", t => {
  const { write, run, options } = fixture(t);
  write("CHANGELOG.md", "## [Unreleased]\n## [v0.1.0]\n~~~md\n## Unreleased\n~~~\n```\n## 미출시\n```\n");
  assert.deepEqual(run().changelog, { unreleased: [1], duplicate: false, afterRelease: [] });
  assert.equal(spawnSync(process.execPath, [script, "--help"], options).status, 1);
  write("nested/package.json", "{}");
  assert.equal(spawnSync(process.execPath, [script], { ...options, cwd: join(options.cwd, "nested") }).status, 1);
});

test("includes site MDX, snapshots, examples and other product docs, pairing locales by document ID", t => {
  const { write, run } = fixture(t);
  write("package.json", JSON.stringify({ name: "comins-website", scripts: { "verify:site": "exit 1" } }));
  const ko = "src/content/docs/ko/docs/table";
  const en = "src/content/docs/en/docs/table";
  write(ko + "/api/reference.mdx", "# API");
  write(en + "/api/reference.md", "# API");
  write(ko + "/examples/edit.mdx", "# 편집");
  write("src/components/demos/Edit.astro", "<div />");
  write("docs/sources/guides.json", "{}");
  write("docs/inventory/sources.lock.json", "{}");
  write("packages/core/README.md", "# Core");
  write("docs/migration/next.md", "# Migration");
  const result = run();
  assert.deepEqual(result.missingPeers, [en + "/examples/edit.mdx"]);
  for (const path of [ko + "/api/reference.mdx", ko + "/examples/edit.mdx", "docs/sources/guides.json",
    "docs/inventory/sources.lock.json", "packages/core/README.md", "docs/migration/next.md"]) {
    assert.ok(result.documentsChanged.includes(path), path);
  }
  assert.ok(result.scripts.includes("verify:site"));
  assert.equal(result.examplesChanged, 2);
  write(en + "/examples/edit.mdx", "# Edit");
  assert.deepEqual(run().missingPeers, []);
});
