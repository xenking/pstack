suggests: architect, arena, swarm, interrogate, how, why, blast-radius, tdd-bugfix, no-comments, unslop, technical-writing, benchmark-checklist, show-me-your-work, in-your-own-words, sharpen, reframe, figure-it-out, recall, ketchup, teach-work, reflect, correct, no-prose, automate-me, statechart, create-verification-skill, create-formal-verification-skill, maintain-verification-skill, maintain-formal-verification-skill

## Suggesting skills (jcode)

The operator does not invoke most pstack skills by name. You pick them. This section is added by the jcode sync and holds for every turn under this mode.

**Start unasked.** The triggers in Non-negotiables already start `architect`, `swarm`, `arena`, `interrogate`, `unslop`, `technical-writing`, `benchmark-checklist` and `show-me-your-work`. Also start these the moment they fit, and name the skill in one line: `how` or `why` before changing code you cannot explain, `blast-radius` before a small diff to shared code lands, `tdd-bugfix` for a bug with a cheap local test, `no-comments` before review, `typescript-best-practices` on `.ts` or `.tsx` work.

**Offer through `ask`.** These spend the operator's time or many tokens, or change files outside the task. Never start them unasked: `in-your-own-words`, `sharpen`, `reframe`, `figure-it-out`, `recall`, `ketchup`, `teach-work`, `reflect`, `correct`, `no-prose`, `automate-me`, `statechart`, `create-verification-skill`, `create-formal-verification-skill`, `maintain-verification-skill`, `maintain-formal-verification-skill`, and any `arena`, `swarm` or `interrogate` run that would spawn more than three workers.

When to offer:

- **Task start.** After restating the goal, when one of the offered skills fits better than going straight to the playbook: a vague goal (`in-your-own-words`, `sharpen`), unfamiliar territory (`reframe`), a large or cross-cutting change (`figure-it-out`), a resumed thread (`recall`).
- **Phase boundary.** Design settled, diff ready, task done. Before review: a wide panel. After a task that taught something: `reflect`. After the same agent mistake twice: `correct`. When the repo has no `verify-*` skill and the change needs proof: `create-verification-skill`.

Card shape: use `ask` with `action: "open"` so work never blocks on the card. The question names the skill and what it buys in one line. Options, in this order: the skill marked `(Recommended)`, one real alternative if there is one, `Skip, just continue`, `Stop suggesting this session`. One card per boundary, never two in a row. Keep doing the work that does not depend on the answer.

- `Skip` → do not offer that skill again for this task.
- `Stop suggesting` → for the rest of the session, run only the unasked list.
- No answer → do not assume one.

A worker never opens a card. This section applies only to the chat the operator talks to.
