# 🌳 Git Basics - Version Control System

> **Git adalah tool WAJIB untuk developer modern - learn it, master it, love it!**

---

## 📚 Table of Contents

1. [Apa itu Git?](#-apa-itu-git)
2. [Mengapa Git Penting?](#-mengapa-git-penting)
3. [Git vs GitHub](#-git-vs-github)
4. [Git Installation & Setup](#-git-installation--setup)
5. [Git Workflow](#-git-workflow)
6. [Basic Git Commands](#-basic-git-commands)
7. [Working with Remotes](#-working-with-remotes)
8. [Git Status Lifecycle](#-git-status-lifecycle)
9. [Ignoring Files](#-ignoring-files)
10. [Viewing History](#-viewing-history)
11. [Undoing Changes](#-undoing-changes)
12. [Best Practices](#-best-practices)

---

## 🎯 Apa itu Git?

**Git** adalah **Distributed Version Control System (DVCS)** yang memungkinkan kamu:

- 📝 Track perubahan code
- 🔙 Kembali ke versi sebelumnya
- 👥 Collaborate dengan tim
- 🌿 Bekerja di multiple branches
- 🔄 Merge changes dari berbagai source

### Analogi Mudah:

**Git seperti "Time Machine" untuk code:**

```
v1.0          v1.1          v1.2          v1.3
│             │             │             │
│ Add login   │ Fix bug     │ Add profile │
│             │             │             │
└─────────────┴─────────────┴─────────────┘
     Commit       Commit       Commit
```

Kapan pun code rusak, tinggal "time travel" kembali ke versi yang working!

---

## 💡 Mengapa Git Penting?

### 1. **Tanpa Git:**

```
myproject/
├── app.js
├── app-backup.js
├── app-final.js
├── app-final-REAL.js
├── app-final-REAL-v2.js
└── app-final-REAL-v2-USE-THIS-ONE.js  😱
```

**Masalah:**

- ❌ Tidak tahu versi mana yang terbaru
- ❌ Tidak tahu apa yang berubah
- ❌ Tidak bisa collaborate (file conflict!)
- ❌ Tidak bisa kembali ke versi sebelumnya dengan mudah

### 2. **Dengan Git:**

```bash
$ git log --oneline
d3f4a1b (HEAD -> main) Add user profile feature
b2c8e9a Fix login bug
a1b2c3d Add user authentication
```

**Keuntungan:**

- ✅ Clear history of changes
- ✅ Tahu siapa yang change apa dan kapan
- ✅ Easy collaboration
- ✅ Safe experimentation (branches)
- ✅ Easy rollback

---

### Real-World Scenarios:

#### Scenario 1: Bug dalam Production

```bash
# Production error! Harus rollback ASAP
git log --oneline
# a1b2c3d (origin/main) Add payment feature ← Bug di sini!
# d4e5f6g Working version

git revert a1b2c3d    # Undo perubahan payment feature
git push origin main  # Deploy fix
```

#### Scenario 2: Multiple Developers

```
Developer A:                Developer B:
├── Feature login           ├── Feature payment
│   (branch: feat-login)    │   (branch: feat-payment)
│                           │
└── Merge ke main ──────────┴── Merge ke main
                            │
                        No conflict! 🎉
```

#### Scenario 3: Code Review

```bash
# Developer submit code
git push origin feature-branch

# Team lead review
# "Change line 45, fix typo"

# Developer update
git commit -m "Fix typo based on review"
git push origin feature-branch
```

---

## 🔄 Git vs GitHub

Ini BUKAN hal yang sama!

| Git                                | GitHub                              |
| ---------------------------------- | ----------------------------------- |
| **Software** (program di komputer) | **Service** (website)               |
| Version control system             | Hosting untuk Git repositories      |
| Works offline                      | Perlu internet                      |
| Command line tool                  | Web interface + collaboration tools |
| **Linus Torvalds** (creator)       | **Microsoft** (owner)               |

**Analogi:**

- **Git** = Microsoft Word (software untuk edit dokumen)
- **GitHub** = Google Drive (tempat simpan & share dokumen)

**Alternatif GitHub:**

- **GitLab** - Open source, self-hosted option
- **Bitbucket** - By Atlassian, integrate dengan Jira
- **Gitea** - Lightweight, self-hosted

---

## 🛠️ Git Installation & Setup

### 1. Install Git

#### Linux (Ubuntu/Debian):

```bash
sudo apt update
sudo apt install git
```

#### macOS:

```bash
# Using Homebrew
brew install git

# Or download dari git-scm.com
```

#### Windows:

```bash
# Download Git for Windows
# https://git-scm.com/download/win
```

### 2. Verify Installation

```bash
git --version
# Output: git version 2.34.1
```

---

### 3. Initial Configuration

**WAJIB dilakukan setelah install!**

```bash
# Set your name (muncul di commit history)
git config --global user.name "Your Name"

# Set your email
git config --global user.email "your.email@example.com"

# Set default branch name
git config --global init.defaultBranch main

# Set default editor (optional)
git config --global core.editor "code --wait"  # VS Code
# or
git config --global core.editor "nano"          # Nano

# Enable colors (optional, tapi recommended)
git config --global color.ui auto

# Check configuration
git config --list
```

**Configuration Levels:**

- `--system` = Apply to all users
- `--global` = Apply to your user (recommended)
- `--local` = Apply to current repository only

**View specific config:**

```bash
git config user.name
git config user.email
```

---

## 🔄 Git Workflow

### Three States of Git:

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│  Working    │      │   Staging   │      │    Local    │
│  Directory  │──────│    Area     │──────│  Repository │
│             │ add  │  (Index)    │commit│   (.git)    │
└─────────────┘      └─────────────┘      └─────────────┘
     │                                            │
     │  Modified                           Committed
     │                                            │
     └────────────────────────────────────────────┘
```

### Status Lifecycle:

1. **Untracked** - File baru, belum di-track Git
2. **Modified** - File changed, tapi belum staged
3. **Staged** - File ready untuk commit
4. **Committed** - Changes saved ke repository

**Visual:**

```
File baru       edit file        git add         git commit
(untracked) → (modified) → (staged) → (committed)
    │              │              │              │
    └──────────────┴──────────────┴──────────────┘
           Dapat di-rollback kapan saja
```

---

## 📝 Basic Git Commands

### 1. **`git init`** - Initialize Repository

Membuat folder menjadi Git repository.

```bash
# Buat folder baru
mkdir my-project
cd my-project

# Initialize Git
git init
# Output: Initialized empty Git repository in /path/to/my-project/.git/

# Check hidden .git folder
ls -la
# drwxr-xr-x  .git/  ← Git metadata disimpan di sini
```

**Kapan pakai:**

- Mulai project baru
- Convert existing project ke Git

---

### 2. **`git status`** - Check Status

Command paling sering dipakai! Menampilkan status repository.

```bash
git status
```

**Example output:**

```
On branch main
Your branch is up to date with 'origin/main'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   README.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        new-file.txt

no changes added to commit (use "git add" and/or "git commit -a")
```

**Short version:**

```bash
git status -s
# M  README.md      ← Modified
# ?? new-file.txt   ← Untracked
```

**Status codes:**

- `??` = Untracked
- `A` = Added (staged)
- `M` = Modified
- `D` = Deleted
- `R` = Renamed

---

### 3. **`git add`** - Stage Changes

Memindahkan files dari "Working Directory" ke "Staging Area".

```bash
# Add specific file
git add filename.txt

# Add multiple files
git add file1.txt file2.js

# Add all .js files
git add *.js

# Add all files in directory
git add src/

# Add all changes (new, modified, deleted)
git add .
git add --all

# Add interactively (pilih per-hunk)
git add -p
```

**Best Practice:**

```bash
# ❌ JANGAN:
git add .    # Add semua tanpa review

# ✅ LAKUKAN:
git status              # Review changes dulu
git add specific-files  # Add selectively
git status              # Verify
```

---

### 4. **`git commit`** - Save Changes

Menyimpan staged changes ke repository dengan message.

```bash
# Basic commit
git commit -m "Add user authentication"

# Multi-line message
git commit -m "Add user authentication" -m "- Implement JWT tokens
- Add login/logout endpoints
- Add password hashing"

# Commit with editor (write detailed message)
git commit

# Add all modified files + commit (skip staging)
git commit -a -m "Quick fix"
# or
git commit -am "Quick fix"
```

**Commit Message Best Practices:**

```bash
# ✅ GOOD:
git commit -m "Fix login bug when email contains special chars"
git commit -m "Add user profile API endpoint"
git commit -m "Update dependencies to fix security vulnerabilities"

# ❌ BAD:
git commit -m "fix"
git commit -m "update"
git commit -m "asdfasdf"
git commit -m "final version"
```

**Conventional Commits Format:**

```bash
git commit -m "feat: add user authentication"
git commit -m "fix: resolve login timeout issue"
git commit -m "docs: update API documentation"
git commit -m "refactor: simplify database query logic"
git commit -m "test: add unit tests for auth module"
git commit -m "chore: update dependencies"
```

**Types:**

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style (formatting)
- `refactor` - Code refactoring
- `test` - Tests
- `chore` - Maintenance

---

### 5. **`git log`** - View History

Melihat commit history.

```bash
# Full log
git log

# One line per commit (recommended)
git log --oneline

# With graph (visual branches)
git log --oneline --graph --all

# Show last N commits
git log -5

# Show commits by author
git log --author="Anthony"

# Show commits with specific file
git log -- filename.txt

# Show commits in date range
git log --since="2 weeks ago"
git log --since="2026-01-01"

# Show diff in commits
git log -p
```

**Output format:**

```bash
$ git log --oneline
d3f4a1b (HEAD -> main) Add user profile feature
b2c8e9a Fix login bug
a1b2c3d Add user authentication
```

**Custom format:**

```bash
git log --pretty=format:"%h - %an, %ar : %s"
# d3f4a1b - Anthony, 2 hours ago : Add user profile feature
```

**Format placeholders:**

- `%h` = Short commit hash
- `%H` = Full commit hash
- `%an` = Author name
- `%ae` = Author email
- `%ar` = Author date (relative)
- `%ad` = Author date
- `%s` = Commit message

---

### 6. **`git diff`** - Show Changes

Melihat perubahan detail.

```bash
# Show unstaged changes (working directory vs staging)
git diff

# Show staged changes (staging vs last commit)
git diff --staged
# or
git diff --cached

# Show changes in specific file
git diff filename.txt

# Compare two commits
git diff a1b2c3d d3f4a1b

# Compare branches
git diff main..feature-branch

# Show only filenames that changed
git diff --name-only

# Show statistics
git diff --stat
```

**Output example:**

```diff
diff --git a/app.js b/app.js
index 1234567..abcdefg 100644
--- a/app.js
+++ b/app.js
@@ -10,6 +10,7 @@ function login(username, password) {
   if (!username || !password) {
+    throw new Error('Username and password required');
-    return false;
   }
```

**Symbols:**

- `+` = Line added (green)
- `-` = Line removed (red)
- `@@` = Line numbers

---

### 7. **`git rm`** - Remove Files

Menghapus file dari repository.

```bash
# Remove file (from working dir + staging)
git rm filename.txt

# Remove from Git but keep in working directory
git rm --cached filename.txt

# Remove directory
git rm -r directory/

# Force remove (if file modified)
git rm -f filename.txt
```

**After `git rm`, jangan lupa commit:**

```bash
git rm old-file.txt
git commit -m "Remove old-file.txt"
```

---

### 8. **`git mv`** - Move/Rename Files

Rename atau move file.

```bash
# Rename file
git mv oldname.txt newname.txt

# Move file
git mv file.txt directory/

# Commit the change
git commit -m "Rename oldname.txt to newname.txt"
```

**Without `git mv`:**

```bash
# Manual way (Git detects automatically)
mv oldname.txt newname.txt
git add newname.txt
git rm oldname.txt
```

---

## 🌐 Working with Remotes

### Remote Repository Basics:

**Remote** = Copy of repository di server (GitHub, GitLab, etc).

```
Local Repository        Remote Repository
(Your Computer)         (GitHub)
     │                       │
     │  git push            │
     │ ───────────────────> │
     │                       │
     │  git pull            │
     │ <─────────────────── │
     │                       │
```

---

### 1. **`git clone`** - Clone Repository

Download existing repository dari remote.

```bash
# Clone via HTTPS
git clone https://github.com/username/repo-name.git

# Clone via SSH
git clone git@github.com:username/repo-name.git

# Clone to specific folder
git clone https://github.com/username/repo-name.git my-folder

# Clone specific branch
git clone -b branch-name https://github.com/username/repo-name.git

# Shallow clone (faster, less history)
git clone --depth 1 https://github.com/username/repo-name.git
```

**After clone:**

```bash
cd repo-name
git remote -v
# origin  https://github.com/username/repo-name.git (fetch)
# origin  https://github.com/username/repo-name.git (push)
```

---

### 2. **`git remote`** - Manage Remotes

```bash
# List remotes
git remote
# origin

# List with URLs
git remote -v
# origin  https://github.com/user/repo.git (fetch)
# origin  https://github.com/user/repo.git (push)

# Add remote
git remote add origin https://github.com/username/repo-name.git

# Add additional remote
git remote add upstream https://github.com/original/repo.git

# Remove remote
git remote remove origin

# Rename remote
git remote rename origin destination

# Show remote details
git remote show origin
```

**Common remote names:**

- `origin` = Your repository
- `upstream` = Original repository (for forks)

---

### 3. **`git push`** - Upload to Remote

Upload local commits ke remote repository.

```bash
# Push to remote (first time)
git push -u origin main
# -u sets upstream (tracking)

# Push (after setting upstream)
git push

# Push specific branch
git push origin feature-branch

# Push all branches
git push --all

# Push tags
git push --tags

# Force push (DANGER!)
git push --force
# or safer:
git push --force-with-lease
```

**Workflow:**

```bash
# 1. Make changes
echo "console.log('Hello');" > app.js

# 2. Stage
git add app.js

# 3. Commit
git commit -m "Add hello message"

# 4. Push
git push origin main
```

**Common errors:**

```bash
# Error: "Updates were rejected"
# Solution: Pull first, then push
git pull origin main
git push origin main
```

---

### 4. **`git fetch`** - Download Changes

Download changes dari remote TANPA merge.

```bash
# Fetch from origin
git fetch origin

# Fetch all remotes
git fetch --all

# Fetch and prune deleted branches
git fetch --prune
```

**Fetch vs Pull:**

- `fetch` = Download only (safe)
- `pull` = Download + merge (automatic)

---

### 5. **`git pull`** - Download + Merge

Download changes dari remote DAN merge ke current branch.

```bash
# Pull from current branch's upstream
git pull

# Pull from specific remote + branch
git pull origin main

# Pull with rebase (cleaner history)
git pull --rebase
```

**`git pull` = `git fetch` + `git merge`**

**Best practice:**

```bash
# Check status first
git status

# Pull latest changes
git pull origin main

# Resolve conflicts if any
# ... fix conflicts ...
git add .
git commit

# Push your changes
git push origin main
```

---

## 📊 Git Status Lifecycle

### Complete Workflow:

```
┌──────────────┐
│  Untracked   │
│   Files      │
└──────┬───────┘
       │ git add
       ▼
┌──────────────┐    ┌──────────────┐
│   Staged     │────│   Modified   │
│   Files      │    │    Files     │
└──────┬───────┘    └──────────────┘
       │ git commit        ▲
       ▼                   │ edit
┌──────────────┐           │
│  Committed   │───────────┘
│    Files     │
└──────┬───────┘
       │ git push
       ▼
┌──────────────┐
│    Remote    │
│  Repository  │
└──────────────┘
```

---

## 🙈 Ignoring Files

### `.gitignore` File

File untuk tell Git files/folders mana yang TIDAK perlu di-track.

**Example `.gitignore`:**

```gitignore
# Node.js
node_modules/
npm-debug.log
package-lock.json

# Environment variables
.env
.env.local
.env.production

# Build output
dist/
build/
*.min.js

# IDE
.vscode/
.idea/
*.swp

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log

# Database
*.sqlite
*.db

# Temporary files
tmp/
temp/
*.tmp
```

**Patterns:**

- `filename.txt` = Specific file
- `*.log` = All .log files
- `logs/` = Directory
- `!important.log` = Exception (DO track this file)
- `**/temp` = temp in any directory

**Add `.gitignore`:**

```bash
# Create .gitignore
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore

# Add to Git
git add .gitignore
git commit -m "Add gitignore"
```

**Ignore already tracked file:**

```bash
# Remove from Git but keep in working directory
git rm --cached filename.txt
echo "filename.txt" >> .gitignore
git commit -m "Stop tracking filename.txt"
```

**Global gitignore:**

```bash
# Create global gitignore
git config --global core.excludesfile ~/.gitignore_global

# Add common patterns
echo ".DS_Store" >> ~/.gitignore_global
echo "*.swp" >> ~/.gitignore_global
```

---

## 📜 Viewing History

### Advanced `git log`:

```bash
# Pretty format
git log --oneline --graph --decorate --all

# Alias for convenience
git config --global alias.lg "log --oneline --graph --decorate --all"
# Now use: git lg

# Show files changed
git log --name-status

# Show statistics
git log --stat

# Search commits
git log --grep="fix bug"

# Show commits that changed specific file
git log -- path/to/file.txt

# Show commits by date
git log --since="2 weeks ago"
git log --until="2026-01-01"

# Show commits by author
git log --author="Anthony"

# Show merge commits only
git log --merges

# Show non-merge commits only
git log --no-merges
```

### `git show` - Show Commit Details:

```bash
# Show last commit
git show

# Show specific commit
git show a1b2c3d

# Show specific file in commit
git show a1b2c3d:path/to/file.txt

# Show commit stats
git show --stat a1b2c3d
```

### `git blame` - Who Changed What:

```bash
# Show who modified each line
git blame filename.txt

# Show specific line range
git blame -L 10,20 filename.txt

# Show with email
git blame -e filename.txt
```

---

## ↩️ Undoing Changes

### 1. **Discard Changes in Working Directory**

```bash
# Discard changes in specific file
git restore filename.txt
# or (old way)
git checkout -- filename.txt

# Discard all changes
git restore .
```

### 2. **Unstage Files**

```bash
# Unstage specific file
git restore --staged filename.txt
# or (old way)
git reset HEAD filename.txt

# Unstage all
git restore --staged .
```

### 3. **Amend Last Commit**

```bash
# Change last commit message
git commit --amend -m "New message"

# Add forgotten files to last commit
git add forgotten-file.txt
git commit --amend --no-edit
```

**⚠️ WARNING:** Jangan amend commit yang sudah di-push!

### 4. **Undo Commit (Keep Changes)**

```bash
# Undo last commit, keep changes in working directory
git reset --soft HEAD~1

# Undo last commit, keep changes unstaged
git reset HEAD~1
# or
git reset --mixed HEAD~1

# Undo last commit, discard all changes (DANGER!)
git reset --hard HEAD~1
```

**`HEAD~1` meanings:**

- `HEAD` = Current commit
- `HEAD~1` = 1 commit sebelumnya
- `HEAD~2` = 2 commits sebelumnya

### 5. **Revert Commit (Safe)**

```bash
# Create new commit that undoes specific commit
git revert a1b2c3d

# Revert last commit
git revert HEAD

# Revert without creating commit yet
git revert --no-commit a1b2c3d
```

**`revert` vs `reset`:**

- `revert` = Safe, creates new commit (use in shared branches)
- `reset` = Dangerous, rewrites history (use in local branches only)

---

## ✅ Best Practices

### 1. **Commit Often, Push Frequently**

```bash
# ✅ GOOD: Small, focused commits
git commit -m "Add email validation"
git commit -m "Add password hashing"
git commit -m "Add login endpoint"

# ❌ BAD: Giant commits
git commit -m "Add entire authentication system"
```

### 2. **Write Meaningful Commit Messages**

```bash
# ✅ GOOD:
git commit -m "Fix null pointer exception in user login when email is empty"

# ❌ BAD:
git commit -m "fix bug"
```

### 3. **Pull Before Push**

```bash
# Always pull latest changes first
git pull origin main
git push origin main
```

### 4. **Review Before Committing**

```bash
git status          # What changed?
git diff            # See actual changes
git add specific    # Add selectively
git commit -m "..." # Commit with clear message
```

### 5. **Use .gitignore**

```bash
# NEVER commit:
# - Sensitive data (.env, credentials)
# - Dependencies (node_modules/)
# - Build artifacts (dist/, build/)
# - IDE files (.vscode/, .idea/)
```

### 6. **Don't Commit Broken Code**

```bash
# Test before commit
npm test
npm run build

# If pass, then commit
git add .
git commit -m "Add feature X"
```

### 7. **Protect Sensitive Data**

```bash
# ❌ NEVER COMMIT:
git add .env            # Database passwords
git add config/keys.js  # API keys
git add id_rsa          # SSH keys

# ✅ ALWAYS ADD TO .gitignore
```

---

## 🚀 Common Workflows

### Workflow 1: Starting New Project

```bash
# 1. Create project
mkdir my-project && cd my-project

# 2. Initialize Git
git init

# 3. Create .gitignore
echo "node_modules/" > .gitignore

# 4. Initial commit
git add .
git commit -m "Initial commit"

# 5. Add remote (create repo on GitHub first)
git remote add origin https://github.com/username/my-project.git

# 6. Push
git push -u origin main
```

### Workflow 2: Daily Development

```bash
# Morning: Pull latest
git pull origin main

# Work on feature
# ... edit files ...

# Check what changed
git status
git diff

# Commit
git add src/
git commit -m "Add user profile feature"

# Push
git push origin main
```

### Workflow 3: Fix Production Bug

```bash
# 1. Pull latest
git pull origin main

# 2. Create hotfix
# ... fix bug ...

# 3. Test
npm test

# 4. Commit & push ASAP
git add .
git commit -m "fix: resolve login timeout issue"
git push origin main

# 5. Verify deploy
```

---

## 📚 Quick Reference

### Essential Commands:

```bash
# Setup
git init                    # Initialize repository
git clone <url>             # Clone repository

# Status
git status                  # Check status
git diff                    # Show changes

# Basic workflow
git add <file>              # Stage file
git commit -m "message"     # Commit
git push origin main        # Upload
git pull origin main        # Download + merge

# History
git log --oneline           # View history
git show <commit>           # Show commit details

# Undo
git restore <file>          # Discard changes
git restore --staged <file> # Unstage
git reset HEAD~1            # Undo last commit

# Remote
git remote -v               # List remotes
git fetch origin            # Download changes
```

---

## 🎯 Practice Exercises

### Exercise 1: First Repository

```bash
# 1. Create folder & initialize
# 2. Create README.md
# 3. Commit
# 4. View history
```

### Exercise 2: Make Changes

```bash
# 1. Edit README.md
# 2. Check diff
# 3. Stage & commit
# 4. View log
```

### Exercise 3: Undo Mistakes

```bash
# 1. Make unwanted change
# 2. Discard using restore
# 3. Make another change
# 4. Commit
# 5. Amend commit message
```

---

## 🔗 Resources

- **Official Docs:** https://git-scm.com/doc
- **Interactive Tutorial:** https://learngitbranching.js.org/
- **Git Cheat Sheet:** https://education.github.com/git-cheat-sheet-education.pdf
- **Pro Git Book:** https://git-scm.com/book/en/v2 (Free!)

---

## 📝 Summary

**Core concepts:**

- Git tracks file changes over time
- Three states: Working → Staging → Repository
- Commit often with meaningful messages
- Remote repository for backup & collaboration

**Must-know commands:**

- `git init`, `git clone`
- `git status`, `git diff`
- `git add`, `git commit`
- `git push`, `git pull`
- `git log`

**Safety rules:**

- Always review before commit
- Test before push
- Use .gitignore
- Never commit sensitive data
- Pull before push

---

**Next:** [03-Git-Branching.md](03-Git-Branching.md) - Master Git branching & merging!

---

**Happy version controlling! 🌳**
