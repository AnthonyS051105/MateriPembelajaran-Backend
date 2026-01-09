# 📟 1.2 Command Line & Git

> **Master the terminal & version control - essential skills untuk backend developer!**

---

## 📚 Overview

Module ini mengajarkan **Command Line** dan **Git** - dua skill fundamental yang WAJIB dikuasai setiap developer. Tanpa skill ini, kamu akan kesulitan:

- Deploy aplikasi ke server
- Collaborate dengan tim
- Manage code versions
- Automate tasks

---

## 🎯 Learning Objectives

Setelah menyelesaikan module ini, kamu akan bisa:

✅ Navigate file system dengan terminal  
✅ Manipulate files & directories  
✅ Search & process text  
✅ Manage file permissions  
✅ Initialize & manage Git repositories  
✅ Stage, commit, & push changes  
✅ Work with branches  
✅ Resolve merge conflicts  
✅ Collaborate using GitHub

---

## 📂 Module Contents

### 1. **Linux Command Line Basics**

| File                                                       | Type     | Description                 | Duration  |
| ---------------------------------------------------------- | -------- | --------------------------- | --------- |
| [01-Linux-Command-Line.md](01-Linux-Command-Line.md)       | Theory   | Complete command line guide | 2-3 hours |
| [01-command-line-examples.sh](01-command-line-examples.sh) | Practice | Interactive examples        | 15 mins   |

**Topics covered:**

- File system navigation (`pwd`, `ls`, `cd`)
- File operations (`touch`, `cat`, `cp`, `mv`, `rm`)
- Text processing (`grep`, `wc`, `sort`)
- Permissions (`chmod`, `chown`)
- Process management (`ps`, `kill`)

---

### 2. **Git Basics**

| File                                     | Type     | Description               | Duration  |
| ---------------------------------------- | -------- | ------------------------- | --------- |
| [02-Git-Basics.md](02-Git-Basics.md)     | Theory   | Complete Git fundamentals | 2-3 hours |
| [02-git-examples.sh](02-git-examples.sh) | Practice | Git workflow simulation   | 20 mins   |

**Topics covered:**

- Git setup & configuration
- Repository initialization
- Staging & committing
- Viewing history
- Working with remotes
- Push & pull
- `.gitignore`

---

### 3. **Git Branching & Merging**

| File                                                         | Type     | Description              | Duration  |
| ------------------------------------------------------------ | -------- | ------------------------ | --------- |
| [03-Git-Branching.md](03-Git-Branching.md)                   | Theory   | Complete branching guide | 2-3 hours |
| [03-git-branching-examples.sh](03-git-branching-examples.sh) | Practice | Branching workflows      | 20 mins   |

**Topics covered:**

- Creating & switching branches
- Merge strategies (fast-forward, three-way)
- Conflict resolution
- Branching strategies (GitHub Flow, Git Flow)
- Rebase vs merge
- Cherry-pick & stash

---

### 4. **Guides**

| File                           | Description                            |
| ------------------------------ | -------------------------------------- |
| [HOW-TO-RUN.md](HOW-TO-RUN.md) | Instructions for running shell scripts |

---

## 🚀 Quick Start

### Day 1: Command Line

```bash
# 1. Read theory
cat 01-Linux-Command-Line.md

# 2. Run examples
chmod +x 01-command-line-examples.sh
./01-command-line-examples.sh

# 3. Practice on your own
mkdir practice && cd practice
touch test.txt
echo "Hello" > test.txt
cat test.txt
```

### Day 2: Git Basics

```bash
# 1. Read theory
cat 02-Git-Basics.md

# 2. Configure Git
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# 3. Run examples
./02-git-examples.sh

# 4. Create your first repo
mkdir my-first-repo && cd my-first-repo
git init
echo "# My Project" > README.md
git add README.md
git commit -m "Initial commit"
```

### Day 3: Git Branching

```bash
# 1. Read theory
cat 03-Git-Branching.md

# 2. Run examples
./03-git-branching-examples.sh

# 3. Practice branching
git checkout -b feature-x
echo "console.log('Feature X');" > feature.js
git add feature.js
git commit -m "Add feature X"
git checkout main
git merge feature-x
```

---

## 📋 Prerequisites

### Software Requirements:

- ✅ **Terminal/Command Line**
  - Linux/macOS: Built-in
  - Windows: Git Bash, WSL, or Windows Terminal
- ✅ **Git** ([Download](https://git-scm.com/downloads))

  ```bash
  # Check installation
  git --version
  ```

- ✅ **Text Editor** (VS Code recommended)

### Knowledge Requirements:

- Basic computer skills
- Ability to read & follow instructions
- **NO prior terminal/Git experience needed!**

---

## 🎓 Learning Path

### Week 1: Command Line Fundamentals

**Goal:** Be comfortable with terminal

**Day 1-2:** Theory + Basic Commands

- Read [01-Linux-Command-Line.md](01-Linux-Command-Line.md)
- Practice: `pwd`, `ls`, `cd`, `mkdir`, `touch`
- Challenge: Create folder structure for a project

**Day 3-4:** File Operations

- Practice: `cp`, `mv`, `rm`, `cat`, `grep`
- Challenge: Organize files, search patterns

**Day 5-7:** Advanced

- Practice: `find`, `chmod`, pipes, redirection
- Challenge: Write your first shell script

---

### Week 2: Git Fundamentals

**Goal:** Manage code with Git

**Day 1-2:** Git Basics

- Read [02-Git-Basics.md](02-Git-Basics.md)
- Setup Git config
- Practice: `init`, `add`, `commit`, `log`

**Day 3-4:** Working with Remotes

- Create GitHub account
- Practice: `clone`, `push`, `pull`
- Challenge: Push your project to GitHub

**Day 5-7:** Daily Workflow

- Practice complete workflow
- Create `.gitignore`
- Challenge: Contribute to open source (fork & PR)

---

### Week 3: Git Branching

**Goal:** Collaborate effectively

**Day 1-2:** Basic Branching

- Read [03-Git-Branching.md](03-Git-Branching.md)
- Practice: `branch`, `checkout`, `merge`

**Day 3-4:** Conflict Resolution

- Create conflicts intentionally
- Practice resolving them
- Challenge: Multi-branch workflow

**Day 5-7:** Advanced Workflows

- Practice: `rebase`, `stash`, `cherry-pick`
- Learn branching strategies
- Challenge: Implement GitHub Flow

---

## 🏆 Practice Projects

### Project 1: File Organizer Script

**Skills:** Command line, text processing

```bash
# Create script to organize files by extension
# Input: messy folder
# Output: organized by file type
```

### Project 2: Git-Managed Portfolio

**Skills:** Git basics, GitHub

```bash
# Create portfolio website
# Use Git for version control
# Host on GitHub Pages
```

### Project 3: Team Collaboration Simulation

**Skills:** Branching, merging, conflicts

```bash
# Simulate team workflow
# Multiple branches
# Resolve conflicts
# Create pull requests
```

---

## 📝 Cheat Sheets

### Command Line Essentials:

```bash
# Navigation
pwd                    # Print current directory
ls -la                 # List all files (detailed)
cd folder/             # Change directory
cd ..                  # Go up one level

# File Operations
touch file.txt         # Create file
cat file.txt           # View file
cp source dest         # Copy file
mv old new             # Move/rename file
rm file.txt            # Delete file

# Search
grep "pattern" file    # Search in file
find . -name "*.js"    # Find files

# Permissions
chmod +x script.sh     # Make executable
```

### Git Essentials:

```bash
# Setup
git config --global user.name "Name"
git config --global user.email "email"

# Basic Workflow
git init               # Initialize repo
git status             # Check status
git add .              # Stage all
git commit -m "msg"    # Commit
git log --oneline      # View history

# Remote
git clone <url>        # Clone repo
git push               # Upload changes
git pull               # Download changes

# Branching
git branch             # List branches
git checkout -b name   # Create branch
git merge name         # Merge branch
```

---

## 🐛 Troubleshooting

### Common Issues:

#### "Permission denied"

```bash
# Solution: Make file executable
chmod +x script.sh
```

#### "git: command not found"

```bash
# Solution: Install Git
sudo apt install git  # Ubuntu/Debian
brew install git      # macOS
```

#### "fatal: not a git repository"

```bash
# Solution: Initialize Git
git init
```

#### Merge conflicts

```bash
# Solution: Resolve manually
# 1. Open conflicted file
# 2. Edit to resolve
# 3. git add file
# 4. git commit
```

---

## 🎯 Assessment Checklist

After completing this module, you should be able to:

### Command Line:

- [ ] Navigate file system fluently
- [ ] Create, copy, move, delete files
- [ ] Search files with `grep` and `find`
- [ ] Understand file permissions
- [ ] Use pipes and redirection
- [ ] Write basic shell scripts

### Git:

- [ ] Initialize repositories
- [ ] Stage and commit changes
- [ ] View commit history
- [ ] Push to remote repository
- [ ] Clone repositories
- [ ] Create and switch branches
- [ ] Merge branches
- [ ] Resolve merge conflicts
- [ ] Use `.gitignore` effectively
- [ ] Collaborate on GitHub

---

## 🔗 Additional Resources

### Command Line:

- **Explainshell:** https://explainshell.com/
- **Linux Journey:** https://linuxjourney.com/
- **Bash Guide:** https://mywiki.wooledge.org/BashGuide

### Git:

- **Pro Git Book:** https://git-scm.com/book (FREE!)
- **Learn Git Branching:** https://learngitbranching.js.org/ (Interactive!)
- **Git Cheat Sheet:** https://education.github.com/git-cheat-sheet-education.pdf
- **GitHub Guides:** https://guides.github.com/

### Practice:

- **Codecademy:** Learn Command Line & Git
- **freeCodeCamp:** Git & GitHub course
- **GitHub Learning Lab:** Interactive tutorials

---

## 💡 Tips for Success

### Command Line:

1. **Use Tab completion** - Press Tab to autocomplete
2. **Use `history`** - See previous commands
3. **Practice daily** - Make terminal your default tool
4. **Create aliases** - Shortcuts for common commands
5. **Read `man` pages** - `man ls` for documentation

### Git:

1. **Commit often** - Small, focused commits
2. **Write good messages** - Describe what & why
3. **Pull before push** - Avoid conflicts
4. **Branch for features** - Keep main stable
5. **Review before commit** - `git status` & `git diff`

---

## 📊 Progress Tracker

Track your progress:

```
Command Line Basics:
[▓▓▓░░░░░░░] 30% - Navigation commands
[▓▓▓▓▓░░░░░] 50% - File operations
[▓▓▓▓▓▓▓░░░] 70% - Text processing
[▓▓▓▓▓▓▓▓▓▓] 100% - Complete!

Git Basics:
[▓▓▓░░░░░░░] 30% - Setup & config
[▓▓▓▓▓░░░░░] 50% - Commits & history
[▓▓▓▓▓▓▓░░░] 70% - Remote repos
[▓▓▓▓▓▓▓▓▓▓] 100% - Complete!

Git Branching:
[▓▓▓░░░░░░░] 30% - Create branches
[▓▓▓▓▓░░░░░] 50% - Merge basics
[▓▓▓▓▓▓▓░░░] 70% - Conflict resolution
[▓▓▓▓▓▓▓▓▓▓] 100% - Complete!
```

---

## 🎉 Next Steps

After mastering Command Line & Git:

1. **Apply to projects** - Use Git for all your code
2. **Contribute to open source** - Practice collaboration
3. **Learn advanced Git** - Submodules, hooks, advanced rebase
4. **Proceed to Fase 1.3** - Web Fundamentals (HTTP, REST API)

---

## 🆘 Need Help?

- 🐛 **Found a bug?** Create an issue
- 💬 **Have questions?** Check FAQ sections in each file
- 📚 **Want more?** See additional resources above

---

**Ready to become a terminal & Git ninja?** 🥷

**Start with Day 1 → [01-Linux-Command-Line.md](01-Linux-Command-Line.md)** 🚀
