# pstack in jcode

pstack skills use Cursor names. In jcode, read this file once per session, then map each Cursor name with the tables below. `<pstack>` is `~/.jcode/pstack`. Skills are symlinked into `~/.jcode/skills/<name>`, so `/name` and the `skill` tool both resolve them. If a Cursor field has no row, drop it and say so. These mappings replace the **Harness** section of `poteto-mode`.

## Tools

| Cursor | jcode |
| --- | --- |
| `Task` | `swarm` with `action: "spawn"`. The `label` names the worker's todo lane, `prompt` carries the brief, `model` picks the model, `profile` picks the role (see Profiles). Drain with `swarm` `action: "await_members"`. |
| `AskQuestion` | `ask`. Label the recommended option `(Recommended)`. |
| Open a todolist | `todo`. Playbook steps go in verbatim as items. |
| Run another pstack skill | `/name`, or `read` `<pstack>/skills/<name>/SKILL.md` and follow it. |
| `Grep`, `Glob` | `agentgrep` (`grep`, `find`, `outline`). |
| Many dependent tool calls | `codemode`. Only its return value reaches context. |
| `/loop` | `bash` with `run_in_background` plus `bg` `action: "wait"`, or the `schedule` tool for timed wake-ups. |

## Subagent fields

| Cursor | jcode |
| --- | --- |
| `subagent_type: generalPurpose` | Plain `swarm` spawn. |
| `poteto-agent` | Plain spawn whose `prompt` starts with "Read `<pstack>/skills/poteto-mode/SKILL.md` in full, including its Principles section, before any work." |
| `comment-sicko` | Plain spawn whose `prompt` is `<pstack>/skills/no-comments/references/comment-sicko.md` verbatim, then the scope. |
| `readonly: true` | `profile: "scout"`, or `"reviewer"` for a review. Both have no edit tools. |
| `environment: "cloud"` | Local worker in its own worktree, `~/.jcode/wt/<name>-<repo>`, off `origin/master`. Pass it as `working_dir`. Never two workers in one checkout. |
| `run_in_background: true` | Omit. Swarm workers already run in the background and report back. |
| `resume` | Fresh spawn with the earlier report pasted into the brief. `swarm` `action: "message"` only when the worker holds live state. |
| `file_attachments` | List the paths in the brief. |

## Models

The spawnable models are exactly the `model` enum of the `swarm` tool, built from `~/.jcode/config.toml` `[agents]` (`swarm_model_allowlist`, `spawn_allowed_models`, and the `swarm_pool` keys). Claude models are spawnable when they are in `swarm_pool`. Any other slug fails. The role lines live in `~/.agents/pstack-models.md`. Read it at task start. Each value is `<jcode model> <effort>`, such as `claude:claude-opus-5-6 xhigh`. Pass the model as `model`. jcode has no per-spawn effort field. The worker runs at `[agents].swarm_effort`, moved to the nearest level its `swarm_pool` entry allows and capped by `swarm_effort_caps`. Use `swarm` `set_model` with `effort` to change a running worker. Drop `-fast` everywhere. A pstack slug such as `claude-opus-5-5-xhigh-fast` maps to `claude:claude-opus-5-6`. Fable and Gemini have no jcode route, so their panel seats take another pool family.

Panel diversity comes from different families in the pool (Claude, OpenAI, DeepSeek). The coordinator's own pass counts as one more panel voice from whatever family the coordinator runs.

## Profiles

Pass `profile` on every spawn. A worker without one gets the main session's full tool set, skills catalog and prompt. Measured first request on gpt-6.1-terra: 23,417 tokens without a profile, 17,163 with `scout`. A todo lane takes the same value as `lane_profile`.

| Work | `profile` | Model line in `~/.agents/pstack-models.md` |
| --- | --- | --- |
| Implementation from a brief: `poteto-agent`, playbook steps, arena and architect runners | `task` | `feature, refactoring`, `bug-fix`, `perf-issue`, `hillclimb`, `hardest tasks`, `arena runners`, `architect runners` |
| Narrow mechanical edits, `comment-sicko`, verification that must write | `sonic` | `swarm workers` |
| Read-only exploration, transcript mining, verification that only reads | `scout` | `swarm workers`, `reflect tooling` |
| Review, critique, judging | `reviewer` | `interrogate reviewers`, `arena cross-judge pool`, `reflect judgment, divergent, synthesizer` |
| Research that writes one report file and needs the web | `research` | `swarm workers`, raised one step for synthesis |
| Driving Jcode Desktop or macOS UI | omit `profile` | the role's line |

`scout` and `reviewer` cannot write files, so their report comes back as the final message. Use `research` when the worker must write its own output file. `sonic`, `scout`, `reviewer` and `research` carry no skills catalog, so give them file paths, not skill names. `research` is defined in `~/.jcode/config.toml` under `[agents.profiles.research]`. The others are built in.

Keep a worker's life short. One worker per verifiable unit, a fresh worker for the next unit. Requests over 200k input tokens were 72% of all input in the 2026-12 census (`docs/research/harness-efficiency/README.md` in the jcode repo).

## Paths

| Cursor | jcode |
| --- | --- |
| `.cursor/skills/`, `~/.cursor/skills/` | `.jcode/skills/` (project), `~/.jcode/skills/` (user). jcode also reads `.claude/skills/` and `.agents/skills/`. |
| `.cursor/rules/*.mdc` | `AGENTS.md` in the repo, `~/AGENTS.md` globally. |
| `~/.cursor/rules/pstack-models.mdc` | `~/.agents/pstack-models.md`. |
| Transcripts | `~/.jcode/sessions/session_*.json` (keys `working_dir`, `messages`) and live `*.journal.jsonl`. Keep only files whose `working_dir` equals the workspace. `session_search` and `conversation_search` query the same store. |
| `https://github.com/cursor/plugins/blob/main/pstack/<path>` | `<pstack>/<path>`. |

## Tools pstack doesn't ship

| Cursor | jcode |
| --- | --- |
| `create-skill` | `/writing-for-agents`. |
| `deslop` | `/no-ai-slop`, then reread the diff. |
| `control-cli` | The repo's `verify-*` skill. For jcode itself, `/verify-jcode`, plus `debug_socket` tester instances and frames. |
| `control-ui` | `/verify-jcode-desktop` for Jcode Desktop. Web UIs use agent Chrome CDP on port 9333 (`agent-chrome`), never 9222. |
| `tdd` (pstack) | Installed as `/tdd-bugfix`. `/tdd` stays the existing red-green skill. |
| `teach` (pstack) | Installed as `/teach-work`. `/teach` stays the existing skill. Where a pstack skill says **teach**, use `/teach-work`. |

## Cursor-only features

When a step needs Cursor Automations, Bugbot setup, or a Cursor cloud agent dashboard, write one line, `Skipped in jcode: <step>. <reason>.`, and continue. Bugbot-style review on GitHub maps to `/codex-pr-review-gate`. A built-in PR tool maps to `gh pr create`.

## Repo rules that win over pstack

- Work on `master`. Commit and push as you go. Never force-push.
- Rust builds go through `justrust` (`check`, `clippy`, `test`). jcode self-dev builds go through `selfdev`.
- Replies to the user are in Russian and terse. The reply rules of poteto-mode still apply to structure.
