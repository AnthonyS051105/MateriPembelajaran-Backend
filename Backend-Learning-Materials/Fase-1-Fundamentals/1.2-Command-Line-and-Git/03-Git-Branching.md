# 🌿 Git Branching & Merging

> **Branching = Superpower Git yang membuat collaboration & experimentation jadi mudah!**

---

## 📚 Table of Contents

1. [Apa itu Branch?](#-apa-itu-branch)
2. [Mengapa Branching Penting?](#-mengapa-branching-penting)
3. [Branch Basics](#-branch-basics)
4. [Merging Branches](#-merging-branches)
5. [Merge Conflicts](#-merge-conflicts)
6. [Branching Strategies](#-branching-strategies)
7. [Advanced Branching](#-advanced-branching)
8. [Rebase vs Merge](#-rebase-vs-merge)
9. [Best Practices](#-best-practices)
10. [Real-World Workflows](#-real-world-workflows)

---

## 🎯 Apa itu Branch?

**Branch** adalah pointer independen ke commit tertentu. Memungkinkan kamu bekerja di multiple "parallel universes" dari codebase yang sama.

### Analogi Mudah:

Bayangkan kamu menulis novel:

```
Main story (main branch):
Chapter 1 → Chapter 2 → Chapter 3

Alternative ending (feature branch):
Chapter 1 → Chapter 2 → Chapter 3 → Alt Chapter 4
                         ↓
                      (original) Chapter 4
```

Kamu bisa experiment dengan alternate ending tanpa merusak original story!

---

### Visual Branch:

```
         main
           │
           ▼
    A ──── B ──── C ──── D
                   │
                   └──── E ──── F    ← feature-login
                         │
                         └──── G    ← feature-payment
```

**Penjelasan:**

- `main` = Production branch (stable)
- `feature-login` = Developer 1 working on login
- `feature-payment` = Developer 2 working on payment
- Keduanya bekerja independently tanpa conflict!

---

## 💡 Mengapa Branching Penting?

### 1. **Parallel Development**

```
Developer A           Developer B           Developer C
(feat-login)          (feat-payment)        (fix-bug)
    │                     │                     │
    └─────────────────────┴─────────────────────┘
                          │
                      Merge semua
                      ke main branch
```

**Benefit:** Tim bisa kerja simultaneously tanpa stepping on each other's toes!

---

### 2. **Safe Experimentation**

```
main branch (stable, production-ready)
    │
    └──── experiment branch
           "Hmm, let's try a new approach..."

          If success → merge
          If fail → delete branch (no harm to main!)
```

---

### 3. **Feature Isolation**

```
main: v1.0 (working)
    │
    ├──── feature-A (in development)
    │
    └──── hotfix (emergency bug fix)
           ↓
        Merge hotfix immediately
        (feature-A still in progress)
```

**Benefit:** Production bugs bisa di-fix tanpa waiting for features to complete!

---

### 4. **Code Review & Quality**

```
Developer:
1. Create feature branch
2. Develop & test
3. Push branch to GitHub
4. Create Pull Request
5. Team reviews code
6. Make changes if needed
7. Approved → Merge to main
```

---

## 📝 Branch Basics

### 1. **Viewing Branches**

```bash
# List local branches
git branch

# Output:
#   main
# * feature-login    ← * indicates current branch

# List all branches (including remote)
git branch -a

# List remote branches
git branch -r

# Show last commit on each branch
git branch -v

# Show merged branches
git branch --merged

# Show unmerged branches
git branch --no-merged
```

---

### 2. **Creating Branches**

```bash
# Create new branch (but stay on current branch)
git branch feature-login

# Create and switch to new branch
git checkout -b feature-login
# or (modern way)
git switch -c feature-login

# Create branch from specific commit
git branch feature-login a1b2c3d

# Create branch from another branch
git checkout -b feature-login develop
```

**Naming conventions:**

```bash
# Features
feature/user-authentication
feature/payment-integration
feat/add-search

# Bug fixes
bugfix/login-error
fix/memory-leak
hotfix/critical-security

# Experiments
experiment/new-algorithm
exp/performance-optimization

# Releases
release/v1.0.0
release/2.5.0
```

---

### 3. **Switching Branches**

```bash
# Switch to existing branch (old way)
git checkout feature-login

# Switch to existing branch (new way, recommended)
git switch feature-login

# Create and switch (new way)
git switch -c new-feature

# Switch to previous branch
git switch -

# Switch with uncommitted changes (stash first)
git stash
git switch other-branch
git stash pop
```

**What happens when you switch:**

```
Before switch (on main):
app.js         ← Version from main branch
README.md      ← Version from main branch

After switch (on feature-login):
app.js         ← Version from feature-login branch
README.md      ← Version from feature-login branch
new-file.js    ← Only exists in feature-login
```

---

### 4. **Deleting Branches**

```bash
# Delete merged branch (safe)
git branch -d feature-login

# Force delete unmerged branch (DANGER!)
git branch -D feature-login

# Delete remote branch
git push origin --delete feature-login
# or
git push origin :feature-login
```

**Best practice:** Delete branches after merge untuk keep repo clean.

---

### 5. **Renaming Branches**

```bash
# Rename current branch
git branch -m new-name

# Rename other branch
git branch -m old-name new-name

# Rename main to main (convention update)
git branch -m master main
```

---

## 🔀 Merging Branches

### Types of Merges:

#### 1. **Fast-Forward Merge**

**When:** No divergent commits (linear history)

```
Before merge:
    A ──── B ──── C (main)
                   │
                   └──── D ──── E (feature)

After merge (fast-forward):
    A ──── B ──── C ──── D ──── E (main, feature)
```

**Command:**

```bash
git checkout main
git merge feature
# Output: Fast-forward
```

**Characteristic:**

- No merge commit created
- Simply moves pointer forward
- Clean, linear history

---

#### 2. **Three-Way Merge**

**When:** Branches have diverged

```
Before merge:
                   ┌──── D (feature)
                   │
    A ──── B ──── C ──── F (main)

After merge:
                   ┌──── D ────┐
                   │            ▼
    A ──── B ──── C ──── F ──── M (main)
                                 │
                            Merge commit
```

**Command:**

```bash
git checkout main
git merge feature
# Creates merge commit
```

**Characteristic:**

- Creates merge commit
- Preserves branch history
- Shows where branches came together

---

#### 3. **Squash Merge**

**When:** Want to combine all feature commits into one

```
Before merge:
                   ┌──── D ──── E ──── F (feature)
                   │         (3 commits)
    A ──── B ──── C (main)

After squash merge:
    A ──── B ──── C ──── G (main)
                          │
                    All changes from D, E, F
                    combined into single commit
```

**Command:**

```bash
git checkout main
git merge --squash feature
git commit -m "Add feature X (squashed)"
```

**Benefit:** Cleaner history (no cluttering with WIP commits)

---

### Basic Merge Workflow:

```bash
# 1. Switch to target branch (where you want to merge INTO)
git checkout main

# 2. Merge source branch
git merge feature-login

# 3. If conflicts, resolve them (see next section)

# 4. Push merged result
git push origin main

# 5. Delete feature branch (optional but recommended)
git branch -d feature-login
git push origin --delete feature-login
```

---

### Merge Options:

```bash
# Default merge
git merge feature

# Fast-forward only (fail if not possible)
git merge --ff-only feature

# No fast-forward (always create merge commit)
git merge --no-ff feature

# Squash merge
git merge --squash feature

# Abort merge (if conflicts too complex)
git merge --abort
```

---

## ⚔️ Merge Conflicts

**Conflict terjadi ketika:**

- Same file modified di both branches
- Same lines changed differently
- Git tidak bisa auto-merge

### Example Conflict:

#### File di branch `main`:

```javascript
function greet(name) {
  return "Hello, " + name;
}
```

#### File di branch `feature`:

```javascript
function greet(name) {
  return "Hi, " + name + "!";
}
```

#### After merge attempt:

```bash
$ git merge feature
Auto-merging app.js
CONFLICT (content): Merge conflict in app.js
Automatic merge failed; fix conflicts and then commit the result.
```

#### Conflict markers in file:

```javascript
function greet(name) {
<<<<<<< HEAD (current change - main branch)
    return "Hello, " + name;
=======
    return "Hi, " + name + "!";
>>>>>>> feature (incoming change - feature branch)
}
```

---

### Resolving Conflicts:

#### Step 1: Check conflict status

```bash
git status
# Both modified:   app.js
```

#### Step 2: Open conflicted file & decide

```javascript
// Option 1: Keep main version
function greet(name) {
  return "Hello, " + name;
}

// Option 2: Keep feature version
function greet(name) {
  return "Hi, " + name + "!";
}

// Option 3: Combine both (manual edit)
function greet(name) {
  return "Hello, " + name + "!"; // Best of both!
}
```

#### Step 3: Remove conflict markers

Remove `<<<<<<<`, `=======`, `>>>>>>>` lines.

#### Step 4: Mark as resolved

```bash
git add app.js
```

#### Step 5: Complete merge

```bash
git commit
# Git opens editor with default merge message
# Save and close
```

#### Step 6: Verify

```bash
git log --oneline --graph
```

---

### Tools for Conflict Resolution:

```bash
# Use merge tool (graphical)
git mergetool

# VS Code conflict resolution
# VS Code automatically detects conflicts
# Shows buttons: "Accept Current" | "Accept Incoming" | "Accept Both"

# Show conflict details
git diff

# List conflicted files
git status

# Abort merge (start over)
git merge --abort
```

---

### Preventing Conflicts:

1. **Communicate with team** - Know who's working on what
2. **Small, frequent merges** - Don't let branches diverge too much
3. **Pull regularly** - Stay up to date with main
4. **Modular code** - Different features in different files
5. **Code review** - Catch potential conflicts early

---

## 🏗️ Branching Strategies

### 1. **GitHub Flow** (Simple, recommended for small teams)

```
main (production-ready)
  │
  ├──── feature-1 (develop)
  │        │
  │        └──── (PR → review → merge)
  │              ↓
  ├──────────── main (deploy)
  │
  ├──── feature-2 (develop)
  │        │
  │        └──── (PR → review → merge)
  │              ↓
  └──────────── main (deploy)
```

**Rules:**

- `main` always deployable
- Create feature branch from `main`
- Regular commits
- Open Pull Request
- After review → merge
- Immediate deploy

**Best for:** Web apps, continuous deployment

---

### 2. **Git Flow** (Complex, for releases)

```
master (production)
  │
  ├──── develop (integration)
  │       │
  │       ├──── feature/login
  │       ├──── feature/payment
  │       │       │
  │       │       └──── merge to develop
  │       │
  │       ├──── release/v1.0
  │       │       │
  │       │       ├──── bug fixes
  │       │       └──── merge to master & develop
  │       │
  │       └──── hotfix/critical-bug
  │               │
  │               └──── merge to master & develop
  │
  └──── master (v1.0 deployed)
```

**Branches:**

- `master` - Production releases
- `develop` - Integration branch
- `feature/*` - New features
- `release/*` - Release preparation
- `hotfix/*` - Emergency fixes

**Best for:** Software with scheduled releases (mobile apps, desktop software)

---

### 3. **Trunk-Based Development** (Modern, continuous integration)

```
main (always releasable)
  │
  ├──── short-lived-feature-1 (1-2 days max)
  │        │
  │        └──── merge (CI/CD tests)
  │              ↓
  ├──────────── main (continuous deployment)
  │
  ├──── short-lived-feature-2 (hours to 1 day)
  │        │
  │        └──── merge
  │              ↓
  └──────────── main (deployed)
```

**Rules:**

- Very short-lived branches (hours to max 2 days)
- Frequent integration to main
- Feature flags for incomplete features
- Strong CI/CD pipeline

**Best for:** High-performing teams, cloud-native apps

---

## 🚀 Advanced Branching

### 1. **Cherry-Pick**

Copy specific commit from one branch to another.

```
main:       A ──── B ──── C
                            ↑
feature:    A ──── B ──── D ──── E ──── F
                           ↑
                    Want to copy D to main
```

**Command:**

```bash
# Get commit hash from feature branch
git log feature --oneline
# Output: abc123 Add important fix

# Switch to target branch
git checkout main

# Cherry-pick specific commit
git cherry-pick abc123

# Result:
# main:    A ──── B ──── C ──── D' (copy of D)
```

**Use cases:**

- Apply hotfix to multiple branches
- Backport features
- Extract specific commits

---

### 2. **Rebase**

Reapply commits on top of another branch.

```
Before rebase:
                   ┌──── D ──── E (feature)
                   │
    A ──── B ──── C ──── F ──── G (main)

After rebase:
    A ──── B ──── C ──── F ──── G (main)
                                  │
                                  └──── D' ──── E' (feature)
```

**Command:**

```bash
git checkout feature
git rebase main

# Or in one command:
git rebase main feature
```

**Interactive rebase:**

```bash
# Rebase last 3 commits interactively
git rebase -i HEAD~3

# Editor opens:
pick abc123 Commit 1
pick def456 Commit 2
pick ghi789 Commit 3

# Can change to:
pick abc123 Commit 1
squash def456 Commit 2   # Merge with previous
fixup ghi789 Commit 3    # Merge, discard message
# Or: reword, edit, drop
```

---

### 3. **Stashing**

Save uncommitted changes temporarily.

```bash
# Save changes (stash)
git stash

# Or with message
git stash save "WIP: working on feature X"

# List stashes
git stash list
# stash@{0}: WIP: working on feature X
# stash@{1}: Old stash

# Apply latest stash (keep in stash list)
git stash apply

# Apply and remove from stash list
git stash pop

# Apply specific stash
git stash apply stash@{1}

# Drop stash
git stash drop stash@{0}

# Clear all stashes
git stash clear
```

**Workflow:**

```bash
# You're on feature branch with uncommitted changes
git stash

# Switch to main for hotfix
git switch main
# Fix bug
git commit -m "Hotfix"

# Switch back and restore work
git switch feature
git stash pop
```

---

### 4. **Tags**

Mark specific points in history (usually for releases).

```bash
# Lightweight tag
git tag v1.0.0

# Annotated tag (recommended)
git tag -a v1.0.0 -m "Release version 1.0.0"

# Tag specific commit
git tag -a v0.9.0 abc123 -m "Beta release"

# List tags
git tag

# Show tag details
git show v1.0.0

# Push tags to remote
git push origin v1.0.0
git push origin --tags  # All tags

# Delete tag
git tag -d v1.0.0
git push origin --delete v1.0.0
```

---

## ⚖️ Rebase vs Merge

### When to use **Merge**:

```bash
git merge feature
```

**Pros:**

- ✅ Preserves complete history
- ✅ Safe (non-destructive)
- ✅ Shows when branches merged
- ✅ Good for public branches

**Cons:**

- ❌ History can be cluttered
- ❌ Many merge commits

**Use when:**

- Working on shared/public branches
- Want to preserve full history
- Multiple people on same branch

---

### When to use **Rebase**:

```bash
git rebase main
```

**Pros:**

- ✅ Clean, linear history
- ✅ Easier to understand
- ✅ No merge commits

**Cons:**

- ❌ Rewrites history
- ❌ Dangerous for shared branches
- ❌ Can be confusing for beginners

**Use when:**

- Cleaning up local branch before merge
- Feature branch not shared
- Want linear history

---

### Golden Rule of Rebase:

**❌ NEVER rebase public/shared branches!**

```bash
# ❌ BAD: Rebase main (others are using it)
git checkout main
git rebase feature

# ✅ GOOD: Rebase your private feature branch
git checkout feature
git rebase main
```

---

## ✅ Best Practices

### 1. **Branch Naming**

```bash
# ✅ GOOD:
feature/user-authentication
bugfix/login-timeout
hotfix/security-patch
release/v2.1.0

# ❌ BAD:
test
branch1
johns-branch
temp
```

### 2. **Branch Lifecycle**

```bash
# Create
git checkout -b feature/new-feature

# Develop
git add .
git commit -m "Implement feature X"

# Keep updated with main
git checkout main
git pull
git checkout feature/new-feature
git rebase main

# Finish
git checkout main
git merge feature/new-feature
git branch -d feature/new-feature
git push origin --delete feature/new-feature
```

### 3. **Pull Requests**

```bash
# 1. Push feature branch
git push origin feature/new-feature

# 2. Open PR on GitHub/GitLab
# 3. Code review
# 4. Make changes if needed
git add .
git commit -m "Address review comments"
git push origin feature/new-feature

# 5. Squash & merge (GitHub button)
# 6. Delete branch
```

### 4. **Commit Before Switch**

```bash
# ✅ GOOD:
git add .
git commit -m "WIP: working on feature"
git switch main

# Or stash if not ready to commit
git stash
git switch main
```

### 5. **Regular Integration**

```bash
# Update feature branch regularly (at least daily)
git checkout main
git pull
git checkout feature-branch
git merge main  # Or: git rebase main

# Prevents large conflicts
```

---

## 🏢 Real-World Workflows

### Workflow 1: Solo Developer

```bash
# Work directly on main
git checkout main
git pull
# ... make changes ...
git add .
git commit -m "Add feature"
git push

# Or use feature branches for experiments
git checkout -b experiment
# ... try new approach ...
# If works:
git checkout main && git merge experiment
# If doesn't work:
git checkout main && git branch -D experiment
```

---

### Workflow 2: Small Team (GitHub Flow)

```bash
# Developer A: Start feature
git checkout main
git pull
git checkout -b feature/user-profile
# ... develop ...
git add . && git commit -m "Add user profile"
git push origin feature/user-profile
# Open Pull Request on GitHub

# Developer B: Review on GitHub
# "Looks good, but fix typo on line 23"

# Developer A: Address feedback
# ... fix typo ...
git add . && git commit -m "Fix typo"
git push origin feature/user-profile

# Developer B: Approve & Merge (via GitHub)
# GitHub: Squash and merge → Delete branch

# Developer A: Cleanup local
git checkout main
git pull
git branch -d feature/user-profile
```

---

### Workflow 3: Large Team (Git Flow)

```bash
# Setup
git checkout -b develop

# Feature development
git checkout develop
git checkout -b feature/payment-gateway
# ... develop for 1 week ...
git push origin feature/payment-gateway
# Merge to develop (via PR)

# Release preparation
git checkout develop
git checkout -b release/v1.0.0
# Fix bugs, update version, changelog
git commit -m "Prepare v1.0.0"

# Release
git checkout main
git merge release/v1.0.0
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin main --tags

# Also merge back to develop
git checkout develop
git merge release/v1.0.0

# Hotfix (emergency!)
git checkout main
git checkout -b hotfix/critical-security
# ... fix ...
git commit -m "Fix security issue"

# Merge to both main and develop
git checkout main && git merge hotfix/critical-security
git checkout develop && git merge hotfix/critical-security
git push --all
```

---

## 🎯 Common Scenarios

### Scenario 1: "I committed to wrong branch"

```bash
# You're on main, but should be on feature branch
git log --oneline -1  # Get commit hash: abc123

# Undo commit on main (keep changes)
git reset HEAD~1

# Switch to correct branch
git checkout feature-branch

# Commit there
git add .
git commit -m "Correct commit on feature branch"
```

---

### Scenario 2: "Need urgent fix while working on feature"

```bash
# You're on feature branch with uncommitted work
git stash save "WIP: feature X"

# Make hotfix
git checkout main
git checkout -b hotfix/urgent-fix
# ... fix ...
git commit -m "Urgent fix"
git checkout main
git merge hotfix/urgent-fix
git push

# Back to feature
git checkout feature
git stash pop
```

---

### Scenario 3: "Feature branch outdated, conflicts likely"

```bash
# Update feature branch with latest main
git checkout main
git pull

git checkout feature-branch
git merge main
# Resolve conflicts if any
git add .
git commit -m "Merge main into feature-branch"

# Or with rebase (cleaner):
git checkout feature-branch
git rebase main
# Resolve conflicts
git add .
git rebase --continue
```

---

## 📚 Quick Reference

### Branch Operations:

```bash
# Create & switch
git checkout -b branch-name
git switch -c branch-name

# List branches
git branch              # Local
git branch -a           # All
git branch -r           # Remote

# Switch
git checkout branch-name
git switch branch-name

# Delete
git branch -d branch-name       # Safe
git branch -D branch-name       # Force
git push origin --delete branch # Remote

# Rename
git branch -m new-name
```

### Merging:

```bash
# Merge
git merge branch-name
git merge --no-ff branch-name
git merge --squash branch-name

# Abort merge
git merge --abort

# Show merged branches
git branch --merged
```

### Advanced:

```bash
# Rebase
git rebase main
git rebase -i HEAD~3

# Cherry-pick
git cherry-pick abc123

# Stash
git stash
git stash pop
git stash list

# Tags
git tag v1.0.0
git tag -a v1.0.0 -m "Release"
git push --tags
```

---

## 🎓 Practice Exercises

### Exercise 1: Basic Branching

```bash
# 1. Create feature branch
# 2. Make 2 commits
# 3. Switch to main
# 4. Merge feature branch
# 5. Delete feature branch
```

### Exercise 2: Conflict Resolution

```bash
# 1. Create 2 branches from main
# 2. Edit same file in both
# 3. Merge first branch
# 4. Merge second branch (conflict!)
# 5. Resolve conflict
```

### Exercise 3: Git Flow

```bash
# 1. Create develop branch
# 2. Create feature branch from develop
# 3. Complete feature
# 4. Merge to develop
# 5. Create release branch
# 6. Merge release to main
```

---

## 🔗 Resources

- **Learn Git Branching:** https://learngitbranching.js.org/ (Interactive!)
- **GitHub Flow Guide:** https://guides.github.com/introduction/flow/
- **Git Flow Cheatsheet:** https://danielkummer.github.io/git-flow-cheatsheet/
- **Atlassian Git Tutorials:** https://www.atlassian.com/git/tutorials

---

## 📝 Summary

**Key Takeaways:**

- Branches enable parallel development
- Merge brings branches together
- Conflicts are normal, resolve carefully
- Choose branching strategy that fits team size
- Merge for shared branches, rebase for private
- Regular integration prevents big conflicts

**Essential Commands:**

- `git branch`, `git checkout -b`
- `git merge`, `git rebase`
- `git stash`, `git cherry-pick`
- `git tag`

**Remember:**

- Branch early, branch often
- Keep branches short-lived
- Delete merged branches
- Communicate with team
- Test before merging

---

**Congratulations!** 🎉 You now understand Git branching & merging!

**Practice makes perfect!** 🚀
