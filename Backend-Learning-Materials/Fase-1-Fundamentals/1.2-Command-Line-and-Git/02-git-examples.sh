#!/bin/bash

################################################################################
# 🌳 GIT BASICS - COMPREHENSIVE EXAMPLES
################################################################################
# File: 02-git-examples.sh
# Tujuan: Hands-on practice untuk Git fundamentals
#
# CARA MENJALANKAN:
# 1. Beri execute permission: chmod +x 02-git-examples.sh
# 2. Jalankan: ./02-git-examples.sh
#
# CATATAN PENTING:
# - Script ini membuat temporary Git repositories untuk practice
# - Semua operasi safe & di-isolasi dalam /tmp
# - Tidak akan affect Git repos yang sudah ada
################################################################################

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
MAGENTA='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Helper functions
print_section() {
    echo -e "\n${BLUE}========================================${NC}"
    echo -e "${GREEN}$1${NC}"
    echo -e "${BLUE}========================================${NC}\n"
}

print_command() {
    echo -e "${YELLOW}$ $1${NC}"
}

print_info() {
    echo -e "${CYAN}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

pause() {
    echo -e "\n${YELLOW}[Tekan ENTER untuk lanjut...]${NC}"
    read -r
}

################################################################################
# CHECK GIT INSTALLATION
################################################################################
print_section "0. CHECKING GIT INSTALLATION"

if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git tidak terinstall!${NC}"
    echo "Install Git terlebih dahulu:"
    echo "  Ubuntu/Debian: sudo apt install git"
    echo "  macOS: brew install git"
    echo "  Windows: https://git-scm.com/download/win"
    exit 1
fi

print_command "git --version"
git --version
print_success "Git terinstall!"
pause

################################################################################
# SETUP TEMPORARY WORKSPACE
################################################################################
print_section "1. SETUP TEMPORARY WORKSPACE"

# Create unique temp directory
TEMP_DIR="/tmp/git-practice-$$"
print_command "mkdir -p $TEMP_DIR"
mkdir -p "$TEMP_DIR"
cd "$TEMP_DIR" || exit

print_success "Workspace created: $TEMP_DIR"
print_info "Semua practice akan dilakukan di sini"
pause

################################################################################
# GIT CONFIG
################################################################################
print_section "2. GIT CONFIGURATION"

print_info "Checking current Git configuration..."

print_command "git config --global user.name"
current_name=$(git config --global user.name)
if [ -n "$current_name" ]; then
    echo "Current name: $current_name"
else
    print_warning "No name configured yet"
fi

print_command "git config --global user.email"
current_email=$(git config --global user.email)
if [ -n "$current_email" ]; then
    echo "Current email: $current_email"
else
    print_warning "No email configured yet"
fi

echo ""
print_info "Untuk set configuration (jika belum):"
echo "  git config --global user.name \"Your Name\""
echo "  git config --global user.email \"your.email@example.com\""
pause

################################################################################
# INIT REPOSITORY
################################################################################
print_section "3. INITIALIZE REPOSITORY"

# Create project directory
PROJECT_DIR="$TEMP_DIR/my-first-repo"
print_command "mkdir my-first-repo && cd my-first-repo"
mkdir "$PROJECT_DIR"
cd "$PROJECT_DIR" || exit
print_success "Directory created"

# Initialize Git
print_command "git init"
git init
print_success "Git repository initialized!"

# Check .git directory
print_command "ls -la"
ls -la
print_info "Notice the .git/ directory - ini tempat Git menyimpan metadata"
pause

################################################################################
# FIRST COMMIT
################################################################################
print_section "4. FIRST COMMIT"

# Create README
print_command "echo '# My First Git Repository' > README.md"
echo '# My First Git Repository' > README.md
print_success "README.md created"

# Check status
print_command "git status"
git status
print_info "File baru = Untracked (warna merah)"
pause

# Add file
print_command "git add README.md"
git add README.md
print_success "File staged"

print_command "git status"
git status
print_info "File staged = ready untuk commit (warna hijau)"
pause

# Commit
print_command "git commit -m 'Initial commit: Add README'"
git commit -m "Initial commit: Add README"
print_success "First commit created!"

print_command "git status"
git status
print_info "Working tree clean - tidak ada changes"
pause

################################################################################
# VIEW HISTORY
################################################################################
print_section "5. VIEW COMMIT HISTORY"

print_command "git log"
git log
print_info "Full commit details"
pause

print_command "git log --oneline"
git log --oneline
print_info "Compact view (recommended untuk sehari-hari)"
pause

################################################################################
# MAKING CHANGES
################################################################################
print_section "6. MAKING CHANGES"

# Modify existing file
print_command "echo 'This is my learning project for Git basics.' >> README.md"
echo 'This is my learning project for Git basics.' >> README.md
print_success "README.md modified"

# Create new file
print_command "echo 'console.log(\"Hello, Git!\");' > app.js"
echo 'console.log("Hello, Git!");' > app.js
print_success "app.js created"

# Check status
print_command "git status"
git status
print_info "Modified: README.md (tracked, modified)"
print_info "Untracked: app.js (new file)"
pause

################################################################################
# STAGING CHANGES
################################################################################
print_section "7. STAGING CHANGES"

# View diff before staging
print_command "git diff README.md"
git diff README.md
print_info "Diff shows exactly what changed (+= added, -= removed)"
pause

# Stage specific file
print_command "git add README.md"
git add README.md
print_success "README.md staged"

print_command "git status"
git status
print_info "README.md: staged (green)"
print_info "app.js: untracked (red)"
pause

# View staged diff
print_command "git diff --staged"
git diff --staged
print_info "Shows changes yang akan di-commit"
pause

# Stage remaining files
print_command "git add app.js"
git add app.js

print_command "git status"
git status
print_info "All files staged"
pause

# Commit
print_command "git commit -m 'Add project description and app.js'"
git commit -m "Add project description and app.js"
print_success "Second commit created!"
pause

################################################################################
# VIEWING HISTORY (ADVANCED)
################################################################################
print_section "8. VIEWING HISTORY (ADVANCED)"

print_command "git log --oneline"
git log --oneline
print_info "2 commits so far"
pause

print_command "git log --stat"
git log --stat
print_info "Shows which files changed in each commit"
pause

print_command "git show HEAD"
git show HEAD
print_info "Shows last commit details + diff"
pause

################################################################################
# CREATE .GITIGNORE
################################################################################
print_section "9. GITIGNORE"

# Create files that should be ignored
print_command "echo 'SECRET_KEY=abc123' > .env"
echo 'SECRET_KEY=abc123' > .env
print_command "mkdir node_modules && touch node_modules/package.js"
mkdir node_modules && touch node_modules/package.js
print_success "Created .env and node_modules/"

print_command "git status"
git status
print_warning "Untracked files include sensitive/unnecessary files!"
pause

# Create .gitignore
print_command "cat > .gitignore << 'EOF'
# Environment variables
.env
.env.local

# Dependencies
node_modules/

# Build output
dist/
build/

# Logs
*.log
EOF"
cat > .gitignore << 'EOF'
# Environment variables
.env
.env.local

# Dependencies
node_modules/

# Build output
dist/
build/

# Logs
*.log
EOF

print_success ".gitignore created"

print_command "git status"
git status
print_info ".env and node_modules/ tidak muncul lagi! (ignored)"
pause

# Add .gitignore
print_command "git add .gitignore"
git add .gitignore

print_command "git commit -m 'Add gitignore'"
git commit -m "Add gitignore"
print_success "Gitignore committed"
pause

################################################################################
# MODIFYING FILES
################################################################################
print_section "10. MODIFYING MULTIPLE FILES"

# Modify multiple files
print_command "echo '' >> README.md"
print_command "echo '## Features' >> README.md"
print_command "echo '- Version control with Git' >> README.md"
echo '' >> README.md
echo '## Features' >> README.md
echo '- Version control with Git' >> README.md

print_command "echo 'console.log(\"Feature 1\");' >> app.js"
echo 'console.log("Feature 1");' >> app.js

# Create new file
print_command "echo '# Config' > config.js"
echo '# Config' > config.js

print_command "git status"
git status
print_info "Multiple files modified/created"
pause

# Add all at once
print_command "git add ."
git add .
print_success "All changes staged"

print_command "git status"
git status
pause

print_command "git commit -m 'Add features section and config'"
git commit -m "Add features section and config"
print_success "Committed!"

print_command "git log --oneline"
git log --oneline
print_info "4 commits total"
pause

################################################################################
# UNDOING CHANGES - WORKING DIRECTORY
################################################################################
print_section "11. UNDOING CHANGES (Working Directory)"

# Make unwanted change
print_command "echo 'UNWANTED CHANGE' >> README.md"
echo 'UNWANTED CHANGE' >> README.md
print_warning "Made an unwanted change!"

print_command "git status"
git status
pause

print_command "git diff README.md"
git diff README.md
print_info "Shows the unwanted change"
pause

# Discard change
print_command "git restore README.md"
git restore README.md
print_success "Change discarded!"

print_command "git status"
git status
print_info "Working tree clean"
pause

################################################################################
# UNDOING CHANGES - STAGED
################################################################################
print_section "12. UNDOING CHANGES (Staged)"

# Make change and stage it
print_command "echo 'Another change' >> README.md"
echo 'Another change' >> README.md

print_command "git add README.md"
git add README.md
print_warning "Staged a change that we don't want to commit yet"

print_command "git status"
git status
pause

# Unstage
print_command "git restore --staged README.md"
git restore --staged README.md
print_success "File unstaged"

print_command "git status"
git status
print_info "File still modified, but unstaged"
pause

# Discard
print_command "git restore README.md"
git restore README.md
print_success "Change discarded"
pause

################################################################################
# AMENDING COMMITS
################################################################################
print_section "13. AMENDING LAST COMMIT"

# Make commit with typo
print_command "echo '// Helper function' > utils.js"
echo '// Helper function' > utils.js

print_command "git add utils.js"
git add utils.js

print_command "git commit -m 'Add utlis file'"  # Typo!
git commit -m "Add utlis file"
print_warning "Committed with typo in message!"

print_command "git log --oneline -3"
git log --oneline -3
pause

# Amend commit message
print_command "git commit --amend -m 'Add utils file'"
git commit --amend -m "Add utils file"
print_success "Commit message fixed!"

print_command "git log --oneline -3"
git log --oneline -3
print_info "Typo corrected!"
pause

# Amend to add forgotten file
print_command "echo '// More helpers' > helpers.js"
echo '// More helpers' > helpers.js
print_info "Forgot to include helpers.js in last commit!"

print_command "git add helpers.js"
git add helpers.js

print_command "git commit --amend --no-edit"
git commit --amend --no-edit
print_success "Added forgotten file to last commit"

print_command "git show HEAD --stat"
git show HEAD --stat
print_info "Both utils.js and helpers.js in same commit"
pause

################################################################################
# VIEWING SPECIFIC COMMITS
################################################################################
print_section "14. VIEWING SPECIFIC COMMITS"

print_command "git log --oneline"
commits=$(git log --oneline)
echo "$commits"
pause

# Get first commit hash
first_commit=$(git log --oneline | tail -1 | cut -d' ' -f1)

print_command "git show $first_commit"
git show "$first_commit"
print_info "Shows first commit details"
pause

################################################################################
# SIMULATING REMOTE REPOSITORY
################################################################################
print_section "15. SIMULATING REMOTE (GitHub simulation)"

# Create bare repository (simulates remote)
REMOTE_DIR="$TEMP_DIR/remote-repo.git"
print_command "cd $TEMP_DIR"
cd "$TEMP_DIR" || exit

print_command "git init --bare remote-repo.git"
git init --bare remote-repo.git
print_success "Bare repository created (simulates GitHub)"
pause

# Go back to project
print_command "cd $PROJECT_DIR"
cd "$PROJECT_DIR" || exit

# Add remote
print_command "git remote add origin $REMOTE_DIR"
git remote add origin "$REMOTE_DIR"
print_success "Remote 'origin' added"

print_command "git remote -v"
git remote -v
print_info "Shows fetch & push URLs"
pause

################################################################################
# FIRST PUSH
################################################################################
print_section "16. PUSHING TO REMOTE"

print_command "git branch -M main"
git branch -M main
print_info "Renamed branch to 'main' (convention)"

print_command "git push -u origin main"
git push -u origin main
print_success "Pushed to remote!"
print_info "-u sets upstream (tracking), next time just: git push"
pause

################################################################################
# MAKING CHANGES & PUSHING
################################################################################
print_section "17. PUSH WORKFLOW"

# Make change
print_command "echo '## Installation' >> README.md"
print_command "echo 'npm install' >> README.md"
echo '## Installation' >> README.md
echo 'npm install' >> README.md

print_command "git add README.md"
git add README.md

print_command "git commit -m 'Add installation instructions'"
git commit -m "Add installation instructions"
print_success "Committed"

print_command "git push"
git push
print_success "Pushed! (no need to specify origin main)"
pause

################################################################################
# CLONE SIMULATION
################################################################################
print_section "18. CLONING (Simulating teammate)"

# Clone to different location
CLONE_DIR="$TEMP_DIR/teammate-clone"
print_command "cd $TEMP_DIR"
cd "$TEMP_DIR" || exit

print_command "git clone $REMOTE_DIR teammate-clone"
git clone "$REMOTE_DIR" "$CLONE_DIR"
print_success "Repository cloned!"

print_command "cd teammate-clone"
cd "$CLONE_DIR" || exit

print_command "ls -la"
ls -la
print_info "All files cloned successfully"
pause

print_command "git log --oneline"
git log --oneline
print_info "Full commit history available"
pause

################################################################################
# PULL SIMULATION
################################################################################
print_section "19. PULL WORKFLOW"

# Make change in original repo
print_command "cd $PROJECT_DIR"
cd "$PROJECT_DIR" || exit

print_command "echo '## Usage' >> README.md"
print_command "echo 'npm start' >> README.md"
echo '## Usage' >> README.md
echo 'npm start' >> README.md

print_command "git add README.md && git commit -m 'Add usage instructions'"
git add README.md && git commit -m "Add usage instructions"

print_command "git push"
git push
print_success "Original repo updated & pushed"
pause

# Pull in cloned repo
print_command "cd $CLONE_DIR"
cd "$CLONE_DIR" || exit

print_info "Teammate wants to get latest changes..."

print_command "git pull"
git pull
print_success "Latest changes pulled!"

print_command "cat README.md"
cat README.md
print_info "README.md now includes Usage section"
pause

################################################################################
# GIT LOG VISUALIZATION
################################################################################
print_section "20. VISUALIZING HISTORY"

print_command "git log --oneline --graph --all"
git log --oneline --graph --all
print_info "Graphical representation of commits"
pause

print_command "git log --oneline --graph --all --decorate"
git log --oneline --graph --all --decorate
print_info "With branch/tag decorations"
pause

################################################################################
# USEFUL ALIASES
################################################################################
print_section "21. USEFUL GIT ALIASES"

echo "You can create shortcuts for common commands:"
echo ""
echo "git config --global alias.st status"
echo "git config --global alias.co checkout"
echo "git config --global alias.br branch"
echo "git config --global alias.ci commit"
echo "git config --global alias.lg 'log --oneline --graph --all'"
echo ""
print_info "After setting aliases, you can use: git st, git lg, etc."
pause

################################################################################
# BEST PRACTICES SUMMARY
################################################################################
print_section "22. BEST PRACTICES RECAP"

echo "✅ Git Best Practices:"
echo ""
echo "1. Commit Often"
echo "   - Small, focused commits"
echo "   - Easier to track and revert"
echo ""
echo "2. Write Clear Commit Messages"
echo "   - Describe WHAT and WHY"
echo "   - Use conventional commits: feat:, fix:, docs:"
echo ""
echo "3. Pull Before Push"
echo "   - Avoid conflicts"
echo "   - Stay in sync with team"
echo ""
echo "4. Use .gitignore"
echo "   - Never commit sensitive data"
echo "   - Ignore dependencies and build files"
echo ""
echo "5. Review Before Committing"
echo "   - git status"
echo "   - git diff"
echo ""
echo "6. Branch for Features"
echo "   - Keep main stable"
echo "   - Isolate experiments"
echo ""
pause

################################################################################
# CLEANUP
################################################################################
print_section "23. CLEANUP"

echo "Cleanup temporary workspace?"
echo "Directory: $TEMP_DIR"
echo ""
echo "Type 'yes' to delete, anything else to keep:"
read -r cleanup_answer

if [[ "$cleanup_answer" == "yes" ]]; then
    cd /tmp || exit
    rm -rf "$TEMP_DIR"
    print_success "Cleanup complete!"
else
    print_info "Workspace preserved at: $TEMP_DIR"
    echo "You can explore it manually or delete later:"
    echo "  rm -rf $TEMP_DIR"
fi

################################################################################
# SUMMARY
################################################################################
print_section "✅ CONGRATULATIONS!"

echo "You've practiced:"
echo ""
echo "✅ Git configuration"
echo "✅ Repository initialization"
echo "✅ Staging & committing"
echo "✅ Viewing history"
echo "✅ Using .gitignore"
echo "✅ Undoing changes"
echo "✅ Amending commits"
echo "✅ Working with remotes"
echo "✅ Pushing & pulling"
echo "✅ Cloning repositories"
echo ""
echo "🎯 Next Steps:"
echo "1. Practice on your own projects"
echo "2. Create a GitHub account"
echo "3. Push your projects to GitHub"
echo "4. Learn branching (next topic!)"
echo ""
echo -e "${GREEN}Keep practicing Git! 🌳${NC}"
echo ""

################################################################################
# QUICK REFERENCE CARD
################################################################################
print_section "📋 QUICK REFERENCE"

cat << 'EOF'
# Setup & Config
git config --global user.name "Name"
git config --global user.email "email"

# Starting
git init                    # New repository
git clone <url>             # Clone existing

# Daily Workflow
git status                  # Check status
git add <file>              # Stage file
git add .                   # Stage all
git commit -m "message"     # Commit
git push                    # Upload
git pull                    # Download + merge

# Viewing
git log                     # Full history
git log --oneline           # Compact history
git show <commit>           # Show commit
git diff                    # Unstaged changes
git diff --staged           # Staged changes

# Undoing
git restore <file>          # Discard changes
git restore --staged <file> # Unstage
git commit --amend          # Fix last commit
git reset HEAD~1            # Undo last commit

# Remote
git remote -v               # List remotes
git remote add origin <url> # Add remote
git push -u origin main     # First push
git fetch                   # Download only
git pull                    # Download + merge

EOF

echo ""
echo "Save this reference for quick lookup! 📌"
echo ""

print_success "Git basics complete! Ready for branching? 🚀"
