# 🚀 How to Run - Command Line & Git Examples

## 📋 Prerequisites

### 1. **Command Line Examples** (`.sh` files)

- ✅ Linux or macOS (native support)
- ✅ Windows: Install Git Bash or WSL

### 2. **Git Examples**

- ✅ Git installed ([Download](https://git-scm.com/downloads))
- ✅ Git configured (name & email)

---

## 🔧 Setup Git Configuration

**First time using Git? Run these:**

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Verify:

```bash
git config --list
```

---

## 💻 Running Shell Scripts

### Method 1: Make Executable (Recommended)

```bash
# Navigate to folder
cd Backend-Learning-Materials/Fase-1-Fundamentals/1.2-Command-Line-and-Git/

# Make script executable
chmod +x 01-command-line-examples.sh

# Run script
./01-command-line-examples.sh
```

### Method 2: Using Bash Directly

```bash
bash 01-command-line-examples.sh
```

### Method 3: Using sh

```bash
sh 01-command-line-examples.sh
```

---

## 📂 Available Scripts

### 1. **01-command-line-examples.sh**

**Duration:** ~10-15 minutes  
**What it does:**

- Demonstrates file & directory operations
- Text processing commands
- Search operations
- Real-world scenarios

**Run:**

```bash
./01-command-line-examples.sh
```

---

### 2. **02-git-examples.sh**

**Duration:** ~15-20 minutes  
**What it does:**

- Git initialization
- Staging & committing
- Working with remotes
- Push & pull simulation
- Cloning demonstration

**Run:**

```bash
./02-git-examples.sh
```

**Note:** Creates temporary Git repositories in `/tmp` - safe to run!

---

### 3. **03-git-branching-examples.sh**

**Duration:** ~15-20 minutes  
**What it does:**

- Creating branches
- Fast-forward & three-way merges
- Conflict resolution
- Rebasing
- Stashing
- Cherry-picking

**Run:**

```bash
./03-git-branching-examples.sh
```

---

## ⏸️ Script Controls

All scripts are interactive with pause points:

- **Continue:** Press `ENTER`
- **Stop:** Press `CTRL + C`

Scripts will prompt before making any permanent changes.

---

## 🔒 Safety Features

### All Scripts:

✅ Work in temporary directories (`/tmp`)  
✅ No impact on existing files  
✅ Ask before cleanup  
✅ Can be interrupted anytime

**Safe to run multiple times!**

---

## 🐛 Troubleshooting

### Issue: "Permission denied"

```bash
# Solution: Make executable
chmod +x script-name.sh
```

### Issue: "git: command not found"

```bash
# Solution: Install Git
# Ubuntu/Debian:
sudo apt install git

# macOS:
brew install git

# Windows: Download from git-scm.com
```

### Issue: "No such file or directory"

```bash
# Solution: Check you're in correct folder
pwd
# Should show: .../1.2-Command-Line-and-Git/

# Navigate if needed:
cd Backend-Learning-Materials/Fase-1-Fundamentals/1.2-Command-Line-and-Git/
```

### Issue: Script runs but Git not configured

```bash
# Solution: Set Git config
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

---

## 📚 Learning Path

**Recommended order:**

1. **Read theory first:**

   - [01-Linux-Command-Line.md](01-Linux-Command-Line.md)
   - Run `01-command-line-examples.sh`

2. **Git basics:**

   - [02-Git-Basics.md](02-Git-Basics.md)
   - Run `02-git-examples.sh`

3. **Git branching:**
   - [03-Git-Branching.md](03-Git-Branching.md)
   - Run `03-git-branching-examples.sh`

---

## 💡 Tips

1. **Run scripts multiple times** - repetition builds muscle memory
2. **Read script source code** - learn by examining examples
3. **Experiment** - modify scripts to try different scenarios
4. **Take notes** - document commands you find useful

---

## 🎯 After Running Scripts

### Practice on Real Projects:

```bash
# Create your own project
mkdir my-practice-project
cd my-practice-project

# Initialize Git
git init

# Create files
echo "# My Project" > README.md

# Stage & commit
git add README.md
git commit -m "Initial commit"

# Create branches
git checkout -b feature-x

# Experiment!
```

---

## 🆘 Need Help?

- **Command not working?** Check syntax in theory files
- **Git errors?** Read error messages carefully - Git gives helpful hints
- **Still stuck?** Re-read theory sections and try again

---

## ✅ Success Checklist

After running all scripts, you should be able to:

- [ ] Navigate file system with confidence
- [ ] Manipulate files and directories
- [ ] Search files with grep
- [ ] Initialize Git repositories
- [ ] Stage, commit, and view history
- [ ] Work with remote repositories
- [ ] Create and switch branches
- [ ] Merge branches
- [ ] Resolve conflicts
- [ ] Use stash and cherry-pick

---

**Happy Learning! 🚀**
