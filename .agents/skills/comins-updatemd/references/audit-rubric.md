# Comins Guidance Audit Rubric

## External baseline

Checked 2026-10-12 against OpenAI's
[Astra and Sol guidance](https://developers.openai.com/api/docs/guides/latest-model)
and [skill/prompt audit guidance](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra).
Astra is sensitive to conflicting skills and approval boundaries and may
over-test small changes. Use narrow skill triggers, conditional references,
existing authorization, explicit completion criteria, and affected checks.

The [Sol model page](https://developers.openai.com/api/docs/models/gpt-6.1-sol)
checked then lists an API default effort of medium; Codex client defaults can differ. Comins config uses
medium execution and planning, with a policy ceiling of high. Do not
translate effort levels between generations or claim this ceiling is enforced
by the client. Keep model values in configuration, not automatic-guidance prose.

Codex
[discovers AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
from the project root to the working directory and concatenates that chain.
The 32 KiB discovery limit is a ceiling, not a quality target.

Measure automatic guidance, the common Contract loaded for a change, and each
triggered policy separately. Imports and links do not reduce cost when their
full contents are loaded.

Inventory findings are line heuristics, not an optimization or compliance
verdict. Review configuration, templates, conditional skill references, and
GitHub prompts independently; stored references are not proof of activation.
Agent-definition and multiline instruction-source bytes describe installed
files, not loaded context. Unsupported body syntax is unmeasured; inspect the
activated role directly. Reuse inventory until the relevant sources or active
chain change. Verify personal-copy parity at deployment/update or observed drift.
For disabled external skills, verify the current installed path and new-session
discovery after plugin updates. Do not edit bundled or cached skill sources.

Anthropic's [context guidance](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
also favors high-signal context and just-in-time retrieval. The
[AGENTS.md study](https://arxiv.org/html/2602.11988v3) motivates measured
comparisons, but its Python/earlier-model results do not establish Comins,
Astra, or Sol gains. No time or token improvement is inferred from bytes.

## Instruction layers

Inspect each layer independently before attributing cost:

| Layer | Inspect | Typical finding |
|---|---|---|
| Direct context | Global, root, and applicable path-local instructions | Duplicate clauses, conflict, model prose |
| Conditional context | Activated skills and references | Over-broad trigger, skill leakage, deep references |
| Process chain | Research, design, plan, TDD, review, completion | Mandatory steps unrelated to risk |
| Tool loop | Repeated reads, searches, subagents, retries | Blind pre-read or unchanged retry |
| Validation | Focused, baseline, browser, performance, release gates | Verification leakage or repeated broad gate |
| Reasoning | Configured model and effort | Latency incorrectly blamed on prompt size |

## Finding classes

- **Duplication:** the same policy or approval boundary appears in more than one
  active owner.
- **Conflict:** two applicable instructions require incompatible behavior.
- **Blind pre-read:** a rule loads documents or all nested instructions without
  a task or path predicate.
- **Skill leakage:** specialized or rare workflow detail is always loaded.
- **Process leakage:** research, design, plan, TDD, or multi-review is required
  for work whose risk does not justify it.
- **Verification leakage:** product, browser, performance, security, or release
  gates run for an unrelated change class.
- **Stale guidance:** a live rule points to an obsolete model, path, command, or
  completed historical artifact.
- **Module-local defect:** a finding belongs to one independent module and must
  not be fixed by Governance synchronization.

## Admission rule

Keep a common always-loaded rule only when it is an invariant across at least
two Comins modules or a universal safety and approval boundary. Put module API,
performance, browser, and command details in module guidance. Put rare repeatable
workflows in a skill and deterministic mechanics in scripts or CI.

Do not optimize to a line-count target. Record bytes and effective chain size,
then change only measured duplication, conflict, unconditional work, or stale
routing. A shorter instruction set is not better if it removes a required safety
or completion constraint.

## Development-flow decision

Treat the routes below as risk criteria, not a mandatory sequence of skills.
Retain project facts, completion criteria, and deterministic gates for both
Astra and Sol. Add procedural guidance only for an observed gap or an explicitly
requested workflow; popularity is not evidence of a model-specific benefit.
Inspect historical plans for obsolete skill requirements before reusing them.
Preserve their implementation evidence while removing superseded execution
directives. A stored playbook is not active merely because it exists.

| Risk | Default route |
|---|---|
| Inspection or research | Inspect and report only |
| Documentation or deterministic configuration | Direct edit and type-specific checks |
| Clear local behavior or defect | Acceptance or reproduction, valuable focused test, implementation, baseline once |
| Public API, cross-module, performance, or migration | Research unknowns, close decisions, design or plan, incremental tests, broad gate once |
| Security, release, external, or destructive | Canonical policy, explicit approval, rollback and exact-stage evidence |

Use regression-test-first for reproducible defects, deterministic logic, public
contracts, and characterization before risky refactors when it materially
improves confidence. Use type-appropriate validation for documentation,
generated files, exploratory prototypes, and pure configuration.
