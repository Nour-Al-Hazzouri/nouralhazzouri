# Branching Strategy

## Branches

| Branch                | Environment    | Agent access                                                                                                                   |
| --------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `main`                | Production     | **Untouched** unless Nour explicitly asks with clear instructions on what to do.                                               |
| `dev`                 | Staging        | Mostly receives PRs from GitHub. **Requires Nour's approval** for any direct interaction (commits, pushes, merges, or resets). |
| `<type>/<short-name>` | Feature / task | Agents may work, commit, and push here **only when requested by Nour**. Merged into `dev` via PR.                              |

## Feature Branch Workflow

- A branch represents a **feature**, not a single prompt or request. One feature branch may span multiple prompts and requests.
- Branch off `dev` when starting a new feature, and merge it back into `dev` when complete (done by Nour as a PR).
- Each working milestone on that branch is a commit (and push) **for that branch only**.
- **Commit and push only when requested by Nour.** Do not commit or push automatically after finishing a task.

## Naming Conventions

### Branch names

Use kebab-case with a conventional type prefix, kept short and consistent:

```text
<type>/<short-kebab-description>
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.

Examples:

- `feat/portfolio-cards`
- `fix/nav-mobile-overflow`
- `docs/branching-strategy`

### Commit messages

Use Conventional Commits:

```text
<type>(<scope>): <concise summary>

<optional short body: 1-3 bullets or lines summarizing what changed and why>
```

- **Title:** Keep under **50 characters** (hard cap **72**). Imperative mood, lowercase, no trailing period.
- **Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
- **Body (when needed):** Be thorough yet concise — give the reader a clear idea of what changed without making them read a wall of text. Wrap lines at **72 characters**.
