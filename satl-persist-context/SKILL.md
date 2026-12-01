---
name: satl-persist-context
description: 'Use when the user says "save context", "save your memory", "save what you know", "so a new session does not lose it", "wrap up", "persist what we learned", or the session is ending or its context is getting long. Not for one small fact (save it directly) or a full runbook (use satl-context-handoff).'
---

# satl-persist-context

Your job: before this session ends or its context runs out, move everything a fresh session would need out of the chat and into the places the project already reads at session start, so the next agent continues without asking the user to repeat anything. Do every step below, then report in a short list. Do not stop to ask "shall I save?": saving is the task.

## 1. Find where this project keeps memory

Read the instruction files before writing anything: the project's `CLAUDE.md` / `AGENTS.md` / equivalent, any files they include, and the user's global rules file if the tool loads one. They name the designated store. Pick in this order:

1. **The store the rules name.** Follow it exactly, even when it differs from the defaults below.
2. **lore**, when the repo has `.lore/` (or the rules mention it): `lore decision add`, `lore rule add`, `lore hotfix add`, `lore memory add`. If the repo is linked to a lore store, writes go there by default; check with `lore whoami` and never leave rows in the repo's own `.lore/data/` when the rules say they belong in the store.
3. **A project memory store**, such as `.ai/memory/` (see `satl-project-memory`).
4. **The project's private notes folder** (e.g. `docsi/`, `notes/`), one file per topic.
5. **The project rule file** (`CLAUDE.md` / `AGENTS.md`), only for rules that hold for all future work.

Never write to the agent tool's own auto-memory (a `MEMORY.md` in the tool's home folder) when the rules forbid it, and never as a substitute for the project's store: it is invisible to other tools and teammates.

## 2. Sweep the session, one row per item

Walk the whole conversation, not only the last few turns. Save each item as its own row, in the kind that fits:

| Kind | What goes in it |
|---|---|
| decision | What was chosen, why, the options rejected, who decided, the date, where it was decided (chat, PR, thread link). |
| rule | Every correction and every "always" / "never", with the person's own words quoted and the date. |
| hotfix | A trap that bit us: the symptom, the root cause, the fix, how to avoid it. |
| memory | A fact a teammate or the next session will need: where something lives, who owns it, an id, a limit, a state. |
| open work | Anything unfinished: what is left, who owns it, the exact next step. |

- **Search before you add.** Look for an existing row on the same topic (`lore search --query "<keywords>"`, grep the notes). Update or supersede it instead of adding a near-duplicate.
- **Absolute dates.** "Today", "yesterday", "next week" become `YYYY-MM-DD`.
- **Non-obvious only.** Skip what the code, the git history or an existing doc already says.
- **One fact per row**, self-contained: a reader with no chat history must understand it.

## 3. Daily log and summary

If the project keeps a daily log or a session summary (the rules or the folder layout show it), append this session's entry to today's log in the user's voice, with no editorializing, and refresh the derived summary. Skip this step when there is no such log.

## 4. Handoff file for unfinished work

If any work is unfinished, write a handoff file where the rules say (else in the project's private notes, e.g. `<notes>/handoff/<YYYY-MM-DD>-<topic>.md`). It must let a fresh agent start at once:

- **Resume command** for this conversation. Find the conversation id (the tool's session id, transcript file name, or the wrapper's listing) and write the exact command, e.g. `<wrapper> resume --id <conversation-id>` or the tool's own `--resume <id>`.
- **Where everything is**: a table of folders, docs, branches, PRs, task ids.
- **Open items**, each with owner and the exact next step.
- **Decisions not to reopen**, with a pointer to their rows.
- **Traps** already hit, pointing to the hotfix rows.

Keep it short and point to the rows instead of copying them. For a full runbook (inventory, procedure, rollback, cheat-sheet) use `satl-context-handoff`. When the session is long and the work goes on, say so: continuing in a fresh session from the handoff costs far fewer tokens than carrying the old history.

## 5. Record the session so it can be found again

Add one record (a lore memory, or a line in the project's sessions/topics list) with: topic, date, conversation id, terminal or session-manager id if any, working folder, handoff path, and the resume command. A later "where did we discuss X?" must find it by topic.

## 6. Put open items on the task tracker

If the project uses a task tracker (lore tasks, an issue tracker, the user's task tool), make sure every open item from step 4 is a task there, with links to the handoff, PR or thread. Update existing tasks instead of filing duplicates. A file alone is easy to miss.

## 7. Secrets

Never write a secret value anywhere: not in rows, logs, handoffs, task bodies or commit messages. Write only where it lives (`<secret-manager>/<path>`) and what uses it. While sweeping, never `cat`, `echo` or print a secret file or env value to check it. If a value was printed during the session, say so in the report and name it, so the user can decide about rotating it.

## 8. Commit and report

- If the project's rules allow local commits, commit only the files this step wrote (stage named paths, never `git add -A`), with the project's commit style and identity. Never push without asking.
- Report in a short list: what was saved where (row ids, file paths), the handoff path and resume command, the tasks created or updated. No recap of the session itself.

## Related skills

- `satl-session-os` decides *when* to write during a session; this skill is the full sweep at the end.
- `satl-project-memory` is the store to use when a project has `.ai/memory/` and no other designated store.
- `satl-context-handoff` writes the full runbook when the handoff in step 4 is not enough.
