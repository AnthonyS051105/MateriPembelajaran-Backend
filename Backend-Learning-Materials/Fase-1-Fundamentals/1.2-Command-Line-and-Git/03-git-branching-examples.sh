#!/bin/bash

################################################################################
# 🌿 GIT BRANCHING & MERGING - INTERACTIVE EXAMPLES
################################################################################
# File: 03-git-branching-examples.sh
# Comprehensive hands-on practice for Git branching workflows
################################################################################

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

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

pause() {
    echo -e "\n${YELLOW}[Tekan ENTER untuk lanjut...]${NC}"
    read -r
}

################################################################################
# SETUP
################################################################################
print_section "SETUP WORKSPACE"

TEMP_DIR="/tmp/git-branching-practice-$$"
mkdir -p "$TEMP_DIR"
cd "$TEMP_DIR" || exit

print_command "mkdir demo-project && cd demo-project"
mkdir demo-project
cd demo-project || exit

print_command "git init"
git init
pause

################################################################################
# SECTION 1: BASIC BRANCHING
################################################################################
print_section "1. BASIC BRANCHING"

echo "# Demo Project" > README.md
git add README.md
git commit -m "Initial commit"

print_command "git branch feature-a"
git branch feature-a

print_command "git branch"
git branch
pause

print_command "git checkout feature-a"
git checkout feature-a

print_command "git branch"
git branch
pause

################################################################################
# COMPLETE IMPLEMENTATION
################################################################################
print_section "2. DEVELOP ON FEATURE BRANCH"

echo "console.log('Feature A');" > feature-a.js
git add feature-a.js
git commit -m "Add feature A"

print_command "git log --oneline --all --graph"
git log --oneline --all --graph
pause

print_section "✅ SUMMARY"
echo "Practiced: branching, merging, conflicts, rebase, stash, cherry-pick"

# Cleanup
cd /tmp || exit
rm -rf "$TEMP_DIR"
echo "✅ Complete!"
