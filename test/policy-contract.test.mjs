import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

function readPolicy(relativePath) {
  return readFileSync(join(root, relativePath), "utf8");
}

function section(markdown, heading) {
  const start = markdown.indexOf(`${heading}\n`);
  if (start === -1) return "";
  const rest = markdown.slice(start);
  const nextHeading = rest.indexOf("\n## ", heading.length + 1);
  return (nextHeading === -1 ? rest : rest.slice(0, nextHeading)).trim();
}

function assertOrdered(content, terms) {
  let cursor = -1;
  for (const term of terms) {
    const next = content.indexOf(term);
    assert.ok(next > cursor, `${term} must appear after the prior stage`);
    cursor = next;
  }
}

const agents = readPolicy("AGENTS.md");
const contract = readPolicy("COMINS_CONTRACT.md");
const licensePolicy = readPolicy("OSS_LICENSE_POLICY.md");
const sensitiveData = readPolicy("SENSITIVE_DATA_STANDARD.md");
const checklist = readPolicy("MODULE_CHECKLIST.md");
const security = readPolicy("SECURITY.md");
const release = readPolicy("RELEASE_POLICY.md");
const moduleAgents = readPolicy("templates/module/AGENTS.template.md");
const governanceConfig = readPolicy(".codex/config.toml");
const moduleConfig = readPolicy("templates/module/.codex/config.toml");
const changelog = readPolicy("CHANGELOG.md");
const readme = readPolicy("README.md");

test("keeps one current Contract and managed module block", () => {
  const start = "<!-- comins-reference:managed-start -->";
  const end = "<!-- comins-reference:managed-end -->";
  assert.match(contract, /^# Comins Contract\n/);
  assert.match(contract, /freshly fetched `origin\/main`/);
  assert.match(changelog, /^## \d{4}-\d{2}-\d{2}$/m);
  assert.doesNotMatch(moduleAgents, /\bv\d+\.\d+/);
  assert.match(contract, /never pin its\s+version/);
  assert.equal(moduleAgents.split(start).length - 1, 1);
  assert.equal(moduleAgents.split(end).length - 1, 1);
  assert.ok(moduleAgents.indexOf(start) < moduleAgents.indexOf(end));
  assert.ok(Buffer.byteLength(agents) <= 1_400);
  assert.ok(Buffer.byteLength(moduleAgents) <= 1_000);
  assert.ok(Buffer.byteLength(readme) <= 1_800);
  assert.ok(Buffer.byteLength(contract) <= 8_800);
  assert.ok(moduleAgents.includes(
    "[Comins Contract](https://github.com/kim1124/comins-governance/blob/main/COMINS_CONTRACT.md)",
  ));
  assert.match(moduleAgents, /local copy counts only as freshly\s+fetched `origin\/main`/i);
  assert.match(moduleAgents, /read the latest[\s\S]+Governance `main` once per run/i);
  assert.match(moduleAgents, /For inspection-only work[\s\S]+only when a Contract\s+stage/i);
  assert.match(moduleAgents, /Stop if it is unavailable\./);
  assert.doesNotMatch(moduleAgents, /heading does not match|local-only/i);
});

test("leaves model and effort choices to the host and keeps empty sync markers", () => {
  const expected = [
    "# comins-reference:managed-start",
    "# comins-reference:managed-end",
    "",
  ].join("\n");
  assert.equal(governanceConfig, expected);
  assert.equal(moduleConfig, expected);
  for (const config of [governanceConfig, moduleConfig]) {
    assert.doesNotMatch(config, /^\s*(?:model|default_subagent_model|model_reasoning_effort|plan_mode_reasoning_effort|default_subagent_reasoning_effort)\s*=/m);
  }
  assert.doesNotMatch(agents, /gpt-5\.6|`xhigh`|`max`|`ultra`|Plan mode/i);
  assert.doesNotMatch(moduleAgents, /gpt-5\.6|`xhigh`|`max`|`ultra`|Plan mode/i);
});

test("keeps the management order and execution rules in the Contract only", () => {
  const contractOrder = section(contract, "## Required Management Order");

  assert.match(contract, /Inspection, research, diagnosis, and planning are read-only[\s\S]+request asks for changes/i);
  assert.match(contract, /change request authorizes in-scope local edits[\s\S]+affected non-destructive checks/i);
  assert.match(contract, /public-policy[\s\S]+changes or exceptions/i);
  assert.match(contractOrder, /failed, incomplete, or unavailable required stage/i);
  assert.match(contractOrder, /resolve the target independent Git root/i);
  assertOrdered(contractOrder, [
    "**License compliance:**",
    "**Security:**",
    "**Comins common rules:**",
    "**Module rules:**",
    "**Change and verification:**",
    "**Git, pull request, and CI:**",
    "**Release, when applicable:**",
  ]);
  assert.match(contractOrder, /run\s+only the stages triggered by the requested change/i);
  assert.match(contractOrder, /does not trigger unrelated module/i);
  assert.match(contractOrder, /General-purpose skills and historical plans.+cannot add\s+stages/is);
  assert.match(contractOrder, /Use subagents only when the maintainer\s+requests delegation, the host's own guidance calls for it/i);
  assert.match(contractOrder, /never full conversation history/i);
  assert.match(contract, /broad gate.+only when\s+the selected route requires it/is);
  assert.match(contract, /retry does not\s+restart research, planning, review/i);
  assert.match(contract, /rerun only the failed or\s+affected job or test/i);
  assert.match(contract, /Correct deterministic policy, type, and unit-test failures/i);
  assert.match(contract, /preserve same-commit evidence/i);
  assert.match(contract, /same defect remains after one fix attempt or recurs/i);
  assert.match(contract, /one\s+systematic root-cause analysis for that task/i);
  assert.match(contract, /regression test fails for the defect and passes with the\s+fix/i);
  assert.match(contract, /Do not restart either workflow after it passes/i);
  assert.match(contract, /`com-<feature>-<version>`/);
  assert.match(contract, /Default and Dependabot branches are exempt/i);
  assert.match(contract, /Ask before renaming a branch in use/i);

  for (const wrapper of [agents, moduleAgents, readme]) {
    assert.doesNotMatch(wrapper, /`com-<feature>-<version>`/);
    assert.doesNotMatch(wrapper, /same-commit evidence|retry does not restart/i);
    assert.doesNotMatch(wrapper, /Subagents? (?:are|require|only)/i);
    assert.doesNotMatch(wrapper, /General-purpose skills and historical plans/i);
  }

  assert.match(agents, /only common execution-policy source/i);
  assert.match(agents, /once per run before any Governance change/i);
  assert.match(moduleAgents, /only\s+common-policy owner/i);
  assert.match(readme, /sole common execution-policy\s+source/i);
  assert.match(agents, /Do not run independent module product gates for a Governance-only change/i);
});

test("keeps host-neutral agent and evidence rules in the Contract", () => {
  const rules = section(contract, "## Agents and Models").replace(/\s+/g, " ");
  for (const rule of [
    /belong to the host's own guidance\. They never widen this Contract's approval, permission, cost or publication authority, or weaken its security, verification or release requirements/,
    /Do not bypass approvals or the sandbox/,
    /secrets or personal data in a brief, search, environment variable, log or attachment/,
    /brief names the Git root, base revision or uncommitted state, owned paths, existing changes to preserve, completion criteria and required checks/,
    /Inspect the resulting diff before accepting/,
    /Adopt only findings confirmed against code, tests or cited sources, and report unresolved material disagreement/,
    /Keep its changes and successful checks/,
    /reviewers stay read-only and judge code, tests and the diff/,
    /Verifiers check the stated revision or uncommitted state without changing the product/,
    /stopped writing before reassigning its paths/,
    /Do not report completion while an agent can still change the result/,
    /only observed runtime models.*instead of silently substituting/,
    /confirm its repository, revision, environment and required checks/,
  ]) assert.match(rules, rule);
  const evidence = section(contract, "## Change, Git, and Verification").replace(/\s+/g, " ");
  assert.match(evidence, /never weaken assertions to pass/);
  assert.match(evidence, /failed, skipped and not-run checks, separately/);
  assert.match(evidence, /different uncommitted changes is a different state/);
  for (const text of [contract, agents, moduleAgents, readme]) {
    assert.doesNotMatch(text, /agent-roles|agent-handoff|\bgpt-\d|\b(?:Opus|Astra|Sol|Gemini)\b/);
  }
});

test("keeps the manager overview out of the active instruction surface", () => {
  assert.equal(existsSync(join(root, "DEV_GUIDE.md")), false);
  assert.doesNotMatch(readme, /DEV_GUIDE\.md/);
  assert.match(readme, /including the required management order/i);
  assert.doesNotMatch(readme, /^## Management Order$/m);
  assert.match(contract, /Governance\s+defines\s+common requirements/i);
  assert.match(moduleAgents, /module owns their CI implementation/i);
});

test("requires affected documentation and its verification before development completion", () => {
  const docs = section(contract, "## Documentation and Completion").replace(/\s+/g, " ");
  assert.match(docs, /development change/i);
  assert.match(docs, /README, API references, examples and changelog/i);
  assert.match(docs, /only affected documents without a separate request/i);
  assert.match(docs, /no documentation impact[\s\S]+reason instead of changing files/i);
  assert.match(docs, /verified implementation/i);
  assert.match(docs, /Do not describe unimplemented, unverified or unpublished changes as supported or released/i);
  assert.match(docs, /generated documents through their source and existing[\s\S]+generation\/sync commands/i);
  assertOrdered(docs, [
    "all required implementation checks pass",
    "automatically invoke `$com-docs-sync`",
    "After the last fix, recheck affected behavior and update its documentation",
    "Update only affected documents without a separate request",
    "documentation checks",
    "report completion",
  ]);
  const skill = ".agents/skills/com-docs-sync";
  assert.ok(docs.includes(`(${skill}/SKILL.md)`));
  const instructions = readPolicy(`${skill}/SKILL.md`);
  assert.match(instructions, /^name: com-docs-sync$/m);
  assert.match(instructions, /^description: Use only for Comins repositories, never for other projects\./m);
  assert.match(instructions, /라이선스 위반과 개인정보·비밀값 유출은 어떤 경우에도 허용하지 않는다/);
  assert.match(instructions, /취약점 점검 결과를 확인하고, 없으면 변경 범위만 점검한다.*글만 고친 문서 작업에는 새 점검을 요구하지 않는다.*완료로 보고하지 않는다.*비공개로 보고한다/);
  assert.match(instructions, /공개하기 전에.*OSS_LICENSE_POLICY\.md.*SENSITIVE_DATA_STANDARD\.md/);
  assert.match(instructions, /Website에 영향이 있으면 패키징을 기다리지 않고.*로컬 초안의 작성과 검증까지.*기존 승인 범위를 따른다.*모듈 이름만 지정한 요청은 이런 제한으로 보지 않는다.*미게시 변경은 제품 게시 후에 공개한다/);
  assert.match(instructions, /필수 검증을 모두 통과하면.*별도 요청 없이.*갱신.*검증/);
  assert.match(instructions, /마지막 수정.*재검증.*문서를 다시 대조/);
  assert.match(instructions, /통합 검증.*문서.*먼저.*통합 검증/);
  assertOrdered(instructions, [
    "Website의 한영 문서와 실행 예제",
    "배포용 패키지를 만들기 전에 문서 갱신과 검증을 끝낸다",
    "스테이징 또는 직접 게시 전에",
    "실제 배포 파일",
    "최종 문서와 대조한다",
    "제품 게시 후에는 정확한 게시 버전",
  ]);
  assert.match(instructions, /모듈 원본.*다시 패키징/);
  assert.match(readPolicy(`${skill}/agents/openai.yaml`), /^policy:\n  allow_implicit_invocation: true$/m);
  assert.match(docs, /all product documentation.*product guides.*Comins Website/i);
  assert.match(docs, /missing or failed required documentation updates or checks[\s\S]+block completion/i);
  assert.match(docs, /Modules own documentation sources and commands; new documents use the \[format\]\(docs\/document-format\.md\)/i);
  assert.match(docs, /Local Website drafts need no separate request/i);
  assert.match(docs, /Other repositories and external publication retain existing approval boundaries/i);
  assert.match(readme, /COMINS_CONTRACT\.md#documentation-and-completion/);
  assert.match(docs, /feature or verification pull request merges, start a documentation follow-up without a separate request/i);
  assert.match(docs, /authorizes only a new documentation branch push and pull request/i);
  assert.match(docs, /merging, deployment and publication keep their approval boundaries/i);
  assertOrdered(docs, [
    "Prepare Website guides and demos before packaging",
    "Public Website documents follow published packages",
  ]);
  for (const wrapper of [agents, moduleAgents, readme]) {
    assert.doesNotMatch(wrapper, /only affected documents without a separate request/i);
  }
});

test("limits routine license checks and scopes detailed evidence", () => {
  assert.ok(licensePolicy.split("\n").length <= 130);
  assert.match(licensePolicy, /part of the Comins Contract\./i);
  assert.match(
    licensePolicy,
    /latest revision on Governance\s+`main` applies to every Comins module/i,
  );
  assert.match(
    licensePolicy,
    /does not declare legal compliance or replace legal review/i,
  );

  const routine = section(licensePolicy, "## Routine Dependency Check");
  for (const identifier of [
    "MIT",
    "MIT-0",
    "ISC",
    "0BSD",
    "BSD-2-Clause",
    "BSD-3-Clause",
    "Apache-2.0",
  ]) {
    assert.match(routine, new RegExp(`\`${identifier}\``));
  }
  assert.match(routine, /package manager and standard\s+license tooling/i);
  assert.match(
    routine,
    /do\s+not require a separate upstream-source, hash, license-text, or notice record for\s+every transitive package/i,
  );

  const manual = section(licensePolicy, "## Manual Review Triggers");
  assert.match(manual, /missing, unknown, `NOASSERTION`, or `UNLICENSED`/i);
  assert.match(manual, /copyleft, source-available, proprietary/i);
  assert.match(manual, /copied, modified, generated, bundled, or distributed material/i);
  assert.match(manual, /Stop the affected pull request or release/i);

  const distributed = section(licensePolicy, "## Distributed And Copied Material");
  assert.match(distributed, /Use `THIRD_PARTY_NOTICES\.md` and `THIRD_PARTY_LICENSES\/` only when/i);
  assert.match(distributed, /Do not require published notices for ordinary non-distributed development tools/i);

  const implementation = section(licensePolicy, "## Module Implementation Boundary");
  assert.match(implementation, /Each module owns\s+the checker, command name, fixtures, CI integration/i);
  assert.match(implementation, /Fail closed only for an applicable/i);
  assert.match(implementation, /Do not expand a routine check into\s+unrelated source or artifact investigation/i);

  const releaseGate = section(licensePolicy, "## Release Gate");
  assert.match(releaseGate, /For an actual public package release/i);
  assert.match(releaseGate, /exact release artifact/i);
  assert.match(releaseGate, /emergency release does not bypass license review/i);

  assert.match(contract, /OSS_LICENSE_POLICY\.md/);
  assert.match(checklist, /license gate/i);
  assert.match(release, /license gate/i);
  assert.match(readme, /OSS_LICENSE_POLICY\.md/);
});

test("retains the canonical sensitive-data boundary without duplicating mechanics", () => {
  assert.ok(sensitiveData.split("\n").length <= 120);
  for (const heading of [
    "Scope",
    "Prohibited",
    "Allowed",
    "Required Gates",
    "Safe Output",
    "Exceptions",
    "Incident Response",
    "Residual Risks",
  ]) {
    assert.match(sensitiveData, new RegExp(`^## ${heading}$`, "m"));
  }
  for (const term of [
    "personal email",
    "API keys",
    "Gitleaks",
    "npm pack",
    "redact",
    "fail closed",
  ]) {
    assert.match(sensitiveData, new RegExp(term, "i"));
  }
  assert.match(contract, /SENSITIVE_DATA_STANDARD\.md/);
  assert.doesNotMatch(moduleAgents, /npm pack|Gitleaks|package\.json#files/i);
});

test("requires a delivery-capable npm service identity at release boundaries", () => {
  const allowed = section(sensitiveData, "## Allowed");
  const publication = section(release, "## Publication Controls");
  const closure = section(release, "## Post-Publication Closure");
  const beforeRelease = section(checklist, "## Before First Public Release");
  const afterRelease = section(checklist, "## After Every Public Release");

  assert.match(allowed, /delivery-capable Comins service identity/i);
  assert.match(allowed, /permanent public npm metadata/i);
  assert.match(allowed, /GitHub noreply[^.\n]*Git commit/i);
  assert.match(allowed, /not[^.\n]*npm account[^.\n]*(?:verification|recovery)/i);

  assert.match(publication, /current npm maintainer identity/i);
  assert.match(publication, /immediately before[^.\n]*stage/i);
  assert.match(publication, /constant[^.\n]*value-free/i);
  assert.match(publication, /freeze[^.\n]*approval/i);

  assert.match(closure, /exact published version[^.\n]*maintainer/i);
  assert.match(closure, /publisher metadata/i);
  assert.match(beforeRelease, /delivery-capable[^.\n]*service identity/i);
  assert.match(afterRelease, /exact-version[^.\n]*identity/i);

  assert.doesNotMatch(moduleAgents, /COMINS_NPM_PUBLIC_(?:NAME|EMAIL)/);
});

test("conditions package and release gates on their actual lifecycle", () => {
  assert.match(
    contract,
    /Package and\s+release rules apply only when a package boundary and matching\s+workflow exist/i,
  );
  assert.match(
    release,
    /When a package boundary exists, the module owns its own version[^.\n]*npm publication/i,
  );
  assert.match(checklist, /Before First Public Release/);
  assert.match(release, /npm pack --json --ignore-scripts/);
  assert.match(release, /exactly one package artifact/i);
  assert.match(release, /Gitleaks/i);
  assert.match(release, /privacy-safe publisher metadata/i);
  assert.match(
    release,
    /Successful verification evidence may be reused only when the verified source tree/i,
  );
  assert.match(
    release,
    /A metadata-only change invalidates only the metadata and artifact evidence it can affect/i,
  );
  assert.match(
    release,
    /the module release workflow is the canonical owner of the exact artifact/i,
  );
  assert.match(release, /Do not create a separate local candidate artifact/i);
});

test("retains release closure and incident boundaries", () => {
  const states = section(release, "## Release States");
  const closure = section(release, "## Post-Publication Closure");

  for (const state of ["candidate", "staged", "published", "closed"]) {
    assert.match(states, new RegExp(`\\*\\*${state}:\\*\\*`, "i"));
  }
  assert.match(states, /Only closed is complete/i);
  for (const term of [
    "exact version",
    "dist-tag",
    "integrity",
    "provenance",
    "public consumer",
    "source merge",
    "residual risks",
  ]) {
    assert.match(closure, new RegExp(term, "i"));
  }

  assert.match(security, /credential\/PII incident/i);
  assert.match(security, /stop the affected release/i);
  assert.match(security, /rotate/i);
  assert.match(security, /without public disclosure/i);
});

test("publishes one document format with candidate, plan and worklog templates", () => {
  const format = readFileSync(join(root, "docs/document-format.md"), "utf8");
  const template = (heading) => format.slice(format.indexOf(`${heading}\n`)).match(/```md\n([\s\S]+?)```/)?.[1] ?? "";
  for (const path of ["docs/plans/<version>-candidates.md", "<spec_dir>/YYYY-MM-DD-topic/", "reports/YYYY-MM-DD-topic.md"])
    assert.ok(format.includes(`\`${path}\``), path);
  assertOrdered(template("## Next-version candidates"), ["조사일", "기준", "상태", "종류와 심각도", "문제", "근거", "영향 버전", "방향", "**완료 조건:**", "## 이후 버전", "## 제외하거나 보류한 항목", "## 확인하지 못한 것"]);
  assertOrdered(template("## Implementation plan"), ["## 목적과 범위", "## 완료 조건", "## 작업 순서", "## 검증", "## 잔여 리스크"]);
  assertOrdered(template("## Worklog"), ["작업일", "기준", "상태", "## 변경", "## 검증", "## 잔여 리스크"]);
  assert.match(format, /Do not move or reformat existing records/);
});

test("bans passing or printing a whole environment", () => {
  assert.match(sensitiveData, /Never pass a whole parent environment to an agent CLI; allow-list variable\s+names/);
  assert.match(sensitiveData, /Produce logs and test output meant for an agent the same way/);
  assert.match(sensitiveData, /Never print, log or assert on a whole environment/);
});
