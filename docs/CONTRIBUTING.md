# Contributing (my workflow)

## Branches

- `main` is always working. Never commit to it directly.
- One short-lived branch per task, named `type/taskid-short-name`:
  - `feat/c9-areas`
  - `fix/c12-overpayment`
  - `docs/p2-erd`
  - `chore/c0-setup`

## Commits

[Conventional Commits](https://www.conventionalcommits.org/) with the task ID as the scope:

```text
feat(C9): add areas list endpoint
fix(C12): block payments above the remaining balance
docs(P2): add delete rules to the ERD
```

| Type | Use for |
| --- | --- |
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no code change |
| `refactor` | Code change that is not a feature or a fix |
| `test` | Adding or fixing tests |
| `chore` | Setup, config, dependencies |

## Every task

1. Open the task's issue and read its acceptance criteria.
2. Create the branch: `git switch -c feat/c9-areas`.
3. Commit in small steps with the message format above.
4. Push and open a pull request. The description says `Closes #N`.
5. Tick every acceptance criterion in the pull request.
6. Squash merge into `main`.
7. Delete the branch (on GitHub and locally).
