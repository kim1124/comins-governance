# Comins model policy adoption — 2026-10-13

Recorded 2026-10-13 14:27 KST. Scope: maintainer-approved local instruction and
configuration adoption; v1.12 is unpublished. No commit, push, release or deployment.

## Result and ownership

Governance owns the [role policy](../docs/agent-roles.md), managed module template,
base config, ten explicit role profiles and installation helper. Adopted locally
in Governance, Table, Layout, Sortable, Capture, Website, Website's existing
release worktree, and Context MCP's existing checkout (mockcp). These are seven
repositories and eight checkouts. Personal Comins role copies match the source;
unrelated personal agents and global base configuration were not changed.

| Work | Model / reasoning |
|---|---|
| Proposal, orchestration, design and planning | Astra / high |
| Implementation and regression tests | Sol 6.1 / high |
| Bounded exploration and deterministic verification execution | Sol 6.1 / medium |
| Independent acceptance, integration review and complex debugging | Astra / high |
| Authorized deployment, CI and branch procedures | Sol 6.1 / medium |

No stage requires a separate agent. Passing checks are reused while the relevant
source, dependencies and configuration remain unchanged. Model selection never
widens publication or operation authorization.

Changed paths: `COMINS_CONTRACT.md`, `CHANGELOG.md`, `OSS_LICENSE_POLICY.md`
(version reference only), `docs/agent-roles.md`, `.codex/config.toml`,
`.codex/agents/comins_*.toml`, template AGENTS/config, the repository-owned
comins-reference skill, `scripts/sync-agent-roles.mjs` and policy/role tests.
Each adopted module carries the managed AGENTS/config, ten role files, local
role/handoff documents and a SHA-256 installation receipt. Table, Layout and
Sortable tests received only the adopted Contract version update. Context's
original AGENTS content was preserved verbatim below the added managed block.

## Fresh verification

- Governance: `node --test test/*.test.mjs`, 81/81 passed after the final code change.
- Table: `node --test test/sensitive-data-gates.node.mjs`, 7/7 passed.
- Layout: `node --test test/security/sensitive-data-gates.node.mjs`, 6/6 passed.
- Sortable: `node --test test/sensitive-data-gates.node.mjs`, 9/9 passed.
- Eight project configs and all role TOMLs parsed; project/personal copies and
  installation hashes matched; managed-block suffix preservation passed.
- A fresh strict-config app-server `config/read` passed for all eight checkouts
  using process-only project trust overrides and temporary SQLite storage.
  Effective base: Sol 6.1/medium, planning high; subagent default: Sol 6.1/high.
  No model calls or agent sessions were created. Permanent trust was not changed.
- `git diff --check` passed in all eight checkouts; launcher shell syntax passed.
- Gitleaks passed on this task's owned guidance, config, helper, tests and new
  report entries. Legacy history and unrelated dirty files were outside scope.

## Preservation and limits

The final snapshot comparison identified 4,972 existing files preserved
byte-for-byte and unchanged Git HEAD/branch values. 42 separately changed files
were observed in Capture and Context outside this task's owned writes; these
were not reverted or incorporated into verification claims. Observations are
recorded in local evidence. Existing reports were appended rather than replaced.

Project trust and host support control loading. The unmodified CLI trust state
initially disabled project config. A new trusted session/restart may be needed
to see new roles. Active chats do not automatically change model. Named-role
model execution was not exercised; TOML/config loading is not runtime inference
verification. Product, browser, release and remote CI gates were not run for this
instruction/configuration change. Canonical remote v1.12 adoption remains a
separate authorized publication task.
