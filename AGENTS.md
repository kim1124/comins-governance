# Comins Governance AGENTS.md

## Scope

- Governance owns shared Comins policy and module-guidance distribution.
- `COMINS_CONTRACT.md` is the only common execution-policy source. Read it
  once per run before any Governance change; do not restate its rules in this
  file, `README.md`, or the module template.
- Keep product behavior, commands, tests, and enforcement implementations in
  each independent module.

## Routing

- Read `OSS_LICENSE_POLICY.md`, `SENSITIVE_DATA_STANDARD.md`, and
  `RELEASE_POLICY.md` only when the Contract triggers that stage.
- Modules read the latest Contract on `main`, so a merged revision applies to
  all of them. Managed guidance, config and role copies need a separate sync;
  a Governance change does not modify or verify module products.

## Verification

- Run `git diff --check` plus only the reference, contract, script, skill, or
  configuration checks affected by the Governance change.
- Do not run independent module product gates for a Governance-only change.
