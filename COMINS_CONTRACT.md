# Comins Contract

## Authority and Scope

- This Contract owns common Comins execution policy. Governance defines
  common requirements; each module owns its Git boundary, implementation, CI,
  and checker commands.
- Inspection, research, diagnosis, and planning are read-only unless the
  request asks for changes. A change request authorizes in-scope local edits
  and affected non-destructive checks.
- Package and release rules apply only when a package boundary and matching
  workflow exist.
- Common rules cover two or more modules or universal licensing, security,
  privacy, release, or approval boundaries.
- Keep APIs, commands, tests, and browser/performance enforcement module-local.
- Preserve unrelated pre-existing edits and untracked files.
- Maintainer approval is required for remote writes, publishing, public-policy
  changes or exceptions, destructive operations, cost, and material scope
  expansion.
- Apply approval already given for the current scope; do not ask again for
  authorized local edits, affected checks, or routine implementation choices.

## Required Management Order

Resolve the target independent Git root and applicable instructions, then run
only the stages triggered by the requested change:
Before editing, read applicable nested `AGENTS.md` or
`AGENTS.override.md`; do not pre-read unrelated directories.

1. **License compliance:** follow [the license policy](OSS_LICENSE_POLICY.md).
   For distribution, inspect the actual tarball or web build for bundled
   material, required notices and license texts.
2. **Security:** inspect vulnerabilities, secrets, credentials, and personal
   data under `SENSITIVE_DATA_STANDARD.md`.
3. **Comins common rules:** confirm this Contract's scope and approval boundary.
4. **Module rules:** apply the target module's API, structure, and checks.
5. **Change and verification:** make the smallest authorized change and run
   affected checks only.
6. **Git, pull request, and CI:** confirm diff hygiene, required checks, and
   protected-branch requirements.
7. **Release, when applicable:** apply `RELEASE_POLICY.md` only to an actual
   public publication.

A failed, incomplete, or unavailable required stage blocks only the affected
workflow. It does not trigger unrelated module, browser, performance, or
release work.
General-purpose skills and historical plans may refine mechanics but cannot add
stages, authority, or verification. Use subagents only when the maintainer
requests delegation, the host's own guidance calls for it, or approved work is
independently parallel; pass a bounded brief, never full conversation history.
Explicit maintainer instructions take precedence over skill guidelines. If a
skill would stop authorized work or require unrelated checks, name the exact
instruction and follow this Contract's applicable route.

## Agents and Models

Model, effort and delegation choices belong to the host's own guidance. They
never widen this Contract's approval, permission, cost or publication authority,
or weaken its security, verification or release requirements. Do not bypass
approvals or the sandbox, or pass secrets or personal data in a brief, search,
environment variable, log or attachment.

- A brief names the Git root, base revision or uncommitted state, owned paths,
  existing changes to preserve, completion criteria and required checks.
  Inspect the resulting diff before accepting it.
- Independent reviewers stay read-only and judge code, tests and the diff, not
  the author's summary. Verifiers check the stated revision or uncommitted state
  without changing the product. Adopt only findings confirmed against code,
  tests or cited sources, and report unresolved material disagreement.
- Confirm a timed-out or cancelled agent stopped writing before reassigning its
  paths. Keep its changes and successful checks, and inspect current files before
  resuming. Do not report completion while an agent can still change the result.
- Report only observed runtime models, and report an unavailable model or
  reviewer instead of silently substituting it.
- Before an approved remote action, confirm its repository, revision,
  environment and required checks.

## Change, Git, and Verification

- Name new development branches `com-<feature>-<version>` for packages and
  `com-<feature>` otherwise.
  Default and Dependabot branches are exempt. Ask before renaming a branch in use.
- Write commit subjects and bodies in Korean; preserve code/API identifiers.
  Follow [commit message guidance](docs/commit-messages.md) when preparing a commit.
- Run one final review or broad gate after the last meaningful change only when
  the selected route requires it.
- On failure, preserve same-commit evidence and successful checks, classify the
  cause, and rerun only the failed or affected job or test. A retry does not
  restart research, planning, review, or unrelated successful checks.
- Reuse successful evidence while source, relevant configuration, dependencies,
  and required workflow are unchanged; message or turn boundaries alone do not
  invalidate it. Report the verified revision and any uncovered changes.
- If the same defect remains after one fix attempt or recurs, perform one
  systematic root-cause analysis for that task. Before the next implementation,
  confirm a focused regression test fails for the defect and passes with the
  fix. Do not restart either workflow after it passes unless the failure
  signature changes or a later code change can affect the test.
- Correct deterministic policy, type, and unit-test failures rather than
  retrying, and never weaken assertions to pass. Do not repeat a failed command
  without a fix or evidence of a transient cause. A new commit reruns security
  and other diff-affected gates.
- A passing command proves only what it checked. Report local, CI and production
  results, and failed, skipped and not-run checks, separately. The same HEAD
  with different uncommitted changes is a different state.

## Documentation and Completion

- For each development change, when all required implementation checks pass,
  automatically invoke `$com-docs-sync` ([fallback](.agents/skills/com-docs-sync/SKILL.md)).
  After the last fix, recheck affected behavior and update its documentation.
  Review all product documentation (README, API references, examples
  and changelog, localized product guides and the Comins Website).
  With no documentation impact, report the reason instead of changing files.
- Document verified implementation and limits. Do not describe unimplemented,
  unverified or unpublished changes as supported or released.
- Update generated documents through their source and existing generation/sync
  commands. Modules own documentation sources and commands; new documents use
  the [format](docs/document-format.md).
- Update only affected documents without a separate request. Run documentation
  checks and test changed examples/configuration, then report completion.
  Missing or failed required documentation updates or checks block completion.
- After a feature or verification pull request merges, start a documentation
  follow-up without a separate request. Check the merge and cite the PR.
  This authorizes only a new documentation branch push and pull
  request; merging, deployment and publication keep their approval boundaries.
  Require an open docs PR or a no-impact report.
- Prepare Website guides and demos before packaging. Public Website documents
  follow published packages. Run Website sync after release.
- Local Website drafts need no separate request.
  Other repositories and external publication retain existing approval boundaries.

## Common Module Boundaries

- Preserve public APIs and types; use Semantic Versioning for releases.
- At package boundaries, keep React and React DOM integrations as peer
  dependencies and commit the lockfile.
- Declare package exports, types, CSS entry points, and intentional CSS side
  effects. Namespace public CSS and avoid global resets.
- Do not access the DOM at module evaluation time without a documented
  client-only boundary. Network access, remote assets, telemetry, and error
  reporting require consumer opt-in.
- Keep third-party engines behind a module-owned adapter boundary.

## Adoption and Records

- Read the latest Contract on Governance `main` and never pin its version.
  Use freshly fetched `origin/main`. Record the commit, not a version label.
  Review all modules before merging and log changes in `CHANGELOG.md`.
- Unmerged revisions do not apply to modules. Managed guidance and config
  still sync through separate module changes.
- Only meaningful behavior, API, configuration, security, release, or
  test-contract changes need a worklog; editorial and inspection-only work do
  not.
