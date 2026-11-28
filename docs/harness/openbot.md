# pstack in OpenBot

In an OpenBot agent, use this map before you follow a pstack playbook. The installed copy is `../poteto-mode/openbot.md` relative to any pstack skill folder. OpenBot bundles the skills, so do not run the Cursor or Claude plugin installer. Read each skill's `SKILL.md` directly if your provider does not show a command for it. Server and repository rules take precedence.

| Cursor concept | OpenBot counterpart |
| --- | --- |
| `Task` and subagents | Use `openbot.list_agents` to find a persistent engineer. Send one brief with `openbot.send_message` and `expectsReply: true`. Its result comes back as a new turn. Give the exact revision, scope, output path, test, and stop condition. There is no portable ephemeral spawn or join call. |
| Cursor Projects coordinator | Use a persistent OpenBot agent as the chief of staff. It assigns work, checks evidence, and reports. It does not implement the work. Use `openbot.list_channels` and `openbot.send_to_channel` for a shared decision log. Give each task one named owner. Do not broadcast the same work to all channel members. |
| `readonly`, attachments, resume | Set the worker's access and connectors before sending work. A read-only instruction is not a sandbox. Use `paths` on `openbot.send_message` for local files OpenBot can share. Send a new request with the prior evidence, or continue the original request with `replyToMessageId` when the worker must keep live state. |
| `environment: "cloud"` | Run a worker on a joined or hosted OpenBot server. Its files, tools, credentials, and runner are on that server. The agent tools list and message agents on the same host, not agents on arbitrary servers. There is no cloud spawn flag or automatic worktree. Give each code worker its own checkout. |
| Cursor Automations, loops, Benny | Use `openbot.create_routine` for schedules, `openbot.create_webhook_routine` for signed external events, and `openbot.edit_workflow` for a graph with more than one step. Use `openbot.await_event` for a supported wake, not a polling loop. For Benny, read `../benny-openbot/SKILL.md` from the poteto-mode folder. |
| Connectors | Use the host's Slack connection and workflow reply output to reach the original thread. `openbot.messaging_list_places` lists connected places. `openbot.messaging_history` reads place history, or conversation history when the turn has a messaging link. Connect Linear, mail, or X through an authorized app or use a signed webhook. A listed app is not an event subscription. |
| `AskQuestion` and approval | Use `openbot.ask_user` for a pending question (Claude Code uses `AskUserQuestion`). Use `openbot.ask_ui` for a confirmation card. A confirmation does not override tool approvals or permissions. |
| Todolist | OpenBot has no provider-neutral checklist tool. Use the provider's plan tool when it has one. Otherwise keep a Markdown checklist in the task's workspace and update it at each phase. OpenBot side threads are conversations, not checklist rows. |
| Role models and reasoning | Use `openbot.list_models` and `openbot.read_agent`. Select persistent agents with the needed provider, model, and reasoning effort. Change them with `openbot.update_profile` only when the user asks. A message cannot set the recipient's model. OpenBot does not read `pstack-models.mdc`. |
| Transcripts | Use `openbot.history_search` and `openbot.history_read` for conversations you can access. There is no universal transcript file path. OpenBot stores chat history in the host database, independent of provider caches. Do not read the database or another agent's provider session directly. |
| Skill folders | OpenBot installs skills in `<workspace>/.agents/skills/<slug>/` and `<workspace>/.claude/skills/<slug>/`. Claude Code reads the latter. Codex reads the former. Read another pstack skill from the same root. For example, open `../principle-prove-it-works/SKILL.md` from poteto-mode. Its own playbooks are in `playbooks/`. |
| Cursor-only tools | There is no OpenBot Bugbot, Cursor cloud dashboard, or universal built-in PR tool. Use the repository's verification skill and an authorized forge CLI. Run independent verification before a PR. Merge only when the user and repository allow it, and after the required checks pass. Benny never merges or deploys. |

If a playbook names a Cursor-only option that has no counterpart, record what you skipped and why. Do not invent tool names or pass unsupported fields. For a tool that your provider does not expose directly, use `openbot.tool_describe` then `openbot.tool_call`. Use provider file and shell tools for file operations and repository commands.

## OpenBot source references

- Work and history: `docs/architecture/agents.md`, `docs/architecture/channels-and-messaging.md`, `src/backend/agent/tool-catalog.ts`.
- Routines and connectors: `docs/automation.md`, `docs/webhooks.md`, `docs/architecture/events.md`, `resources/plugin-catalog/linear/1.0.0.json`.
- Skill paths: `docs/architecture/skills-and-plugins.md`, `packages/contracts/src/agent-providers.ts`.
