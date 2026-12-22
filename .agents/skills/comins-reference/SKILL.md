---
name: comins-reference
description: Use when initializing guidance for a new independent Comins module or refreshing an existing module after shared governance guidance changes.
---

# Comins Reference

## Overview

Use `comins-governance` as the only common-policy source. Synchronize the
marker-delimited root guidance and project configuration only after both
surfaces pass preflight. Keep repository-specific API, implementation,
performance, and verification guidance outside the managed blocks.

## Boundaries and preflight

- Preserve all module-specific guidance and repository-owned config outside
  managed blocks byte-for-byte.
- For an unmarked or malformed surface, require a reviewed one-time migration.
  Refuse symlinked managed surfaces. Never partially update the other surface.
- Do not push, merge, publish, delete branches, or change provider settings
  without an explicit maintainer request.

## Select the operation

| Target state | Operation |
|---|---|
| Root `AGENTS.md` and `.codex/config.toml` are absent | Initialize |
| One guidance block exists; config is absent or managed | Update |
| Either existing surface lacks valid markers | Reviewed migration |

Verify the module Git root. Use this directory as `<skill-root>`.
In Governance, run `git fetch --no-tags origin refs/heads/main:refs/remotes/origin/main`
and save `git rev-parse refs/remotes/origin/main` as `<sha>`. Read `COMINS_CONTRACT.md`, `CHANGELOG.md`,
`templates/module/AGENTS.template.md` and `templates/module/.codex/config.toml`
using `git show <sha>:<path>`. Stop on failure. Recheck if main advances.
Ignore local drafts, historical labels and installation receipts for policy selection.

## Initialize

1. Inspect only existing sources needed to verify the module purpose, public API
   boundaries, directory ownership, and actual validation commands. Derive
   module guidance only from that evidence.
2. Run:

   ```bash
   node <skill-root>/scripts/sync-guidance.mjs init --target <repo-root> --expected-main <sha>
   ```

3. Append a `## Module Guidance` section for verified module purpose, public API
   boundaries, directory ownership, and actual validation commands. Do not edit
   the managed block.
4. Report that project config applies only when Codex has repository trust.

## Update

1. Review relevant changes. Update removes legacy version markers.
2. If the guidance block is valid and the config is absent or managed, run:

   ```bash
   node <skill-root>/scripts/sync-guidance.mjs update --target <repo-root> --expected-main <sha>
   ```

3. Review all diffs. The helper lists retired `comins_*` role files but never
   deletes them. Compare them with their receipt. Move edited prose to `Module
   Guidance` and edited run settings such as `sandbox_mode` to a module-owned
   agent file, verify, then remove separately. Keep unknown files.

## Verify and report

- Run `git diff --check` and the target's applicable instruction/security tests.
- Parse `.codex/config.toml` and report the repository trust boundary.
- Run the target's baseline only when the change also affects product behavior,
  runtime configuration, security, release, or a test contract. Guidance/config alone uses instruction and config checks.
- Report changed files, source Governance commit, executed checks, and residual
  risks.

## Common mistakes

- Use verified module commands, outside managed blocks.
- Do not add a Contract version to module guidance or tests.
- Keep empty managed config blocks.
- Do not replace an unmarked project config or claim that tracked config is active
  without repository trust.
