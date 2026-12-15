# pr-agent-test

A throwaway repo for testing automatic PR review and merge with PR-Agent.

A PR to `staging` runs the checks, then PR-Agent reviews it. If both pass, the PR is merged and the dummy staging deploy starts. If not, PR-Agent comments and the merge is blocked until a new push passes.
