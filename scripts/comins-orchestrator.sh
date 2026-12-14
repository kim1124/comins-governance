#!/bin/sh
# For sessions started directly in Codex; Claude is the main agent otherwise.
# Run from the target Comins module root. Preserve the base Sol configuration.
# Pass only listed variables: an agent shell can hold session tokens and account data.
set -eu
set -- codex --model gpt-6-astra \
  -c 'model_reasoning_effort="medium"' \
  -c 'plan_mode_reasoning_effort="medium"' "$@"
for name in PATH HOME SHELL LANG LC_ALL LC_CTYPE TERM COLORTERM TMPDIR SSH_AUTH_SOCK CODEX_HOME; do
  eval "value=\${$name-}"
  [ -z "$value" ] || set -- "$name=$value" "$@"
done
exec /usr/bin/env -i "$@"
