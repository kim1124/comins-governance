import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, readFileSync } from "node:fs";

const git = (...args) => execFileSync("git", ["--no-optional-locks", ...args], {
  encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 16 * 1024 * 1024,
});
const files = (...args) => git(...args).split("\0").filter(Boolean);
const read = path => {
  if (!lstatSync(path).isFile()) throw new Error();
  return readFileSync(path, "utf8");
};
const commit = ref => git("rev-parse", "--verify", "--end-of-options", ref + "^{commit}").trim();

function changelog(text) {
  const unreleased = [];
  let fence, firstRelease;
  for (const [index, line] of text.split(/\r?\n/).entries()) {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (marker && marker[1].startsWith(fence) && !marker[2].trim()) fence = null;
      continue;
    }
    if (marker) { fence = marker[1]; continue; }
    if (/^ {0,3}##\s+\[?(?:unreleased\b|미출시|미배포)/i.test(line)) unreleased.push(index + 1);
    if (/^ {0,3}##\s+\[?v?\d+\.\d+\.\d+\b/i.test(line)) firstRelease ??= index + 1;
  }
  return { unreleased, duplicate: unreleased.length > 1,
    afterRelease: unreleased.filter(line => line > firstRelease) };
}

try {
  if (process.argv.length > 3 || git("rev-parse", "--show-prefix").trim()) throw new Error();
  const pkg = JSON.parse(read("package.json"));
  const head = commit("HEAD");
  const base = commit(process.argv[2] ?? "HEAD");
  const diff = (...args) => files("diff", "--no-ext-diff", "--no-renames", "--name-only", "-z", ...args, "--");
  const unstaged = diff();
  const changed = [...new Set([
    ...diff("--cached", base),
    ...unstaged,
    ...files("ls-files", "--others", "--exclude-standard", "-z"),
  ])].sort();
  const pairs = [
    ["docs/user/", "docs/ko/"],
    ["src/content/docs/ko/", "src/content/docs/en/"],
  ];
  const guides = files("ls-files", "--cached", "--others", "--exclude-standard", "-z",
    "--", ...pairs.flat()).filter(path => /\.mdx?$/i.test(path) && existsSync(path));
  const docId = path => path.replace(/\.mdx?$/i, "");
  const peers = new Set(guides.map(docId));
  const missingPeers = [];
  for (const [left, right] of pairs) {
    for (const path of guides) {
      const peer = path.startsWith(left) ? right + path.slice(left.length)
        : path.startsWith(right) ? left + path.slice(right.length) : null;
      if (peer && !peers.has(docId(peer))) missingPeers.push(peer);
    }
  }
  const documents = /(?:\.(?:mdx?|rst|adoc)$|^(?:docs|guides?|src\/content\/docs|src\/pages|public\/guide-assets)\/)/i;
  const examples = /^(?:examples?|playground|src\/components\/demos|src\/content\/docs\/(?:ko|en)\/.*\/examples)\//;
  console.log(JSON.stringify({
    name: pkg.name, version: pkg.version, head, base,
    sourcesChanged: changed.filter(path => /^(?:src\/|package\.json$)/.test(path) && !documents.test(path)).length,
    examplesChanged: changed.filter(path => examples.test(path)).length,
    documentsChanged: changed.filter(path => documents.test(path)),
    documentsWithIndexDifferences: unstaged.filter(path => documents.test(path)),
    localizedDocuments: guides.length, missingPeers,
    changelog: existsSync("CHANGELOG.md") ? changelog(read("CHANGELOG.md")) : null,
    scripts: Object.keys(pkg.scripts ?? {}).filter(name => /docs?|readme|^verify(?::site)?$|^test:api-examples$/i.test(name)),
  }, null, 2));
} catch {
  console.error("Comins 문서 목록을 읽지 못했습니다. 모듈 Git 루트, package.json, 기준 커밋과 파일 형식을 확인하세요.");
  process.exitCode = 1;
}
