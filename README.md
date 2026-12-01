<p align="center">
  <img src="brand/png/icon-512.png" alt="universal-skills logo — a 2×2 grid of skill modules" width="60" height="60">
</p>

# universal-skills

**An open-source library of portable agent skills for AI coding assistants.**

Drop-in `SKILL.md` capabilities for Claude Code, Cursor, Codex, Copilot, Windsurf, Gemini, and Cline — research closing, prompt engineering, context handoff, README/SEO, brand kits, repo launch, and more.

[![23 agent skills](https://img.shields.io/badge/skills-23-2563eb)](https://github.com/thesatellite-ai/universal-skills) [![Install via skills.sh](https://img.shields.io/badge/install-skills.sh-2563eb)](https://www.skills.sh/) ![Works with Claude Code, Cursor, Codex, Copilot, Gemini](https://img.shields.io/badge/works%20with-Claude%20Code%20·%20Cursor%20·%20Codex%20·%20Copilot%20·%20Gemini-2563eb) ![satl- namespace](https://img.shields.io/badge/namespace-satl---2563eb) [![GitHub stars](https://img.shields.io/github/stars/thesatellite-ai/universal-skills?style=social)](https://github.com/thesatellite-ai/universal-skills/stargazers)

**universal-skills** is a growing, open-source collection of **agent skills** — reusable, model-agnostic instruction modules that extend AI coding agents with new, dependable capabilities. Each skill is a self-contained `SKILL.md` (YAML frontmatter + instructions) that loads on demand, so you can teach **Claude Code**, **Cursor**, **Codex**, **GitHub Copilot**, **Windsurf**, **Gemini**, **Cline**, and other LLM agents to do real work — close research into decisions, engineer prompts, write a `CLAUDE.md`, generate a brand kit, or take a bare repo to open-source-ready — without re-explaining the workflow every session. Every skill is namespaced with the `satl-` prefix so the library scales to thousands without name collisions.

## Table of contents

- [Why universal-skills?](#why-universal-skills)
- [Install](#install)
- [Skills](#skills)
  - [satl-research-closer (featured)](#satl-research-closer)
  - [All skills](#all-skills)
  - [Repo launch family](#repo-launch-family)
- [FAQ](#faq)
- [Conventions](#conventions)

## Why universal-skills?

An **agent skill** is the highest-leverage way to make an AI coding assistant reliable: instead of re-prompting the same workflow every session, you encode it once as a `SKILL.md` and the agent invokes it by name. universal-skills is a curated, battle-tested set of those modules — written for real work, not demos — that works across every major agent because it's plain markdown, not a vendor plugin.

- **Portable across agents** — one skill format works with Claude Code, Cursor, Codex, Copilot, Windsurf, Gemini, and Cline.
- **Self-contained** — each skill is a directory with a `SKILL.md`; no cross-skill imports, no runtime, no lock-in.
- **One-command install** — add the whole collection (or browse and pick) via the open-source `skills` CLI from [skills.sh](https://www.skills.sh/).
- **Namespaced to scale** — the `satl-` prefix avoids collisions as the library grows to thousands of skills.
- **Opinionated and tested** — skills like `satl-research-closer` and `satl-code-standards` encode hard-won workflows, not generic advice.
- **AI-SEO aware** — README and repo skills (`satl-readme-pro`, `satl-repo-meta`) are built to rank in Google and get cited by AI Overviews / LLM answers.

| | **universal-skills** | Copy-paste prompts | Vendor-locked plugins | DIY per project |
|---|---|---|---|---|
| Works across multiple agents | ✅ | ⚠️ | ❌ | ⚠️ |
| Invoked by name, on demand | ✅ | ❌ | ✅ | ⚠️ |
| One-command install / update | ✅ | ❌ | ✅ | ❌ |
| No runtime / no lock-in | ✅ | ✅ | ❌ | ✅ |
| Versioned & shareable | ✅ | ⚠️ | ✅ | ❌ |

If you just want a one-off prompt, paste a prompt. If you want repeatable, named, cross-agent capabilities you install once and reuse everywhere — that's universal-skills.

## Install

Via [skills.sh](https://www.skills.sh/) (the open-source `skills` CLI):

```bash
# install the whole collection
npx skills add thesatellite-ai/universal-skills

# or browse first
npx skills
```

Then restart your agent (or reload skills) and invoke a skill by its frontmatter `name`.

## Skills

### `satl-research-closer`

**A research-closer, not a decision oracle.** Turns scattered research, AI-agent dumps, and markdown planning docs into one decision graph and forces closure.

- **Use it when:** you're drowning in research/planning files, re-prompting agents instead of deciding, have a folder of `*.md` that never converges, or ask "what did we decide / why / what's still open".
- **What it does:** ingests the dump → shapes it into an IBIS graph (questions / options / findings) → builds an ACH disconfirmation matrix (the surviving option is the *least-killed*, not the most-supported) → applies a forcing function (decide-now / genuinely-open / defer-to-user) → appends an immutable decision log.
- **What it won't do:** fabricate a decision where there is none (catalogs, memory, settled facts → filed as reference, not shaped), or decide taste/low-info/reversible calls for you (it tells you to just decide).
- **Hardened on five axes:** close · refuse · defer · partition · cross-source contradiction detection.

→ [`satl-research-closer/`](satl-research-closer/)

### All skills

Each skill links to its directory, which contains a `SKILL.md` plus a `README.md` explaining why it exists and what problem it solves.

| Skill | What it does |
|---|---|
| [satl&#8209;research&#8209;closer](satl-research-closer/) | Turn scattered research / AI-agent dumps / planning docs into one IBIS + ACH decision graph and force closure. (Featured above.) |
| [satl&#8209;prompt&#8209;builder](satl-prompt-builder/) | Prompt-engineering expert mode — build / refine / critique / diff prompts. Returns copy-paste-ready prompts with rationale, failure modes, variants. |
| [satl&#8209;persist&#8209;context](satl-persist-context/) | Before a session ends or its context runs out, saves everything a fresh session needs: decisions, rules, traps and facts into the project's own memory store (lore, a memory folder or notes), a handoff with the resume command, a findable session record, and tasks for open items. |
| [satl&#8209;save&#8209;verbatim](satl-save-verbatim/) | Save the previous assistant message to a file byte-for-byte — no edits, no wrapping. |
| [satl&#8209;ai&#8209;context](satl-ai-context/) | Generate a `CLAUDE.md` for a codebase so a fresh agent works without verbal explanation (incl. a what's-NOT-implemented section). |
| [satl&#8209;project&#8209;kickoff](satl-project-kickoff/) | Kick off a new library with an exploration phase before any code: bootstrap git, repolink and lore, run three parallel research agents (cross-ecosystem landscape with verified GitHub links, P0–P4 feature catalogue, local reference study), write CLAUDE.md and MISSION.md, then an architecture brainstorm with a recommendation per question and the open decisions filed in lore. |
| [satl&#8209;design&#8209;spec](satl-design-spec/) | Write a design as a small readable site instead of one long spec: every feature on one screen, a one-page why, zoom-level diagrams, one example followed step by step, a problem → fix → example guide, a cookbook of real tasks with every file and the exact output, and a decisions page. Ships the `design-spec` tool (init / build / check). |
| [satl&#8209;features&#8209;registry](satl-features-registry/) | In repos with a feature registry, patch the registry in the same turn you build/change a feature. |
| [satl&#8209;session&#8209;os](satl-session-os/) | Run session/decision/incident logging in the background — start, corrections, decisions, mistakes, end. |
| [satl&#8209;filemark&#8209;docs](satl-filemark-docs/) | Author internal docs (plans/ADRs/specs/.ai) with filemark component grammar via the `/filemark` skill. |
| [satl&#8209;context&#8209;handoff](satl-context-handoff/) | Produce a single self-contained handoff/runbook doc so a fresh agent can resume, reverse, or repeat a multi-step task with zero knowledge loss. |
| [satl&#8209;frontend&#8209;pitch](satl-frontend-pitch/) | Build a premium interactive "plan & roadmap" pitch deck as a real React app (TanStack Start + Tailwind + motion). Ships with full example sources. |
| [satl&#8209;homepage&#8209;positioning](satl-homepage-positioning/) | Diagnose + rewrite a product homepage / landing page for conversion using the Fletch PMM method (distilled from ~18 before/after teardowns) — diagnosis rubric, hero copy options, section-by-section spec, before→after annotations. |
| [satl&#8209;replay&#8209;checklist](satl-replay-checklist/) | Distill a session's recurring tasks, gotchas, and verification commands into a reusable project-type playbook a future session can replay — kills re-learning on sister projects. |
| [satl&#8209;spec&#8209;promises](satl-spec-promises/) | Make every "never / always / refuses" in a spec a tested promise: sweep each one against the built artifact (probes proven able to fail), fix or pin it, and install a gate that fails the build on an unlisted, reworded or untested promise. Ships the `spec-promises` CLI (stdlib python3, any language). |
| [satl&#8209;no&#8209;hardwire](satl-no-hardwire/) | Never hard-wire one model where users will need many: list the models real users bring, put a small interface in front of every policy with ours as the default, audit a codebase for hard-wires (file:line, who it blocks, severity) and fix only what the user picks, tests proven by breaking the code. |
| [satl&#8209;api&#8209;auth&#8209;audit](satl-api-auth-audit/) | Find every API operation an anonymous caller can run, probe production read-only, report before changing anything, then close the API by default: one entry-point gate with a short justified allowlist, scaffold CRUD removed, and a schema-walk test proven by breaking the gate. |
| [satl&#8209;code&#8209;standards](satl-code-standards/) | The standing engineering bar for every code change — four universal, stack-agnostic pillars: full type safety, zero hardcoded strings, context-dense comments, modular/importable structure. Points to project stack skills for concrete libraries. |
| [satl&#8209;favicon&#8209;audit](satl-favicon-audit/) | Diagnose + fix why a site shows the wrong/default/scaffold favicon in Google Search or the tab — broken web-manifest icon paths, missing 48px-multiple icon, scaffold leftovers, or a stale Google cache. Triages live-vs-cached first. |
| [satl&#8209;project&#8209;memory](satl-project-memory/) | Give a project a real memory: dated, immutable knowledge chunks in `.ai/memory/` (what / **why** / how / evidence / don't) plus `INDEX.md` + a `FILES.md` reverse index, so recall fires before you edit a file — not just at session start. Ships the optional `project-memory` helper. |
| [satl&#8209;agent&#8209;messaging](satl-agent-messaging/) | File-based mailbox so two or three Claude agents in separate sessions can pass notes — one message per file, read-once. Ships the `agentmsg` CLI with roles, `--all`/`--role` broadcast, optional archiving with replay, a background `watch` service that auto-delivers new mail, an auto-read hook installer, and playbooks. |

### Repo launch family

A set of skills that take a bare repo to a consistent, open-source-ready state, all reading one per-repo `brand.json` manifest. Run them together via [`satl-ship-repo`](satl-ship-repo/), or invoke any one directly. Each ships its own `README.md` explaining its purpose.

| Skill | What it does |
|---|---|
| [satl&#8209;ship&#8209;repo](satl-ship-repo/) | **Orchestrator.** Reads `brand.json` and runs the launch skills below in order (brand → readme → oss files → repo metadata → khanakia card). Use for the full pass; `init` writes the manifest, `status` audits what's done. |
| [satl&#8209;brand&#8209;kit](satl-brand-kit/) | Generates the full visual identity from the manifest: glyph concepts + palettes, every icon variant (color/dark/light/mono), favicon set, wordmark, lockups, light+dark OG covers, and design tokens — from one generator script. |
| [satl&#8209;readme&#8209;pro](satl-readme-pro/) | Turns a README into an SEO-ready landing page: logo header + badges, keyword-rich intro, "Why this?" pitch + comparison table, FAQ tuned for AI/Google — preserving every existing section. Delegates deep positioning to [satl&#8209;homepage&#8209;positioning](satl-homepage-positioning/). |
| [satl&#8209;oss&#8209;scaffold](satl-oss-scaffold/) | Scaffolds the OSS hygiene files filled from the manifest: LICENSE (Apache-2.0 default), CONTRIBUTING, CHANGELOG, CODE_OF_CONDUCT, SECURITY, `.github/` templates, FUNDING, `.editorconfig`, `.gitattributes`, `llms.txt`. |
| [satl&#8209;repo&#8209;meta](satl-repo-meta/) | Sets GitHub discoverability metadata via `gh`: About description, topics, homepage; and preps the 1280×640 social-preview image. |

> A sixth, project-specific step — adding the project to **khanakia.com/apps** — is not part of this universal collection. It lives in the `khanakia_com_tanstack` repo at `.claude/skills/satl-ship-to-khanakia/`, and `satl-ship-repo` runs it only when working in that repo.

## FAQ

**What is an "agent skill"?** A skill is a self-contained instruction module — a directory with a `SKILL.md` (YAML frontmatter giving it a `name` and `description`, plus markdown instructions) — that an AI coding agent loads on demand and invokes by name. It teaches the agent a repeatable workflow so you don't re-explain it every session.

**Which AI agents does universal-skills work with?** Any agent that reads the `SKILL.md` skill format — including Claude Code, Cursor, Codex, GitHub Copilot, Windsurf, Gemini, and Cline. The skills are plain markdown with no runtime, so they're portable rather than tied to one vendor.

**How do I install it?** Run `npx skills add thesatellite-ai/universal-skills` to add the whole collection, or `npx skills` to browse and pick — via the open-source `skills` CLI at [skills.sh](https://www.skills.sh/). Then reload your agent and call a skill by its frontmatter `name`.

**Do I need an API key or a paid plan?** No. The skills are markdown files in your repo or skills directory. You only need an AI agent that supports the skill format; there's no separate service, key, or subscription for the skills themselves.

**Can I install just one skill instead of all of them?** Yes — run `npx skills` to browse and select individual skills, or copy a single skill directory (each is self-contained with no cross-skill imports).

**How is this different from copy-pasting a prompt?** A prompt is one-shot and unversioned. A skill is named, reusable across projects and agents, installed once, and updated in one place — so the workflow stays consistent every time the agent runs it.

**What does the `satl-` prefix mean?** It's a namespace. Both the skill's directory and its frontmatter `name` use `satl-` so the library can grow to thousands of skills without name collisions across collections.

**How do I add or contribute a skill?** Create a directory named `satl-<your-skill>`, add a `SKILL.md` with `name` and `description` frontmatter plus instructions, and a `README.md` explaining why it exists. Keep it self-contained — no cross-skill imports. Then open a pull request.

## Conventions

- Skill directory + frontmatter `name` both use the `satl-` prefix.
- One `SKILL.md` per skill; supporting files (and a `README.md`) allowed alongside it.
- Skills are self-contained (no cross-skill imports).

## Names guard

Before contributing, enable the repo's git hooks once per clone: `git config core.hooksPath .githooks`. They run `scripts/check-names.sh`, which blocks private names (clients, people, internal hosts) from commits, commit messages and pushes. It reads a word list kept outside the repo (`$NAMES_GUARD_FILE` or `~/.config/names-guard/terms.txt`) and skips with a warning when there is none. Run it over the whole tree with `scripts/check-names.sh --all`. Words that are legitimate in this repo go in `.github/names-allow.txt`.
