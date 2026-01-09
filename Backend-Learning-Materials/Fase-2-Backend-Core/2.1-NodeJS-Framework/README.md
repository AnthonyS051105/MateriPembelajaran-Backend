# 2.1 Node.js Backend Framework

Selamat datang di materi pembelajaran Node.js Backend Framework! Di sini Anda akan mempelajari tiga framework backend paling populer untuk Node.js: **Express.js**, **Fastify**, dan **NestJS**.

## 📚 Overview

Modul ini mencakup:

- **Express.js** - Framework minimalis dan paling populer
- **Fastify** - Framework dengan focus pada performance
- **NestJS** - Framework enterprise dengan architecture yang kuat

## 🎯 Topik Pembelajaran

### 1. Express.js Fundamentals

- Basic routing dan HTTP methods
- Request/Response handling
- Status codes dan error handling
- Middleware concepts
- In-memory CRUD operations

### 2. Middleware & Routing

- Application-level middleware
- Router-level middleware
- Built-in vs custom middleware
- Authentication & authorization patterns
- Validation middleware
- Rate limiting
- Express Router untuk modularisasi

### 3. Fastify Framework

- Performance-focused architecture
- JSON Schema validation
- Fast serialization
- Plugin system
- Hooks lifecycle
- Decorators
- Request/Reply objects

### 4. NestJS Enterprise Framework

- TypeScript-first approach
- Dependency Injection pattern
- Module-based architecture
- Controllers & Services
- DTOs & Validation
- Guards, Interceptors, Pipes
- Exception Filters

## 📁 Struktur File

```
2.1-NodeJS-Framework/
├── README.md                           # File ini
├── 01-Express-Basics.md                # Teori Express.js
├── 01-express-examples.js              # Contoh Express.js
├── 02-Middleware-and-Routing.md        # Teori Middleware
├── 02-middleware-examples.js           # Contoh Middleware
├── 03-Fastify-Framework.md             # Teori Fastify
├── 03-fastify-examples.js              # Contoh Fastify
├── 04-NestJS-Basics.md                 # Teori NestJS
└── 04-nestjs-examples.ts               # Contoh NestJS
```

## 🚀 Cara Menggunakan Materi

### Urutan Belajar (Recommended):

1. **Mulai dari Express.js** (01-Express-Basics.md)

   - Baca teori dan konsep
   - Pahami syntax dan best practices
   - Jalankan contoh code

2. **Lanjut ke Middleware** (02-Middleware-and-Routing.md)

   - Pelajari middleware patterns
   - Pahami request lifecycle
   - Praktikkan dengan contoh

3. **Pelajari Fastify** (03-Fastify-Framework.md)

   - Bandingkan dengan Express
   - Pahami schema validation
   - Explore plugin system

4. **Eksplorasi NestJS** (04-NestJS-Basics.md)
   - Pelajari architecture
   - Pahami dependency injection
   - Praktikkan dengan TypeScript

## 💻 Setup dan Instalasi

### Prerequisites:

- Node.js (v16 atau lebih baru)
- npm atau yarn
- Text editor (VS Code recommended)

### Setup Project:

```bash
# 1. Buat folder project
mkdir nodejs-framework-learning
cd nodejs-framework-learning

# 2. Initialize npm
npm init -y

# 3. Install Express (untuk contoh 01 dan 02)
npm install express

# 4. Install Fastify (untuk contoh 03)
npm install fastify

# 5. Install NestJS dependencies (untuk contoh 04)
npm install @nestjs/common @nestjs/core @nestjs/platform-express reflect-metadata rxjs
npm install -D @nestjs/cli typescript @types/node ts-node

# Optional: Install semua sekaligus
npm install express fastify @nestjs/common @nestjs/core @nestjs/platform-express reflect-metadata rxjs
npm install -D @nestjs/cli typescript @types/node ts-node
```

## 🏃 Cara Menjalankan Contoh

### 1. Express.js Examples

```bash
# Copy file contoh
cp 01-express-examples.js ./

# Jalankan
node 01-express-examples.js

# Server akan berjalan di http://localhost:3000
# Buka browser atau gunakan curl untuk testing
```

**Testing Express:**

```bash
# Get all users
curl http://localhost:3000/api/users

# Get user by ID
curl http://localhost:3000/api/users/1

# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","age":30}'

# Search users
curl "http://localhost:3000/api/search?name=john"
```

### 2. Middleware Examples

```bash
# Copy file contoh
cp 02-middleware-examples.js ./

# Jalankan
node 02-middleware-examples.js

# Server akan berjalan di http://localhost:3001
```

**Testing Middleware:**

```bash
# Public endpoint (no auth)
curl http://localhost:3001/api/public

# Protected endpoint (needs auth)
curl -H "Authorization: Bearer valid-token-123" \
  http://localhost:3001/api/protected

# Admin endpoint
curl -H "Authorization: Bearer valid-token-123" \
  http://localhost:3001/api/admin

# Test rate limiting (jalankan 11x cepat)
for i in {1..11}; do
  curl http://localhost:3001/api/public
  echo ""
done
```

### 3. Fastify Examples

```bash
# Copy file contoh
cp 03-fastify-examples.js ./

# Jalankan
node 03-fastify-examples.js

# Server akan berjalan di http://localhost:3002
```

**Testing Fastify:**

```bash
# Get all users
curl http://localhost:3002/api/users

# Get user by ID
curl http://localhost:3002/api/users/1

# Create user (validation automatic)
curl -X POST http://localhost:3002/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob","email":"bob@example.com","age":25}'

# Test validation error (age > 150)
curl -X POST http://localhost:3002/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Invalid","email":"test@example.com","age":200}'

# Protected route
curl -H "Authorization: Bearer valid-token-123" \
  http://localhost:3002/api/protected
```

### 4. NestJS Examples

**Catatan:** NestJS example memerlukan TypeScript. Cara terbaik adalah membuat project baru dengan NestJS CLI.

```bash
# Opsi 1: Run TypeScript file directly
cp 04-nestjs-examples.ts ./
npx ts-node 04-nestjs-examples.ts

# Opsi 2: Create proper NestJS project (RECOMMENDED)
nest new my-nestjs-project
cd my-nestjs-project

# Copy code snippets dari 04-nestjs-examples.ts ke project
# Kemudian jalankan:
npm run start:dev
```

**Testing NestJS:**

```bash
# Get all users
curl http://localhost:3003/api/users

# Create user
curl -X POST http://localhost:3003/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Charlie","email":"charlie@example.com","age":35}'

# Protected endpoint
curl -H "Authorization: Bearer valid-token-123" \
  http://localhost:3003/api/protected
```

## 🧪 Testing Tools

### 1. cURL (Command Line)

```bash
# GET request
curl http://localhost:3000/api/users

# POST request
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","age":25}'

# With authentication
curl -H "Authorization: Bearer token" \
  http://localhost:3000/api/protected
```

### 2. Postman (GUI)

- Download: https://www.postman.com/downloads/
- Import collection
- Easy testing dan debugging

### 3. Thunder Client (VS Code Extension)

- Install di VS Code
- Testing langsung dari editor
- Lightweight alternative untuk Postman

### 4. httpie (User-Friendly CLI)

```bash
# Install
pip install httpie

# Usage
http GET http://localhost:3000/api/users
http POST http://localhost:3000/api/users name=Alice email=alice@example.com age:=30
```

## 📊 Perbandingan Framework

| Aspek              | Express      | Fastify          | NestJS      |
| ------------------ | ------------ | ---------------- | ----------- |
| **Kesulitan**      | Easy         | Medium           | Hard        |
| **Performance**    | Good         | Excellent        | Good        |
| **Architecture**   | Minimal      | Plugin-based     | Opinionated |
| **TypeScript**     | Optional     | Good             | Native      |
| **Validation**     | Manual       | Built-in         | Built-in    |
| **Learning Curve** | Gentle       | Moderate         | Steep       |
| **Best For**       | General APIs | High-performance | Enterprise  |
| **Ecosystem**      | Huge         | Growing          | Rich        |

## 🎓 Learning Path

### Beginner (Minggu 1-2):

1. ✅ Baca dan pahami 01-Express-Basics.md
2. ✅ Jalankan 01-express-examples.js
3. ✅ Modifikasi contoh, tambahkan endpoints baru
4. ✅ Buat mini project: Todo API dengan Express

### Intermediate (Minggu 3-4):

1. ✅ Pelajari 02-Middleware-and-Routing.md
2. ✅ Implementasikan authentication
3. ✅ Buat validation middleware
4. ✅ Pelajari 03-Fastify-Framework.md
5. ✅ Port project Express ke Fastify

### Advanced (Minggu 5-6):

1. ✅ Pelajari 04-NestJS-Basics.md
2. ✅ Setup NestJS project dengan CLI
3. ✅ Implementasikan dependency injection
4. ✅ Buat modular architecture
5. ✅ Tambahkan guards, pipes, interceptors

## 💡 Tips Belajar

1. **Jangan Skip Teori**

   - Baca file .md sebelum coding
   - Pahami konsep sebelum praktik

2. **Hands-On Practice**

   - Ketik code manual (jangan copy-paste)
   - Modifikasi contoh
   - Buat variasi sendiri

3. **Build Projects**

   - Mini project setelah setiap topik
   - Gabungkan multiple concepts
   - Deploy ke Heroku/Vercel

4. **Debug dan Experiment**

   - Break things dan fix them
   - Gunakan console.log strategically
   - Baca error messages carefully

5. **Compare dan Contrast**
   - Bandingkan Express vs Fastify vs NestJS
   - Pahami trade-offs
   - Pilih yang sesuai use case

## 🔥 Mini Projects (Practice)

### Project 1: Blog API (Express)

- User authentication
- CRUD posts
- Comments system
- Like/unlike posts

### Project 2: E-commerce API (Fastify)

- Product catalog
- Shopping cart
- Order management
- Schema validation

### Project 3: Task Management (NestJS)

- User roles (admin, user)
- Teams & projects
- Task assignment
- Real-time updates

## 📚 Additional Resources

### Documentation:

- Express: https://expressjs.com/
- Fastify: https://www.fastify.io/
- NestJS: https://nestjs.com/

### Video Tutorials:

- **Express:** Traversy Media, The Net Ninja
- **Fastify:** Official Fastify Channel
- **NestJS:** Academind, Traversy Media

### Books:

- "Express in Action" - Evan Hahn
- "Node.js Design Patterns" - Mario Casciaro
- "NestJS: A Progressive Node.js Framework" - Official Docs

### Community:

- Reddit: r/node, r/javascript
- Discord: NestJS Official Discord
- Stack Overflow: Tag [express], [fastify], [nestjs]

## ❓ FAQ

**Q: Framework mana yang harus saya pelajari dulu?**
A: Mulai dari Express karena paling simple dan banyak digunakan. Setelah comfortable, explore Fastify dan NestJS.

**Q: Apakah harus belajar ketiga-tiganya?**
A: Tidak wajib. Pilih sesuai kebutuhan:

- Express: General purpose
- Fastify: Performance critical
- NestJS: Enterprise/large projects

**Q: Saya sudah bisa Express, apakah perlu belajar NestJS?**
A: Jika ingin bekerja di perusahaan besar atau build enterprise app, NestJS sangat berguna.

**Q: Fastify atau Express untuk production?**
A: Keduanya production-ready. Fastify lebih cepat, Express lebih mature ecosystem.

**Q: Berapa lama waktu untuk menguasai semuanya?**
A:

- Express basics: 1-2 minggu
- Fastify: 1 minggu (jika sudah paham Express)
- NestJS: 2-4 minggu (karena learning curve lebih steep)

## ✅ Checklist Progress

Track progress Anda:

### Express.js

- [ ] Membaca 01-Express-Basics.md
- [ ] Menjalankan 01-express-examples.js
- [ ] Membuat endpoint baru
- [ ] Implementasi error handling
- [ ] Membuat mini project

### Middleware & Routing

- [ ] Membaca 02-Middleware-and-Routing.md
- [ ] Menjalankan 02-middleware-examples.js
- [ ] Membuat custom middleware
- [ ] Implementasi authentication
- [ ] Menggunakan Express Router

### Fastify

- [ ] Membaca 03-Fastify-Framework.md
- [ ] Menjalankan 03-fastify-examples.js
- [ ] Membuat schema validation
- [ ] Membuat plugin
- [ ] Port project Express ke Fastify

### NestJS

- [ ] Membaca 04-NestJS-Basics.md
- [ ] Setup NestJS project
- [ ] Membuat module, controller, service
- [ ] Implementasi DTOs
- [ ] Menggunakan guards dan pipes
- [ ] Membuat mini project dengan NestJS

## 🎯 Next Steps

Setelah menyelesaikan materi ini, lanjutkan ke:

1. **Authentication & Security** (2.2)
2. **Database Integration** (2.3)
3. **Testing** (2.4)
4. **Real-world Projects** (Fase 3)

## 💬 Feedback

Jika ada pertanyaan atau feedback tentang materi ini, jangan ragu untuk:

- Membuat issue di repository
- Diskusi dengan mentor/instructor
- Bergabung dengan komunitas Node.js Indonesia

---

**Happy Learning! 🚀**

Remember: The best way to learn is by doing. Build projects, make mistakes, and learn from them!
