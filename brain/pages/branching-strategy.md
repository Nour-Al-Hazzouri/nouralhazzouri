---
id: branching-strategy
title: Git branching and commit strategy
category: decision
status: active
tags: [git, workflow, policy]
created: "2026-12-22T11:58:52"
updated: "2026-12-22T11:58:55"
---

<!-- compiled_truth -->
# Git branching and commit strategy

Canonical doc: `docs/branching-strategy.md` (summarized in `AGENTS.md`).

- **`main` (production):** Untouched by agents unless Nour explicitly asks with clear instructions.
- **`dev` (staging):** Mostly receives PRs from GitHub; requires Nour's approval for direct interaction.
- **Feature branches (`<type>/<short-kebab-description>`):** One branch per feature (may span multiple prompts/requests), branched from and merged back into `dev` via PR. Agents may commit and push inside feature branches only when requested by Nour.
- **Commits:** Conventional Commits (`<type>(<scope>): <summary>`), title under 50 characters (hard cap 72), concise yet thorough body wrapped at 72 characters.


## Timeline

- time: 2026-12-22T11:58:52
  kind: decision
  summary: Established main/dev/feature branch rules and Conventional Commits policy in docs/branching-strategy.md and AGENTS.md.
  source: created via brain create-page
  affects: [branching-strategy]

- time: 2026-12-22T11:58:55
  kind: decision
  summary: "Record branching rules, commit conventions, and agent commit/push constraints."
  source: brain update-truth
  affects: [branching-strategy]
