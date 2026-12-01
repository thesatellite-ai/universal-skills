# satl-persist-context — purpose & use case

## Why this skill exists

A session ends, or its context fills up, and everything it produced that is not in the code lives only in the chat: a decision and its reason, a correction the user made, a trap that cost an hour, the half-done work and its next step. The next session starts blind, and the user has to explain it all again. Users end up asking every session to "save your context" by hand, and each agent saves it somewhere different, often in its own tool memory that no other tool or teammate can read.

`satl-persist-context` is the one wrap-up pass that makes every session leave the same trail: rows in the project's own memory store, a handoff for unfinished work, a record that lets the conversation be found and resumed, and tasks for every open item.

## What it does

1. Reads the project's instruction files to find the designated memory store (lore when `.lore/` exists, else a project memory store, else the private notes), and never falls back to the tool's own auto-memory when the rules forbid it.
2. Sweeps the whole session into one row per item: decisions, rules (with the person's words), hotfixes, memories, open work. It updates existing rows instead of duplicating them and writes absolute dates.
3. Appends to the project's daily log and refreshes its summary, if the project keeps one.
4. Writes a short handoff for unfinished work, with the exact command to resume this conversation.
5. Records the session (topic, conversation id, folder, resume command) so it can be found by topic later.
6. Puts every open item on the project's task tracker.
7. Never writes or prints a secret value, only where it lives.
8. Commits only its own files when the rules allow, never pushes, and reports in a short list.

## How it differs from its neighbours

- `satl-session-os` is the discipline of writing *during* a session; this skill is the complete sweep at the end.
- `satl-project-memory` is one possible store; this skill picks whichever store the project designates.
- `satl-context-handoff` writes a full runbook; this skill writes a short handoff and points to it when more is needed.

## When to use it

- "Save context" / "save your memory" / "so a new session does not lose it."
- "Wrap up" or the session is ending.
- The context is getting long and the work should continue in a fresh session.
