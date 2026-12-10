# pstack in jcode

Upstream: https://github.com/backnotprop/pstack (mirror of cursor/plugins/pstack). Fork: xenking/pstack, branch `jcode`, checkout `~/.jcode/pstack`.
Each installed skill dir has `.pstack-upstream` (commit + original name). 60 skills.

## Adaptations
- `docs/harness/jcode.md`: maps Cursor Task/AskQuestion/models/paths to jcode `swarm`/`ask`/`todo`/allowlist. Every SKILL.md gets a pointer line to it.
- Renamed on collision: pstack `tdd` -> `/tdd-bugfix`, `teach` -> `/teach-work` (cross-links rewritten).
- Model roles: `~/.agents/pstack-models.md`. Every role model must be in `[agents]` `swarm_model_allowlist`, `spawn_allowed_models` or `swarm_pool`. The sync reports any that are not.

## Start
- `/poteto-mode <task>` for rigorous work. `/poteto-help` to pick a skill.
- Verification: `/verify-jcode`, `/verify-jcode-desktop` (project skills in each repo).

## Re-sync
`~/.jcode/bin/sync-pstack-skills --pull` merges upstream main into `jcode` and recopies. It is idempotent. Then run `skill_manage reload_all`. launchd runs it daily (`com.xenking.pstack-sync`, 09:17). A merge conflict exits 2, installs nothing and is logged to `~/.jcode/logs/pstack-sync.log`.

## No enforcement hooks
The adaptation ships no hooks. The earlier `verify-gate` and `coordinator-edit-budget` pre_tool hooks were removed on 2026-12-07. verify-gate failed open on timeouts and blocked checkouts that were only behind. Core already gates installs with the `jcode rollout` acceptance receipt. The edit budget blocked 6 times in total, and any registered tool hook turns off effect-based dispatch for every tool. `~/.jcode/hooks/git-guardrails` (push owner and freeze, destructive git) is the owner's push-safety hook, ported from mattpocock/skills, and not part of pstack.

## Skill suggestions
`jcode/poteto-mode-suggest.md` is inserted into the installed `poteto-mode/SKILL.md` before `## Principles` on every sync. It lists the skills the agent starts unasked and the ones it offers through a non-blocking `ask` card at task start and at phase boundaries. The upstream file is not edited, so merges stay clean.
