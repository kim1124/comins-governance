# New Comins Module Checklist

## Before Creation

- Confirm the module solves one focused frontend problem and does not duplicate an existing Comins module.
- Confirm the GitHub repository name, module owner, MIT license copyright holder, and, when a package boundary exists, the public npm name and package manager.
- Define the supported framework, runtime, browsers, peer dependencies, SSR boundary, public API, and primary workflow.

## Repository Baseline

- Create an independent Git repository, run `$comins-reference` to initialize its root `AGENTS.md`, and add a README with installation, a minimal example, supported versions, and release status.
- Add the concise public bug and feature Issue Forms. Keep reporter facts separate from maintainer-owned implementation scope, completion gates, and work authority.
- For Codex issue analysis, configure the repository Actions secret `OPENAI_API_KEY`, create the `codex:analyze` label, and retain the read-only workflow permission boundary.
- When a package boundary exists, commit the package-manager lockfile and use its immutable install mode in CI.
- Add focused unit and build verification, plus a browser path for interaction, layout, keyboard, or rendering behavior.
- Place and structure new documents by the [document format](docs/document-format.md).
- Namespace public CSS classes and custom properties; document exported CSS and intentional side effects.

## Before First Commit

- Install and run the required local hook for Gitleaks; fail closed if the scanner or hook is unavailable.

## Before First Pull Request

- Make Gitleaks required security CI and expose only constant, redacted failure output.
- Classify dependency, lockfile, copied or generated code, asset, and bundle surfaces; add the repository license gate and fail closed until required evidence or scoped approval is complete.

## Pull Request and CI Baseline

- Require one aggregate `verify` check on the default branch, in addition to independent security checks such as `Sensitive data` and CodeQL. It runs with `always()` and fails when a selected job fails, is cancelled, or is skipped; only jobs outside the change scope may be skipped. A repository with one or two jobs may require them directly.
- When branch protection is unavailable, merge only after every check on the latest pull request commit succeeds.
- Compare a pull request from the merge base, not the recorded base commit, so a default branch that advances does not fail the check.
- Group Dependabot minor and patch updates into one runtime and one development pull request per repository, monthly. Review major versions separately. Put a known incompatible version in `ignore` with its reason instead of leaving a failing pull request open.
- Pin every GitHub Action to a full commit SHA with its version in a comment, and keep the same pin across Comins repositories.
- Fix an intermittent test at its cause; do not raise its budget or rely on a rerun.

## Before First Public Release

- Add the MIT `LICENSE`, applicable `THIRD_PARTY_NOTICES.md` and `THIRD_PARTY_LICENSES/` evidence, PVR, a repository-local `SECURITY.md`, and available dependency and secret-scanning alerts.
- Add release notes or a changelog with known limitations and migration expectations.
- Run the license gate against the reviewed dependency and asset state.
- Confirm a verified delivery-capable Comins service identity and provider-managed expected-identity values without recording their values in the repository.
- Create exactly one artifact with `npm pack --json --ignore-scripts`. Compare the package file list returned by `npm pack --json --ignore-scripts` with the `package.json#files` allow-list.
- Extract that exact artifact, scan the extracted directory with Gitleaks, verify its license and notice evidence, inspect its contents, and use it for the consumer installation check.
- Confirm maintainer 2FA, then bootstrap a brand-new package interactively without an automation token.
- After the package exists, register the exact GitHub repository, workflow filename, and `npm` environment as its trusted publisher; allow only `npm stage publish`, disallow token publishing, and require maintainer 2FA approval.

## After Every Public Release

- Record the exact-version, value-free identity result for the published maintainer and publisher metadata.
- Verify the exact version and intended dist-tag on the public registry, including the public artifact's integrity, expected registry signature, and provenance.
- Install the exact public version or tarball in an isolated consumer and run the public consumer smoke check.
- Append post-publication closure evidence, reconcile the local default branch with the remote default branch, and report remaining release branches and worktrees without deleting them unless separately approved.
