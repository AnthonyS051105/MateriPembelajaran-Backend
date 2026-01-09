# 📟 Linux Command Line Basics

> **Pelajari cara mengendalikan komputer menggunakan terminal - skill wajib untuk backend developer!**

---

## 📚 Table of Contents

1. [Apa itu Command Line?](#-apa-itu-command-line)
2. [Mengapa Command Line Penting?](#-mengapa-command-line-penting)
3. [Terminal vs Shell vs Console](#-terminal-vs-shell-vs-console)
4. [Navigasi File System](#-navigasi-file-system)
5. [File Operations](#-file-operations)
6. [Directory Operations](#-directory-operations)
7. [Text Processing](#-text-processing)
8. [File Permissions](#-file-permissions)
9. [Process Management](#-process-management)
10. [Shortcuts & Tips](#-shortcuts--tips)
11. [Best Practices](#-best-practices)

---

## 🎯 Apa itu Command Line?

**Command Line Interface (CLI)** adalah cara berinteraksi dengan komputer menggunakan text commands, berbeda dengan Graphical User Interface (GUI) yang menggunakan mouse dan window.

### 🔑 Konsep Dasar:

```
┌─────────────────────────────────────┐
│  $ ls -la /home/user/documents      │  ← Command yang kamu ketik
├─────────────────────────────────────┤
│  total 48                           │
│  drwxr-xr-x  5 user user 4096 ...  │  ← Output yang ditampilkan
│  -rw-r--r--  1 user user  234 ...  │
└─────────────────────────────────────┘
```

**Komponen:**

- `$` atau `#` = **Prompt** (penanda siap menerima command)
- `ls` = **Command** (perintah yang dijalankan)
- `-la` = **Options/Flags** (modifikasi perilaku command)
- `/home/user/documents` = **Arguments** (target command)

---

## 💡 Mengapa Command Line Penting?

### Untuk Backend Developer:

1. **Deploy ke Server** 🚀

   ```bash
   ssh user@server.com
   cd /var/www/app
   git pull origin main
   pm2 restart app
   ```

2. **Automasi Tugas** ⚙️

   ```bash
   # Backup database setiap hari
   pg_dump mydb > backup_$(date +%Y%m%d).sql
   ```

3. **Debugging Production** 🐛

   ```bash
   tail -f /var/log/app.log | grep "ERROR"
   ```

4. **Package Management** 📦

   ```bash
   npm install express
   pip install django
   ```

5. **Git Version Control** 🌳
   ```bash
   git commit -m "Add user authentication"
   git push origin feature-branch
   ```

### Keuntungan CLI vs GUI:

| CLI                          | GUI                  |
| ---------------------------- | -------------------- |
| ✅ Cepat dan efisien         | ❌ Butuh banyak klik |
| ✅ Bisa di-automate (script) | ❌ Manual repetitive |
| ✅ Ringan resource           | ❌ Berat (memory)    |
| ✅ Remote friendly (SSH)     | ❌ Susah remote      |
| ✅ Reproducible              | ❌ Hard to document  |

---

## 🖥️ Terminal vs Shell vs Console

Sering bikin bingung! Ini bedanya:

### 1. **Terminal** (Terminal Emulator)

**Aplikasi** yang menampilkan interface untuk shell.

**Contoh:**

- Linux: GNOME Terminal, Konsole, Terminator
- macOS: Terminal.app, iTerm2
- Windows: Windows Terminal, Git Bash

### 2. **Shell**

**Program** yang menerima dan menjalankan commands.

**Jenis-jenis:**

- **Bash** (Bourne Again Shell) - Default di Linux
- **Zsh** (Z Shell) - Default di macOS
- **Fish** (Friendly Interactive Shell) - Modern, user-friendly
- **PowerShell** - Windows

Cek shell kamu:

```bash
echo $SHELL
# Output: /bin/bash atau /bin/zsh
```

### 3. **Console**

Hardware fisik untuk input/output (jarang dipakai istilah ini sekarang).

**Analogi:**

```
Terminal = Browser (Chrome, Firefox)
Shell    = Engine (V8, SpiderMonkey)
Console  = Komputer fisik
```

---

## 🗂️ Navigasi File System

### File System di Linux:

```
/                    ← Root directory (puncak)
├── home/            ← User directories
│   └── anthony/     ← Home folder user "anthony"
│       ├── Documents/
│       ├── Downloads/
│       └── projects/
├── etc/             ← System configuration
├── var/             ← Variable files (logs, cache)
├── usr/             ← User programs
└── tmp/             ← Temporary files
```

### 🔑 Commands Navigasi:

#### 1. **`pwd`** - Print Working Directory

Menampilkan lokasi direktori saat ini.

```bash
$ pwd
/home/anthony/projects
```

**Kapan pakai:**

- Lupa di folder mana
- Sebelum jalankan perintah penting

---

#### 2. **`ls`** - List Directory Contents

Menampilkan isi folder.

**Syntax:**

```bash
ls [OPTIONS] [PATH]
```

**Contoh:**

```bash
# Basic
$ ls
file1.txt  file2.js  folder1

# Dengan details
$ ls -l
-rw-r--r-- 1 anthony anthony  234 Jan 8 10:30 file1.txt
drwxr-xr-x 2 anthony anthony 4096 Jan 8 09:15 folder1

# Include hidden files (mulai dengan .)
$ ls -a
.  ..  .bashrc  .git  file1.txt

# Long format + hidden files
$ ls -la

# Human readable sizes
$ ls -lh
-rw-r--r-- 1 anthony anthony 1.2K Jan 8 10:30 file1.txt

# Sort by time (newest first)
$ ls -lt

# Reverse order
$ ls -lr
```

**Options penting:**

- `-l` = Long format (detail)
- `-a` = All files (termasuk hidden)
- `-h` = Human readable (1K, 2M, 3G)
- `-t` = Sort by time
- `-r` = Reverse order
- `-R` = Recursive (semua subfolder)

**Memahami output `ls -l`:**

```
-rw-r--r--  1  anthony  anthony  1234  Jan 8 10:30  file.txt
│  │  │  │   │     │       │      │       │         └─ Nama file
│  │  │  │   │     │       │      │       └─ Tanggal modifikasi
│  │  │  │   │     │       │      └─ Size (bytes)
│  │  │  │   │     │       └─ Group owner
│  │  │  │   │     └─ User owner
│  │  │  │   └─ Number of links
│  │  │  └─ Others permissions (r=read, -=no write, -=no execute)
│  │  └─ Group permissions (r=read, -=no write, -=no execute)
│  └─ Owner permissions (r=read, w=write, -=no execute)
└─ File type (- = regular file, d = directory, l = link)
```

---

#### 3. **`cd`** - Change Directory

Pindah ke folder lain.

```bash
# Pindah ke folder tertentu
$ cd /home/anthony/projects

# Pindah ke home directory (~)
$ cd ~
$ cd        # cd tanpa argument = ke home

# Pindah ke parent directory
$ cd ..

# Pindah 2 level ke atas
$ cd ../..

# Pindah ke folder sebelumnya
$ cd -

# Relative path (dari current directory)
$ cd projects/backend

# Absolute path (dari root /)
$ cd /var/www/html
```

**Path types:**

- **Absolute:** `/home/anthony/projects` (mulai dari `/`)
- **Relative:** `projects/backend` (mulai dari current dir)
- **Special:**
  - `~` = Home directory
  - `.` = Current directory
  - `..` = Parent directory
  - `-` = Previous directory

---

#### 4. **`tree`** - Visual Directory Structure

Menampilkan struktur folder dalam bentuk tree.

```bash
$ tree
.
├── package.json
├── src/
│   ├── index.js
│   └── utils/
│       └── helper.js
└── tests/
    └── index.test.js

# Limit depth
$ tree -L 2

# Show hidden files
$ tree -a
```

**Install tree:**

```bash
# Ubuntu/Debian
sudo apt install tree

# macOS
brew install tree
```

---

## 📄 File Operations

### 🔑 Core Commands:

#### 1. **`touch`** - Create Empty File

```bash
# Buat 1 file
$ touch file.txt

# Buat multiple files
$ touch file1.txt file2.js file3.md

# Update timestamp file yang sudah ada
$ touch existing-file.txt
```

---

#### 2. **`cat`** - Concatenate / Display File

Menampilkan isi file.

```bash
# Tampilkan isi file
$ cat file.txt

# Tampilkan multiple files
$ cat file1.txt file2.txt

# Tampilkan dengan line numbers
$ cat -n file.txt

# Gabungkan files
$ cat file1.txt file2.txt > combined.txt
```

---

#### 3. **`head`** & **`tail`** - First/Last Lines

```bash
# 10 baris pertama (default)
$ head file.txt

# 5 baris pertama
$ head -n 5 file.txt

# 10 baris terakhir
$ tail file.txt

# 20 baris terakhir
$ tail -n 20 file.txt

# Follow file (untuk logs) - real-time updates
$ tail -f /var/log/app.log
```

**Real-world use:**

```bash
# Monitor app logs
tail -f logs/error.log

# Lihat commit terbaru
git log --oneline | head -10
```

---

#### 4. **`less`** & **`more`** - Page Through Files

Untuk file besar, lebih baik pakai pager.

```bash
# Less (recommended - bisa scroll up/down)
$ less file.txt

# More (old school - hanya ke depan)
$ more file.txt
```

**Less keyboard shortcuts:**

- `Space` = Next page
- `b` = Previous page
- `/word` = Search forward
- `?word` = Search backward
- `n` = Next search result
- `q` = Quit

---

#### 5. **`cp`** - Copy Files/Directories

```bash
# Copy file
$ cp source.txt destination.txt

# Copy to another directory
$ cp file.txt /path/to/directory/

# Copy directory (recursive)
$ cp -r folder1/ folder2/

# Copy with confirmation
$ cp -i source.txt dest.txt

# Copy preserving attributes
$ cp -p file.txt backup.txt

# Verbose (show progress)
$ cp -v file.txt copy.txt
```

**Options:**

- `-r` = Recursive (untuk folder)
- `-i` = Interactive (konfirmasi overwrite)
- `-v` = Verbose (tampilkan progress)
- `-p` = Preserve attributes (timestamp, permissions)

---

#### 6. **`mv`** - Move/Rename Files

```bash
# Rename file
$ mv oldname.txt newname.txt

# Move file
$ mv file.txt /path/to/directory/

# Move multiple files
$ mv file1.txt file2.txt folder/

# Move directory
$ mv oldfolder/ newfolder/

# Interactive
$ mv -i source.txt dest.txt
```

**⚠️ HATI-HATI:** `mv` akan overwrite tanpa konfirmasi! Pakai `-i` untuk safety.

---

#### 7. **`rm`** - Remove Files/Directories

```bash
# Remove file
$ rm file.txt

# Remove multiple files
$ rm file1.txt file2.txt

# Interactive (ask confirmation)
$ rm -i file.txt

# Remove directory (recursive)
$ rm -r folder/

# Force remove (no confirmation)
$ rm -f file.txt

# Remove directory force + recursive
$ rm -rf folder/

# Verbose
$ rm -v file.txt
```

**⚠️ DANGER ZONE:**

```bash
# INI MENGHAPUS SEMUA FILE DI KOMPUTER!!!
# JANGAN PERNAH JALANKAN INI!!!
$ rm -rf /

# Biasanya ada protection, tapi tetap JANGAN COBA!
```

**Safe practices:**

- Pakai `-i` saat belajar
- Double check sebelum `rm -rf`
- Backup dulu sebelum delete
- Pakai trash/recycle bin untuk safety

---

#### 8. **`find`** - Search Files

Mencari file berdasarkan berbagai kriteria.

```bash
# Cari by name
$ find . -name "*.js"

# Case insensitive
$ find . -iname "readme.md"

# Cari by type
$ find . -type f    # files only
$ find . -type d    # directories only

# Cari by size
$ find . -size +10M    # > 10MB
$ find . -size -1K     # < 1KB

# Cari by modification time
$ find . -mtime -7     # Modified dalam 7 hari terakhir
$ find . -mtime +30    # Modified > 30 hari lalu

# Kombinasi + execute
$ find . -name "*.log" -exec rm {} \;

# Find and list details
$ find . -name "*.txt" -ls
```

**Real-world examples:**

```bash
# Cari semua node_modules
find . -name "node_modules" -type d

# Delete all .DS_Store files
find . -name ".DS_Store" -delete

# Cari file besar (> 100MB)
find . -type f -size +100M

# Cari file yang belum di-modify 1 tahun
find . -type f -mtime +365
```

---

#### 9. **`grep`** - Search Inside Files

Mencari text di dalam file.

```bash
# Basic search
$ grep "error" logfile.txt

# Case insensitive
$ grep -i "error" logfile.txt

# Show line numbers
$ grep -n "error" logfile.txt

# Recursive (semua files dalam folder)
$ grep -r "TODO" src/

# Invert match (lines yang TIDAK contain pattern)
$ grep -v "debug" logfile.txt

# Count matches
$ grep -c "error" logfile.txt

# Show only filenames
$ grep -l "error" *.txt

# Context (show surrounding lines)
$ grep -C 3 "error" logfile.txt    # 3 lines before & after
$ grep -A 3 "error" logfile.txt    # 3 lines after
$ grep -B 3 "error" logfile.txt    # 3 lines before
```

**Real-world examples:**

```bash
# Cari semua TODO comments
grep -rn "TODO" src/

# Cari errors dalam logs
grep -i "error\|exception\|fatal" app.log

# Cari IP address dalam logs
grep -E '[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}' access.log

# Cari function definition
grep -rn "function.*calculateTotal" src/
```

---

## 📁 Directory Operations

#### 1. **`mkdir`** - Make Directory

```bash
# Buat 1 folder
$ mkdir newfolder

# Buat multiple folders
$ mkdir folder1 folder2 folder3

# Buat nested folders (parent + child)
$ mkdir -p parent/child/grandchild

# Set permissions saat buat
$ mkdir -m 755 public_folder
```

---

#### 2. **`rmdir`** - Remove Empty Directory

```bash
# Remove empty directory
$ rmdir emptyfolder

# Remove nested empty directories
$ rmdir -p parent/child/grandchild
```

**Note:** Hanya bisa hapus folder KOSONG. Untuk folder berisi file, pakai `rm -r`.

---

## 📝 Text Processing

### Advanced Text Commands:

#### 1. **`wc`** - Word Count

```bash
# Count lines, words, chars
$ wc file.txt
  10  50  250 file.txt
  │   │   │
  │   │   └─ characters
  │   └─ words
  └─ lines

# Hanya lines
$ wc -l file.txt

# Hanya words
$ wc -w file.txt

# Hanya characters
$ wc -c file.txt
```

---

#### 2. **`sort`** - Sort Lines

```bash
# Alphabetical sort
$ sort file.txt

# Reverse sort
$ sort -r file.txt

# Numeric sort
$ sort -n numbers.txt

# Unique (remove duplicates)
$ sort -u file.txt
```

---

#### 3. **`uniq`** - Remove Duplicates

```bash
# Remove consecutive duplicates (must sort first!)
$ sort file.txt | uniq

# Count occurrences
$ sort file.txt | uniq -c

# Show only duplicates
$ sort file.txt | uniq -d

# Show only unique (no duplicates)
$ sort file.txt | uniq -u
```

---

#### 4. **`cut`** - Cut Columns

```bash
# Cut by delimiter (CSV)
$ cut -d',' -f1,3 data.csv

# Cut by character position
$ cut -c1-10 file.txt

# Example: Extract usernames from /etc/passwd
$ cut -d':' -f1 /etc/passwd
```

---

#### 5. **`awk`** - Text Processing Tool

Sangat powerful untuk data manipulation!

```bash
# Print specific column
$ awk '{print $1}' file.txt

# With delimiter
$ awk -F',' '{print $1, $3}' data.csv

# Conditional
$ awk '$3 > 100' data.txt

# Sum column
$ awk '{sum+=$1} END {print sum}' numbers.txt
```

---

#### 6. **`sed`** - Stream Editor

Text replacement dan manipulation.

```bash
# Replace first occurrence
$ sed 's/old/new/' file.txt

# Replace all occurrences
$ sed 's/old/new/g' file.txt

# Replace in-place (edit file)
$ sed -i 's/old/new/g' file.txt

# Delete lines containing pattern
$ sed '/pattern/d' file.txt

# Print specific lines
$ sed -n '10,20p' file.txt    # Lines 10-20
```

---

## 🔐 File Permissions

### Permission System:

```
-rwxr-xr--
│││││││││
│││├┼┼┼┼┼─ Others: r-x (read, no-write, execute)
││├┼┼┼───── Group: r-x
│├┼┼─────── Owner: rwx (read, write, execute)
└─────────── File type: - (regular file)
```

**Permission types:**

- `r` (read) = 4
- `w` (write) = 2
- `x` (execute) = 1
- `-` (no permission) = 0

**Numeric permissions:**

- `777` = rwxrwxrwx (all permissions for all)
- `755` = rwxr-xr-x (owner full, others read+execute)
- `644` = rw-r--r-- (owner read+write, others read)
- `600` = rw------- (owner only)

---

#### **`chmod`** - Change Permissions

```bash
# Symbolic mode
$ chmod u+x script.sh       # Add execute for user
$ chmod g-w file.txt        # Remove write for group
$ chmod o+r file.txt        # Add read for others
$ chmod a+x script.sh       # Add execute for all

# Numeric mode
$ chmod 755 script.sh       # rwxr-xr-x
$ chmod 644 file.txt        # rw-r--r--
$ chmod 600 secret.key      # rw-------

# Recursive
$ chmod -R 755 folder/
```

**Common use cases:**

```bash
# Make script executable
chmod +x deploy.sh

# Secure SSH key
chmod 600 ~/.ssh/id_rsa

# Public web files
chmod 644 *.html
chmod 755 cgi-bin/*.cgi
```

---

#### **`chown`** - Change Owner

```bash
# Change owner
$ sudo chown anthony file.txt

# Change owner and group
$ sudo chown anthony:developers file.txt

# Recursive
$ sudo chown -R anthony:developers folder/
```

---

## ⚙️ Process Management

#### 1. **`ps`** - Process Status

```bash
# Current shell processes
$ ps

# All processes
$ ps aux

# Tree view
$ ps auxf

# Filter by name
$ ps aux | grep node
```

---

#### 2. **`top`** / **`htop`** - Interactive Process Viewer

```bash
# Built-in (basic)
$ top

# Better version (install first)
$ htop
```

**Top shortcuts:**

- `q` = Quit
- `k` = Kill process
- `M` = Sort by memory
- `P` = Sort by CPU

---

#### 3. **`kill`** - Terminate Process

```bash
# Kill by PID
$ kill 1234

# Force kill
$ kill -9 1234

# Kill by name
$ killall node

# Kill gracefully
$ kill -15 1234    # SIGTERM (recommended)
$ kill -9 1234     # SIGKILL (force)
```

**Common signals:**

- `15` (SIGTERM) = Graceful shutdown
- `9` (SIGKILL) = Force kill (cannot be ignored)
- `1` (SIGHUP) = Reload config

---

#### 4. **Background Processes**

```bash
# Run in background
$ long-running-command &

# List background jobs
$ jobs

# Bring to foreground
$ fg %1

# Send to background
$ bg %1

# Disown (keep running after logout)
$ nohup long-command &
```

---

## ⌨️ Shortcuts & Tips

### Essential Shortcuts:

#### Navigation:

- `Ctrl + A` = Move to start of line
- `Ctrl + E` = Move to end of line
- `Ctrl + U` = Delete from cursor to start
- `Ctrl + K` = Delete from cursor to end
- `Ctrl + W` = Delete previous word
- `Alt + B` = Move back one word
- `Alt + F` = Move forward one word

#### Control:

- `Ctrl + C` = Cancel current command
- `Ctrl + D` = Exit shell / EOF
- `Ctrl + Z` = Suspend current process
- `Ctrl + L` = Clear screen (same as `clear`)
- `Ctrl + R` = Search command history

#### History:

- `↑` / `↓` = Navigate history
- `!!` = Repeat last command
- `!$` = Last argument of previous command
- `!^` = First argument of previous command
- `history` = Show command history

---

### Piping & Redirection:

```bash
# Pipe (output of cmd1 menjadi input cmd2)
$ cmd1 | cmd2

# Redirect output to file (overwrite)
$ command > output.txt

# Redirect output to file (append)
$ command >> output.txt

# Redirect error to file
$ command 2> error.log

# Redirect both output & error
$ command > output.txt 2>&1

# Redirect to null (discard)
$ command > /dev/null 2>&1
```

**Examples:**

```bash
# Count JavaScript files
$ find . -name "*.js" | wc -l

# Find and sort
$ ls -l | sort -k5 -n

# Search and save
$ grep "error" app.log > errors.txt

# Chain multiple commands
$ cat users.txt | sort | uniq | wc -l
```

---

### Command Chaining:

```bash
# Run cmd2 only if cmd1 succeeds
$ cmd1 && cmd2

# Run cmd2 only if cmd1 fails
$ cmd1 || cmd2

# Run both regardless
$ cmd1; cmd2

# Examples:
$ mkdir newfolder && cd newfolder
$ npm test && git push
$ npm test || echo "Tests failed!"
```

---

### Wildcards:

```bash
# * = any characters
$ ls *.js          # semua file .js
$ rm temp*         # semua file mulai dengan "temp"

# ? = single character
$ ls file?.txt     # file1.txt, file2.txt

# [] = character range
$ ls file[1-3].txt # file1.txt, file2.txt, file3.txt
$ ls [A-Z]*.txt    # files mulai dengan huruf besar

# {} = multiple patterns
$ cp file.{txt,md} backup/
```

---

## ✅ Best Practices

### 1. **Safety First**

```bash
# ❌ JANGAN:
rm -rf *

# ✅ LAKUKAN:
rm -i file.txt
ls -la    # check dulu sebelum delete
```

### 2. **Use Absolute Paths for Scripts**

```bash
# ❌ Ambiguous
cd ../../../project

# ✅ Clear
cd ~/projects/backend-app
```

### 3. **Check Before Execute**

```bash
# Preview before delete
$ find . -name "*.tmp"
$ find . -name "*.tmp" -delete    # setelah yakin
```

### 4. **Use Tab Completion**

- Press `Tab` untuk autocomplete
- Press `Tab` twice untuk show options

### 5. **Document Complex Commands**

```bash
# Bad: magic command
find . -type f -mtime +30 -exec rm {} \;

# Good: dengan comment
# Find and delete files older than 30 days
find . -type f -mtime +30 -exec rm {} \;
```

### 6. **Use Aliases**

```bash
# Add to ~/.bashrc or ~/.zshrc
alias ll='ls -lah'
alias gs='git status'
alias ..='cd ..'
alias ...='cd ../..'
```

---

## 🎯 Common Tasks for Backend Dev

### 1. **Deploy Application**

```bash
ssh user@server
cd /var/www/app
git pull origin main
npm install
npm run build
pm2 restart app
```

### 2. **Check Logs**

```bash
tail -f /var/log/nginx/error.log
journalctl -u myapp -f
pm2 logs app
```

### 3. **Database Backup**

```bash
# PostgreSQL
pg_dump dbname > backup_$(date +%Y%m%d).sql

# MySQL
mysqldump -u user -p dbname > backup.sql
```

### 4. **Monitor Server**

```bash
# CPU & Memory
htop

# Disk usage
df -h
du -sh *

# Network
netstat -tulpn
ss -tulpn
```

### 5. **Find Issues**

```bash
# Cari errors
grep -i error /var/log/app.log

# Cari by timeframe
journalctl --since "1 hour ago"

# Disk space issues
du -h --max-depth=1 | sort -hr
```

---

## 📚 Practice Exercises

### Exercise 1: Navigation

```bash
# 1. Pindah ke home directory
# 2. Buat folder structure: projects/backend/api
# 3. Navigate ke folder api
# 4. Check current directory
# 5. Go back to projects
```

### Exercise 2: File Operations

```bash
# 1. Buat file: server.js, database.js, config.js
# 2. List semua .js files
# 3. Copy server.js ke server-backup.js
# 4. Rename database.js ke db.js
# 5. Delete config.js (dengan konfirmasi)
```

### Exercise 3: Text Processing

```bash
# 1. Create file dengan list of names
# 2. Sort names alphabetically
# 3. Remove duplicates
# 4. Count total names
# 5. Save to new file
```

### Exercise 4: Search

```bash
# 1. Find all .log files dalam current directory
# 2. Search for "ERROR" in log files
# 3. Count how many error lines
# 4. Save error lines to separate file
```

---

## 🎓 Learning Path

### Beginner (Week 1):

- [ ] Navigasi dasar (pwd, ls, cd)
- [ ] File operations (touch, cat, cp, mv, rm)
- [ ] Directory operations (mkdir, rmdir)

### Intermediate (Week 2):

- [ ] Text processing (grep, wc, sort)
- [ ] Permissions (chmod, chown)
- [ ] Process management (ps, kill)

### Advanced (Week 3):

- [ ] Piping & redirection
- [ ] Find & advanced search
- [ ] Scripting basics
- [ ] Automation

---

## 🔗 Useful Resources

- **Explainshell:** https://explainshell.com/ - Explain any command
- **Cheatsheet:** https://github.com/RehanSaeed/Bash-Cheat-Sheet
- **Practice:** https://linuxjourney.com/
- **Man pages:** `man command` (e.g., `man ls`)

---

## 📝 Summary

**Must-know commands:**

- Navigation: `pwd`, `ls`, `cd`
- Files: `touch`, `cat`, `cp`, `mv`, `rm`
- Directories: `mkdir`, `rmdir`
- Search: `find`, `grep`
- Text: `cat`, `head`, `tail`, `less`
- Process: `ps`, `top`, `kill`
- Help: `man`, `--help`

**Key concepts:**

- Absolute vs relative paths
- File permissions
- Piping & redirection
- Wildcards & patterns

**Safety rules:**

- Always double-check before `rm -rf`
- Use `-i` when learning
- Test commands on sample data first
- Keep backups!

---

**Next:** [02-Git-Basics.md](02-Git-Basics.md) - Version control with Git

---

**Happy Command Line! 🚀**
