# Governance Changelog

## Unreleased

- `docs/document-format.md` now defines a common package README: section names and
  order, a keywords line, a length target, and a What's new section that covers
  only the version the README ships with. Demo GIFs identify the published
  version used to record them and are re-recorded before each demo-bearing release.
- `$com-docs-sync` now prepares affected Website drafts right after implementation
  checks pass instead of waiting for packaging. Unpublished changes still go
  public only after the package release. The skill applies to Comins repositories
  only and forbids license violations and leaks of personal data or secrets.
  It also requires a vulnerability check of changed code, dependencies,
  configuration, examples and release setup before documentation is updated,
  reusing results that are still valid.
  The Contract states that local Website drafts need no separate request.
- Added the pull request and CI baseline to the module checklist: one aggregate
  required check, merge-base comparison, grouped monthly Dependabot updates and
  shared GitHub Action pins.
- Added concise public bug and feature Issue Form templates, a strict read-only
  Codex analysis schema, and a maintainer-gated GitHub comment workflow.
- Added the `comins-request` skill for a concise copyable maintainer work brief.
- Removed the shared agent role guide, handoff guide, role files, role installer
  and Codex launcher. Model, effort and delegation choices now belong to the
  host's own guidance. Host-neutral delegation, review and evidence rules moved
  into the Contract, whose size limit rose from 7,300 to 8,800 bytes to keep
  them. The shared `high` effort ceiling is gone; the host sets it.
- Managed config no longer sets a model, reasoning or Plan effort, or subagent
  defaults, and keeps only its markers. After syncing, modules use the host's
  defaults. The update stops if this would move module keys to another table.
- The license stage now names the actual tarball or web build as the thing to
  inspect for bundled material, notices and license texts.
- Removed `--with-roles` from `$comins-reference`. Update the local Governance
  checkout before syncing a module: an older helper fails when it asks for roles
  that `main` no longer has. The helper lists role files left in a module but
  never deletes them. Review and remove project and personal `comins_*` copies
  separately, then start a new session.
- Removed dated model names and defaults from the guidance audit references.

## 2026-12-15

- Resolve the Contract, managed templates and role sources from Governance
  `main`. Track changes by commit. Earlier version labels below are historical.
  Installations record the exact source commit and file hashes.
- Require automatic documentation updates and checks after the final
  implementation passes all required checks. Prepare product documentation
  and Website demos before npm packaging. Check the release artifact against
  the final documents and publish Website updates after the npm release.

## v1.16 - 2026-12-15 (local, unpublished)

- Automatically invoke `$com-docs-sync` after implementation checks pass.
  Review all product documentation, including multilingual guides and the
  Comins Website, and verify affected documents before reporting completion.
  Public website guides continue to follow published packages.

## v1.15 - 2026-12-14 (local, unpublished)

- Add a common document format: shared paths, languages, section order and
  templates for next-version candidates, plans and worklogs. It applies to new
  and rewritten documents; existing records stay where they are.
- Run Codex with an allow-listed environment. The documented command inherited
  every variable of the Claude Code shell, including a session token, an email
  address and account IDs, although the policy already banned passing them.
- Give `scripts/comins-orchestrator.sh` its own allow list, which also keeps the
  terminal and SSH agent variables an interactive session needs. Ban printing or
  asserting on a whole environment.

## v1.14 - 2026-12-13 (local, unpublished)

- Stop pinning a Contract version in modules: they read the latest Contract on
  Governance `main`, so a merge applies to every module at once. Remove the
  version-match stop and local-only adoption; keep versions as history here.
- Name new development branches `com-<feature>-<version>` for every agent,
  replacing the Codex-only `codex-<short-feature-name>` rule.
- After a feature or verification pull request merges, require a documentation
  follow-up without a separate request: README, guides in every language pair,
  API references, examples and changelog, limited to affected documents.
- Authorize only the documentation branch push and pull request for that
  follow-up; merging, website deployment and package publication keep their
  approval boundaries. Website documents sync after the package is published.
- Make Claude Opus the main agent: it leads research, planning, implementation
  and review, and directs Codex CLI. Cross-verify research, plans and reviews
  with Sol/high or Astra/high, using live web search when research needs it.
- Assign documentation, check execution, operations and other delegated work to
  Sol/medium. Name models by family in guidance; exact IDs stay in configuration.
- Module adoption remains separate; modules received a matching one-line
  Module Guidance pointer.

## v1.13 - 2026-10-24 (local, unpublished)

- Lower orchestration/planning, implementation and ordinary independent review
  to medium; use low for bounded exploration and deterministic check execution.
  Keep difficult architecture, complex diagnosis and high-risk integration at
  high, and operations at medium. Preserve every role's model assignment.
- Set base planning and unspecified subagent effort to medium; align named
  execution/Plan efforts and the Astra/medium CLI launcher.
- Require affected README/API/example/changelog updates and documentation checks
  before development completion; use verified behavior and generated sources.
  Document paths and commands remain module-owned; external writes retain their
  existing approval boundaries. No automatic commit or publication is added.
- This adoption changes only Governance and its distribution template. Other
  modules and personal roles are not updated. Runtime model execution and
  quality/latency comparisons remain unverified.

## v1.12 - 2026-10-19

- Set proposal/planning, independent review and complex diagnosis to Astra/high;
  retain implementation at Sol 6.1/high and exploration at Sol 6.1/medium.
- Add Sol 6.1/medium verifier and operator roles for deterministic check execution
  and already-authorized deployment, CI and branch procedures.
- Pin default subagents to Sol 6.1/high and install explicit project role copies
  with local role/handoff guidance and content receipts; preserve unrelated files.
- Separate test execution from acceptance judgment, preserve successful evidence,
  and clarify that stage changes do not automatically switch running models.
- Publish the shared policy and role definitions; each module adopts this revision
  separately. Local installations do not prove runtime model activation.
- No product, permission, license or publication boundary changed.

## v1.11 - 2026-10-12 (local, unpublished)

- Added conditional orchestration and delegation guidance with explicit model
  and reasoning selection for eight Comins roles. Retained Sol 6.1 base defaults
  and the existing high ceiling, approval, verification, and security boundaries.
- Added named agent configurations and a CLI launcher for Astra/high orchestration
  without changing the base model. Tests/builds retain the assigned agent.
- Clarified bounded handoff, verification targets, cause-based recovery, review
  fix ownership, and completion/stop reporting without adding workflow stages.
- Corrected telemetry schema v2 for current effort/tool events and completed-turn
  duration sums. Inventoried role definitions separately from activation; narrowed
  role loading, reused unchanged audits, and reconciled request output rules.
- Front-loaded skill authority and policy stop conditions, added task-based
  reference routing and dirty-work preservation, and removed React-only branding.
- Module adoption remains a separate reviewed change; personal role installation
  does not update module Contract references or imply remote publication.

## v1.10 - 2026-10-12 (local, unpublished)

- Required Korean commit subjects and bodies, retaining code/API identifiers
  and necessary metadata. Routed detailed message style to a conditional guide
  based on the referenced article without adding commit or remote authority.
- Retained all existing model, verification, security, release, and byte-budget
  rules; module adoption updates only the managed Contract reference.

## v1.9 - 2026-10-12 (local, unpublished)

- Updated managed defaults to Sol 6.1 with medium execution and high planning;
  capped instruction-selected reasoning at high without claiming client enforcement.
- Clarified existing approval, maintainer instruction priority, applicable
  nested-guidance discovery, and reuse of unchanged verification evidence.
- Added an explicitly approved local-only Contract adoption route without
  granting remote write or publication authority.
- Refreshed the Astra/Sol audit baseline and separated instruction, skill,
  model, and effort comparisons. Extended inventory to configuration,
  skill references, and GitHub prompts with explicit heuristic limitations.

## v1.8 - 2026-08-31

- Required one systematic root-cause analysis per task when the same defect
  survives one fix attempt or recurs.
- Required a focused regression test to fail for the defect before the next
  implementation and pass with the fix, without restarting the workflow after
  success unless the failure signature or affected code changes.
- Kept Superpowers Brainstorming and TDD out of the common execution chain.

## v1.7 - 2026-08-24

- Made `COMINS_CONTRACT.md` the sole common execution-policy source.
- Kept request authorization compact: inspection remains read-only, while an
  explicit change request permits in-scope local edits and affected checks.
- Removed repeated order, approval, branch, retry, subagent, and verification
  rules from Governance `AGENTS.md`, the module managed block, and `README.md`.
- Kept license, sensitive-data, and release details as triggered policy
  references so they do not enlarge the always-loaded guidance chain.
- Required one Contract read per change run and stopped adoption when the
  managed version and canonical Contract heading differ.
- Split inventory bytes into automatic guidance, common policy, and triggered
  policy so the Contract and conditional stages cannot be undercounted.
- Kept module adoption separate and limited it to managed guidance and
  configuration; no module product, CI, or test behavior changed.

## v1.6 - 2026-08-14

- Made final review and broad verification conditional on the selected work
  route instead of a default requirement for every change.
- Required same-commit evidence and successful checks to survive a CI retry,
  with failure classification and failed-or-affected job or test reruns instead
  of restarting research, planning, review, or unrelated verification.
- Kept deterministic policy, type, and unit-test failures correction-only while
  preserving module ownership of CI job and browser-test implementation.
- Kept module adoption as separate reviewed changes; this revision does not
  modify independent module repositories automatically.

## v1.5 - 2026-08-06

- Prevented general-purpose skills and historical plans from expanding the
  selected work route, made subagents opt-in with bounded briefs, and limited
  final review and broad verification to one pass per meaningful change by
  default.
- Standardized new Codex development branches as
  `codex-<short-feature-name>`. Additional work under the same representative
  feature appends `-2`, `-3`, and so on; existing and provider-managed branches
  are not renamed.
- Clarified the delivery-capable Comins npm service identity, value-free
  pre-stage and exact-version checks, and the Grid Layout pilot without
  recording provider values.
- Kept module adoption as a separate reviewed change; this revision does not
  modify independent module repositories automatically.

## v1.4 - 2026-07-29

- Reduced the common management order to license, security, Comins common
  rules, module rules, affected verification, Git and pull-request checks, and
  release checks only when publishing.
- Removed `DEV_GUIDE.md` from the active documentation surface. `README.md`
  provides the manager-facing sequence without making a second policy owner.
- Limited routine dependency license checks to package-manager metadata and
  standard tooling. Detailed evidence and manual review now apply only to
  ambiguous, restricted, copied, modified, generated, bundled, or distributed
  material.
- Clarified that Governance defines requirements while each independent module
  owns checker commands, CI integration, tests, and implementation.
- Kept module adoption as a separate reviewed change; this revision does not
  modify independent module repositories.

## v1.3 - 2026-07-29

- Fixed one required management order from instruction resolution through security, licensing, module rules, verification, Git and pull-request gates, exact-artifact release, and post-publication closure.
- Adopted `OSS_LICENSE_POLICY.md` with an exact automatic-approval list, use-surface evidence, scoped exceptions, and fail-closed pull-request and exact-artifact release gates.
- Required separate reviewed module adoption; this Governance revision does not modify independent module repositories automatically.
- Reduced Comins Codex guidance and project-local tool overrides without changing Sol `xhigh` defaults, and made release reporting and guidance verification conditional on the affected workflow and surface.
- Added `candidate`, `staged`, `published`, and `closed` release states with mandatory post-publication closure evidence for the exact registry version and dist-tag, artifact integrity and provenance, public consumer smoke, source merge, release reporting, and local/remote ref reconciliation.
- Renewed common guidance with risk-based research, planning, TDD, and verification routes; moved the Sol `xhigh` defaults from prose into managed project configuration.
- Added the `comins-updatemd` skill with value-redacted instruction inventory and optional aggregate telemetry helpers.
- Extended `comins-reference` to preflight and synchronize marker-delimited `AGENTS.md` and `.codex/config.toml` surfaces while preserving module-owned content.
- Before v1.3, renamed the module guidance source to non-discovered `templates/module/AGENTS.template.md` and adopted the then-current v1.2 revision in the three modules as independent local changes.
- At publication time, the modules remained on the v1.2 managed guidance until
  separate v1.3 adoption.

## v1.2 - 2026-07-21

- Adopted the concise sensitive-data standard with local hook, required security CI, redacted output, and exact packed-artifact gates.
- Contract behavior changes require separate reviewed module adoption; this governance revision does not modify module repositories automatically.

## v1.1 - 2026-07-15

- Added common-rule admission, adoption, dependency determinism, package boundary, SSR, privacy, and repository-security baselines.
- Clarified that reports cover meaningful contract changes, not inspection-only or editorial work.
- Documented the one-time interactive bootstrap required before a new npm package can adopt OIDC trusted staged publishing.

## v1.0 - 2026-07-15

- Established the initial Comins brand, module, security, and release baseline.
