#!/bin/bash

################################################################################
# 📟 LINUX COMMAND LINE - EXAMPLES & PRACTICE
################################################################################
# File: 01-command-line-examples.sh
# Tujuan: Contoh praktis command line untuk backend development
#
# CARA MENJALANKAN:
# 1. Beri execute permission: chmod +x 01-command-line-examples.sh
# 2. Jalankan: ./01-command-line-examples.sh
#
# CATATAN PENTING:
# - Script ini adalah DEMO, tidak akan menghapus file penting
# - Semua operasi dilakukan di temporary folder
# - Baca comment sebelum jalankan setiap section
################################################################################

# Warna untuk output (opsional, bikin output lebih cantik)
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function untuk print section header
print_section() {
    echo -e "\n${BLUE}========================================${NC}"
    echo -e "${GREEN}$1${NC}"
    echo -e "${BLUE}========================================${NC}\n"
}

# Function untuk print command yang dijalankan
print_command() {
    echo -e "${YELLOW}$ $1${NC}"
}

# Function untuk pause (tekan Enter untuk lanjut)
pause() {
    echo -e "\n${YELLOW}[Tekan ENTER untuk lanjut...]${NC}"
    read -r
}

################################################################################
# SECTION 1: NAVIGASI FILE SYSTEM
################################################################################
print_section "1. NAVIGASI FILE SYSTEM"

# pwd - Print Working Directory
print_command "pwd"
pwd
echo "☝️  Ini lokasi kamu saat ini"
pause

# ls - List directory contents
print_command "ls"
ls
echo "☝️  Ini daftar file & folder di current directory"
pause

print_command "ls -la"
ls -la
echo "☝️  Detail lengkap termasuk hidden files (mulai dengan .)"
pause

print_command "ls -lh"
ls -lh
echo "☝️  Human readable sizes (KB, MB, GB)"
pause

################################################################################
# SECTION 2: MEMBUAT TEMPORARY WORKSPACE
################################################################################
print_section "2. MEMBUAT TEMPORARY WORKSPACE"

# Buat temporary directory untuk practice
TEMP_DIR="/tmp/cli-practice-$$"  # $$ = process ID (unik)
print_command "mkdir -p $TEMP_DIR"
mkdir -p "$TEMP_DIR"
echo "✅ Temporary directory dibuat: $TEMP_DIR"

# Pindah ke temp directory
print_command "cd $TEMP_DIR"
cd "$TEMP_DIR" || exit
echo "✅ Sekarang kita di: $(pwd)"
pause

################################################################################
# SECTION 3: FILE OPERATIONS - CREATE
################################################################################
print_section "3. FILE OPERATIONS - CREATE"

# touch - Membuat empty files
print_command "touch server.js database.js config.js"
touch server.js database.js config.js
echo "✅ 3 file dibuat"

print_command "ls -l"
ls -l
pause

# Membuat file dengan content menggunakan echo
print_command "echo 'console.log(\"Hello World\");' > app.js"
echo 'console.log("Hello World");' > app.js
echo "✅ File app.js dibuat dengan content"

print_command "cat app.js"
cat app.js
echo "☝️  Isi file app.js"
pause

# Append (tambah) content ke file
print_command "echo '// End of file' >> app.js"
echo '// End of file' >> app.js

print_command "cat app.js"
cat app.js
echo "☝️  Content ditambahkan (append) dengan >>"
pause

################################################################################
# SECTION 4: DIRECTORY OPERATIONS
################################################################################
print_section "4. DIRECTORY OPERATIONS"

# Membuat single directory
print_command "mkdir src"
mkdir src
echo "✅ Folder 'src' dibuat"

# Membuat nested directories
print_command "mkdir -p api/routes/users api/controllers api/models"
mkdir -p api/routes/users api/controllers api/models
echo "✅ Nested directories dibuat"

print_command "ls -R"
ls -R
echo "☝️  Recursive listing (semua subfolder)"
pause

# tree command (jika available)
if command -v tree &> /dev/null; then
    print_command "tree"
    tree
    echo "☝️  Visual tree structure"
else
    echo "ℹ️  Command 'tree' tidak tersedia (install: sudo apt install tree)"
fi
pause

################################################################################
# SECTION 5: FILE OPERATIONS - COPY & MOVE
################################################################################
print_section "5. FILE OPERATIONS - COPY & MOVE"

# Copy file
print_command "cp app.js app-backup.js"
cp app.js app-backup.js
echo "✅ app.js di-copy ke app-backup.js"

print_command "ls -l app*"
ls -l app*
pause

# Copy ke directory
print_command "cp app.js src/"
cp app.js src/
echo "✅ app.js di-copy ke folder src/"

print_command "ls src/"
ls src/
pause

# Move (rename) file
print_command "mv database.js db.js"
mv database.js db.js
echo "✅ database.js di-rename menjadi db.js"

print_command "ls -l"
ls -l
pause

# Move file ke directory
print_command "mv db.js config.js src/"
mv db.js config.js src/
echo "✅ db.js dan config.js dipindah ke src/"

print_command "ls src/"
ls src/
pause

################################################################################
# SECTION 6: VIEWING FILE CONTENT
################################################################################
print_section "6. VIEWING FILE CONTENT"

# Buat sample file dengan multiple lines
print_command "echo 'Creating sample log file...'"
cat > sample.log <<'EOF'
[2026-01-08 10:00:00] INFO: Server started on port 3000
[2026-01-08 10:00:01] INFO: Database connected
[2026-01-08 10:01:23] INFO: User login: john@example.com
[2026-01-08 10:02:45] ERROR: Database query failed
[2026-01-08 10:03:10] WARNING: High memory usage
[2026-01-08 10:03:15] INFO: User logout: john@example.com
[2026-01-08 10:05:30] ERROR: API timeout
[2026-01-08 10:06:00] INFO: Background job completed
[2026-01-08 10:07:20] INFO: New user registered: jane@example.com
[2026-01-08 10:08:45] ERROR: Payment gateway error
EOF
echo "✅ sample.log dibuat"
pause

# cat - Show entire file
print_command "cat sample.log"
cat sample.log
echo "☝️  Seluruh isi file"
pause

# head - First 5 lines
print_command "head -n 5 sample.log"
head -n 5 sample.log
echo "☝️  5 baris pertama"
pause

# tail - Last 3 lines
print_command "tail -n 3 sample.log"
tail -n 3 sample.log
echo "☝️  3 baris terakhir"
pause

# cat dengan line numbers
print_command "cat -n sample.log"
cat -n sample.log
echo "☝️  Dengan line numbers"
pause

################################################################################
# SECTION 7: SEARCHING - grep
################################################################################
print_section "7. SEARCHING WITH grep"

# Search for pattern
print_command "grep 'ERROR' sample.log"
grep 'ERROR' sample.log
echo "☝️  Semua baris yang contain 'ERROR'"
pause

# Case insensitive search
print_command "grep -i 'error' sample.log"
grep -i 'error' sample.log
echo "☝️  Case insensitive (ERROR, error, Error)"
pause

# grep dengan line numbers
print_command "grep -n 'ERROR' sample.log"
grep -n 'ERROR' sample.log
echo "☝️  Dengan line numbers"
pause

# Count matches
print_command "grep -c 'ERROR' sample.log"
error_count=$(grep -c 'ERROR' sample.log)
echo "☝️  Total: $error_count errors"
pause

# Invert match (lines TIDAK contain pattern)
print_command "grep -v 'INFO' sample.log"
grep -v 'INFO' sample.log
echo "☝️  Semua baris KECUALI yang contain 'INFO'"
pause

# Multiple patterns (OR)
print_command "grep -E 'ERROR|WARNING' sample.log"
grep -E 'ERROR|WARNING' sample.log
echo "☝️  Baris yang contain ERROR OR WARNING"
pause

################################################################################
# SECTION 8: TEXT PROCESSING
################################################################################
print_section "8. TEXT PROCESSING"

# wc - Word count
print_command "wc sample.log"
wc sample.log
echo "☝️  Format: lines words characters filename"
pause

print_command "wc -l sample.log"
line_count=$(wc -l < sample.log)
echo "☝️  Total lines: $line_count"
pause

# Create sample data for sorting
print_command "echo 'Creating names.txt...'"
cat > names.txt <<EOF
Charlie
Alice
Bob
David
Alice
Bob
EOF
echo "✅ names.txt dibuat"

print_command "cat names.txt"
cat names.txt
pause

# sort - Alphabetical
print_command "sort names.txt"
sort names.txt
echo "☝️  Sorted alphabetically"
pause

# sort + uniq - Remove duplicates
print_command "sort names.txt | uniq"
sort names.txt | uniq
echo "☝️  Sorted + duplicates removed"
pause

# sort + uniq -c - Count occurrences
print_command "sort names.txt | uniq -c"
sort names.txt | uniq -c
echo "☝️  Count setiap nama"
pause

################################################################################
# SECTION 9: FIND FILES
################################################################################
print_section "9. FIND FILES"

# find by name
print_command "find . -name '*.js'"
find . -name '*.js'
echo "☝️  Semua file .js"
pause

# find by type (files only)
print_command "find . -type f"
find . -type f
echo "☝️  Semua files (bukan directory)"
pause

# find by type (directories only)
print_command "find . -type d"
find . -type d
echo "☝️  Semua directories"
pause

# find dengan size
print_command "find . -type f -size +0"
find . -type f -size +0
echo "☝️  Files yang tidak kosong"
pause

################################################################################
# SECTION 10: PIPING & REDIRECTION
################################################################################
print_section "10. PIPING & REDIRECTION"

# Pipe: Output cmd1 menjadi input cmd2
print_command "cat sample.log | grep ERROR"
cat sample.log | grep ERROR
echo "☝️  cat output di-pipe ke grep"
pause

# Multiple pipes
print_command "cat sample.log | grep ERROR | wc -l"
error_count=$(cat sample.log | grep ERROR | wc -l)
echo "☝️  Count ERROR lines menggunakan pipe"
echo "   Total: $error_count errors"
pause

# Redirect output to file
print_command "grep ERROR sample.log > errors.txt"
grep ERROR sample.log > errors.txt
echo "✅ Errors saved to errors.txt"

print_command "cat errors.txt"
cat errors.txt
pause

# Append to file
print_command "echo '--- End of errors ---' >> errors.txt"
echo '--- End of errors ---' >> errors.txt

print_command "cat errors.txt"
cat errors.txt
echo "☝️  Content ditambahkan dengan >>"
pause

################################################################################
# SECTION 11: FILE PERMISSIONS
################################################################################
print_section "11. FILE PERMISSIONS"

# Create a shell script
print_command "echo 'echo Hello' > script.sh"
echo 'echo Hello' > script.sh

print_command "ls -l script.sh"
ls -l script.sh
echo "☝️  Script tidak executable (no 'x')"
pause

# Make executable
print_command "chmod +x script.sh"
chmod +x script.sh

print_command "ls -l script.sh"
ls -l script.sh
echo "☝️  Sekarang executable (ada 'x')"
pause

print_command "./script.sh"
./script.sh
echo "☝️  Script bisa dijalankan!"
pause

# chmod dengan numeric mode
print_command "chmod 644 names.txt"
chmod 644 names.txt
print_command "ls -l names.txt"
ls -l names.txt
echo "☝️  644 = rw-r--r-- (owner read+write, others read)"
pause

################################################################################
# SECTION 12: CHAINING COMMANDS
################################################################################
print_section "12. CHAINING COMMANDS"

# && - Run cmd2 only if cmd1 succeeds
print_command "echo 'Test 1' && echo 'Test 2'"
echo 'Test 1' && echo 'Test 2'
echo "☝️  Both commands executed (cmd1 success)"
pause

print_command "false && echo 'This will not print'"
false && echo 'This will not print'
echo "☝️  Second command not executed (cmd1 failed)"
pause

# || - Run cmd2 only if cmd1 fails
print_command "false || echo 'Fallback executed'"
false || echo 'Fallback executed'
echo "☝️  Second command executed (cmd1 failed)"
pause

# ; - Run both regardless
print_command "echo 'First'; echo 'Second'"
echo 'First'; echo 'Second'
echo "☝️  Both executed regardless"
pause

################################################################################
# SECTION 13: REAL-WORLD SCENARIOS
################################################################################
print_section "13. REAL-WORLD SCENARIOS"

echo "Scenario 1: Cari semua TODO dalam kode"
print_command "echo 'Creating sample code files...'"
mkdir -p code
echo '// TODO: Implement auth' > code/auth.js
echo '// TODO: Add validation' > code/user.js
echo '// Complete feature' > code/product.js
echo "✅ Sample files dibuat"

print_command "grep -r 'TODO' code/"
grep -r 'TODO' code/
echo "☝️  Semua TODO comments"
pause

echo -e "\nScenario 2: Hitung total lines of code"
print_command "find code/ -name '*.js' -exec wc -l {} +"
find code/ -name '*.js' -exec wc -l {} +
echo "☝️  Lines per file + total"
pause

echo -e "\nScenario 3: Backup dengan timestamp"
print_command "cp sample.log sample.log.\$(date +%Y%m%d_%H%M%S)"
cp sample.log "sample.log.$(date +%Y%m%d_%H%M%S)"
print_command "ls sample.log*"
ls sample.log*
echo "☝️  Backup dengan timestamp"
pause

echo -e "\nScenario 4: Cari files yang besar"
print_command "find . -type f -size +1k -ls"
find . -type f -size +1k -ls
echo "☝️  Files > 1KB"
pause

################################################################################
# SECTION 14: ALIASES & PRODUCTIVITY
################################################################################
print_section "14. ALIASES & PRODUCTIVITY"

echo "Aliases berguna untuk command yang sering dipakai:"
echo ""
echo "alias ll='ls -lah'"
echo "alias gs='git status'"
echo "alias ..='cd ..'"
echo "alias grep='grep --color=auto'"
echo ""
echo "💡 Tambahkan ke ~/.bashrc atau ~/.zshrc agar permanent"
pause

################################################################################
# SECTION 15: USEFUL TIPS
################################################################################
print_section "15. USEFUL TIPS"

echo "🔥 Productivity Tips:"
echo ""
echo "1. Tab completion:"
echo "   Ketik 'ls sam' lalu tekan TAB → autocomplete ke 'sample.log'"
echo ""
echo "2. Command history:"
echo "   ↑/↓     : Navigate history"
echo "   Ctrl+R  : Search history"
echo "   !!      : Repeat last command"
echo "   !$      : Last argument of previous command"
echo ""
echo "3. Keyboard shortcuts:"
echo "   Ctrl+A  : Move to start of line"
echo "   Ctrl+E  : Move to end of line"
echo "   Ctrl+U  : Delete to start of line"
echo "   Ctrl+K  : Delete to end of line"
echo "   Ctrl+L  : Clear screen"
echo "   Ctrl+C  : Cancel command"
echo ""
echo "4. Quick directory navigation:"
echo "   cd ~    : Go to home"
echo "   cd -    : Go to previous directory"
echo "   cd ..   : Go to parent"
echo ""
pause

################################################################################
# SECTION 16: CLEANUP
################################################################################
print_section "16. CLEANUP"

echo "Kita akan cleanup temporary directory: $TEMP_DIR"
print_command "cd .."
cd ..

print_command "rm -rf $TEMP_DIR"
rm -rf "$TEMP_DIR"
echo "✅ Cleanup complete!"
echo ""

################################################################################
# SUMMARY
################################################################################
print_section "✅ SUMMARY"

echo "Selamat! Kamu sudah belajar:"
echo ""
echo "✅ Navigasi: pwd, ls, cd"
echo "✅ File ops: touch, cat, cp, mv, rm"
echo "✅ Directory ops: mkdir, rmdir"
echo "✅ Viewing: cat, head, tail, less"
echo "✅ Searching: grep, find"
echo "✅ Text processing: wc, sort, uniq"
echo "✅ Permissions: chmod, chown"
echo "✅ Piping: |, >, >>, <"
echo "✅ Chaining: &&, ||, ;"
echo "✅ Real-world scenarios"
echo ""
echo "🎯 Next Steps:"
echo "1. Practice commands di terminal kamu sendiri"
echo "2. Buat cheat sheet untuk command favorit"
echo "3. Lanjut ke Git basics!"
echo ""
echo -e "${GREEN}Keep practicing! 🚀${NC}"
echo ""

################################################################################
# BONUS: INTERACTIVE PRACTICE
################################################################################
print_section "BONUS: INTERACTIVE PRACTICE"

echo "Mau coba interactive practice? (y/n)"
read -r answer

if [[ "$answer" == "y" || "$answer" == "Y" ]]; then
    echo ""
    echo "Challenge 1: List all .js files in current directory"
    echo "Your command:"
    read -r user_command
    eval "$user_command"
    echo ""
    echo "Correct answer: ls *.js atau find . -name '*.js'"
    echo ""
    
    echo "Challenge 2: Count how many .js files"
    echo "Your command:"
    read -r user_command
    eval "$user_command"
    echo ""
    echo "Correct answer: ls *.js | wc -l atau find . -name '*.js' | wc -l"
    echo ""
    
    echo "Great job! Keep practicing! 🎉"
fi

echo ""
echo "Script complete. Happy learning! 😊"
