## Commit Changes in Both Repositories (Parent + Embedded Shared)

Use this when asked to commit changes. The project has two repositories:
- Parent app repo: at the project root
- Embedded shared repo: located at `src/shared` (ignored by parent)

Always follow these steps:

### 1) Review pending changes

```bash
git status -s
git -C src/shared status -s
```

- Parent repo: only commit app files (exclude `package-lock.json`).
- Shared repo: commit only files inside `src/shared` from within that repo.

### 2) Commit the parent repo (exclude package-lock.json)

```bash
git pull --ff-only

# Stage only intended files (avoid src/shared — it’s ignored)
git add -A
git restore --staged package-lock.json

git commit -m "feat/fix/chore: your message for app repo"
git push
```

### 3) Commit the embedded shared repo

```bash
git -C src/shared fetch origin
git -C src/shared rev-parse --abbrev-ref HEAD   # determine current branch

git -C src/shared add -A
git -C src/shared restore --staged package-lock.json

git -C src/shared commit -m "feat(shared): your message"
git -C src/shared push origin HEAD:$(git -C src/shared rev-parse --abbrev-ref HEAD)
```

If the shared branch is protected:
```bash
git -C src/shared checkout -b chore/your-branch
git -C src/shared push -u origin chore/your-branch
# Open a PR to the target branch
```

### 4) Update local shared if needed

```bash
npm run shared:update
```

### Notes
- Never commit `src/shared` from the parent repo; it’s ignored and managed independently.
- Always exclude `package-lock.json` from both commits unless explicitly requested.


