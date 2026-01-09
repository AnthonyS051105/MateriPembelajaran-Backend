# Authentication Basics

## 📚 Pengenalan Authentication & Authorization

Authentication dan Authorization adalah dua konsep fundamental dalam keamanan aplikasi web. Meskipun sering digunakan bersama, keduanya memiliki perbedaan yang jelas.

### 🎯 Perbedaan Utama

| Aspek          | Authentication (AuthN)   | Authorization (AuthZ)          |
| -------------- | ------------------------ | ------------------------------ |
| **Pertanyaan** | "Siapa kamu?"            | "Apa yang boleh kamu lakukan?" |
| **Tujuan**     | Memverifikasi identitas  | Memverifikasi permission       |
| **Proses**     | Login dengan credentials | Cek akses ke resource          |
| **Contoh**     | Username + Password      | Admin vs User role             |
| **Kapan**      | Saat masuk sistem        | Setiap akses resource          |
| **Hasil**      | Authenticated atau tidak | Allowed atau Forbidden         |

### 💡 Analogi Sederhana

**Authentication** seperti menunjukkan KTP di pintu masuk gedung - membuktikan siapa Anda.

**Authorization** seperti kartu akses yang menentukan lantai mana yang boleh Anda akses - apa yang boleh Anda lakukan.

---

## 🔐 Authentication (AuthN)

### Definisi

Authentication adalah proses memverifikasi identitas user. Memastikan bahwa user adalah benar-benar siapa yang mereka klaim.

### Cara Kerja Authentication:

```
1. User memberikan credentials (username + password)
2. Server memeriksa credentials di database
3. Jika valid → User authenticated
4. Jika invalid → Authentication failed
```

### Jenis-Jenis Authentication:

#### 1. **Basic Authentication**

- Username dan password dikirim setiap request
- Encoded dengan Base64 (bukan encrypted!)
- Header: `Authorization: Basic base64(username:password)`

**Kelebihan:**

- ✅ Simple dan mudah implementasi
- ✅ Tidak butuh session/cookie

**Kekurangan:**

- ❌ Tidak aman tanpa HTTPS
- ❌ Credentials dikirim setiap request
- ❌ Tidak ada logout mechanism

#### 2. **Token-Based Authentication**

- User login → Server generate token
- Token disimpan di client (localStorage/cookie)
- Token dikirim di setiap request
- Server validate token

**Kelebihan:**

- ✅ Stateless (server tidak perlu simpan session)
- ✅ Scalable untuk microservices
- ✅ Bisa set expiration time

**Kekurangan:**

- ❌ Token bisa dicuri (XSS attack)
- ❌ Tidak bisa revoke token sebelum expired

**Popular Implementations:**

- JWT (JSON Web Tokens)
- OAuth tokens
- API Keys

#### 3. **Session-Based Authentication**

- User login → Server create session
- Session ID disimpan di cookie
- Server menyimpan session data
- Session ID dikirim otomatis setiap request

**Kelebihan:**

- ✅ Server control penuh (bisa revoke session)
- ✅ Lebih aman dari XSS (httpOnly cookie)
- ✅ Session data di server

**Kekurangan:**

- ❌ Stateful (server harus simpan session)
- ❌ Scaling challenge (session sharing)
- ❌ Memory usage di server

#### 4. **Multi-Factor Authentication (MFA)**

- Kombinasi 2+ authentication methods
- Something you know (password)
- Something you have (phone/token)
- Something you are (biometric)

**Example Flow:**

```
1. User enter username + password
2. Server send OTP ke phone
3. User enter OTP
4. If valid → Authenticated
```

---

## 🛡️ Authorization (AuthZ)

### Definisi

Authorization adalah proses menentukan apakah authenticated user memiliki permission untuk mengakses resource tertentu.

### Cara Kerja Authorization:

```
1. User sudah authenticated
2. User mencoba akses resource
3. Server cek: Apakah user punya permission?
4. If yes → Access granted
5. If no → Access denied (403 Forbidden)
```

### Authorization Models:

#### 1. **Role-Based Access Control (RBAC)**

User diberi role, role memiliki permissions.

```javascript
User → Role → Permissions

Contoh:
- Admin → Can delete users
- Editor → Can edit posts
- Viewer → Can only read
```

**Implementasi:**

```javascript
const roles = {
  admin: ["read", "write", "delete"],
  editor: ["read", "write"],
  viewer: ["read"],
};

function hasPermission(userRole, action) {
  return roles[userRole].includes(action);
}
```

#### 2. **Attribute-Based Access Control (ABAC)**

Authorization based on attributes (user, resource, environment).

**Example:**

```javascript
// User bisa edit post HANYA jika:
// - User adalah author post tersebut
// - ATAU user adalah admin
// - DAN post belum published

if (user.id === post.authorId || user.role === "admin") {
  if (!post.published) {
    allowEdit();
  }
}
```

#### 3. **Access Control List (ACL)**

Setiap resource memiliki list siapa yang boleh akses.

**Example:**

```javascript
document.acl = [
  { userId: 1, permission: "read" },
  { userId: 2, permission: "write" },
  { userId: 3, permission: "admin" },
];
```

---

## 🔑 Password Security

### Password Hashing

**JANGAN PERNAH** simpan password dalam plain text!

#### Konsep Dasar:

```
Plain Password → Hash Function → Hash (stored in DB)

Example:
"password123" → bcrypt → "$2b$10$abc...xyz"
```

#### Kenapa Hashing?

1. **One-way function** - Tidak bisa di-reverse
2. **Deterministic** - Input sama = output sama
3. **Avalanche effect** - Perubahan kecil = output sangat berbeda

#### Hash vs Encryption:

| Aspect         | Hashing   | Encryption     |
| -------------- | --------- | -------------- |
| **Reversible** | ❌ No     | ✅ Yes         |
| **Key**        | No key    | Need key       |
| **Use Case**   | Passwords | Sensitive data |
| **Function**   | One-way   | Two-way        |

### Password Hashing Algorithms:

#### 1. **bcrypt** (Recommended ⭐)

```javascript
const bcrypt = require("bcrypt");

// Hash password
const hash = await bcrypt.hash("password123", 10);
// Salt rounds: 10 (higher = slower = more secure)

// Verify password
const isValid = await bcrypt.compare("password123", hash);
```

**Kelebihan:**

- ✅ Built-in salt
- ✅ Adaptive (bisa increase rounds)
- ✅ Industry standard

#### 2. **argon2** (Most Secure ⭐⭐⭐)

```javascript
const argon2 = require("argon2");

// Hash password
const hash = await argon2.hash("password123");

// Verify password
const isValid = await argon2.verify(hash, "password123");
```

**Kelebihan:**

- ✅ Winner of Password Hashing Competition
- ✅ Resistant to GPU attacks
- ✅ Memory-hard algorithm

#### 3. **scrypt** (Good Alternative)

```javascript
const crypto = require("crypto");

// Hash password
const hash = crypto.scryptSync("password123", "salt", 64);
```

### ❌ JANGAN GUNAKAN:

- MD5 (broken)
- SHA-1 (broken)
- SHA-256 without salt (vulnerable to rainbow tables)
- Plain SHA-256 (too fast, not designed for passwords)

---

## 🔒 Common Security Concepts

### 1. **Salt**

Random data yang ditambahkan ke password sebelum hashing.

**Tanpa Salt:**

```
password123 → hash1
password123 → hash1 (sama!)
```

**Dengan Salt:**

```
password123 + salt1 → hash1
password123 + salt2 → hash2 (berbeda!)
```

**Keuntungan:**

- Mencegah rainbow table attacks
- Dua user dengan password sama memiliki hash berbeda

### 2. **Pepper**

Secret key yang ditambahkan ke password (disimpan di server, bukan DB).

```javascript
const pepperedPassword = password + SECRET_PEPPER;
const hash = await bcrypt.hash(pepperedPassword, 10);
```

### 3. **Rate Limiting**

Membatasi jumlah login attempts untuk mencegah brute force.

```javascript
const attempts = {};

function checkRateLimit(ip) {
  if (!attempts[ip]) {
    attempts[ip] = { count: 0, resetTime: Date.now() + 60000 };
  }

  if (Date.now() > attempts[ip].resetTime) {
    attempts[ip] = { count: 0, resetTime: Date.now() + 60000 };
  }

  attempts[ip].count++;

  if (attempts[ip].count > 5) {
    throw new Error("Too many login attempts");
  }
}
```

### 4. **Account Lockout**

Lock account setelah X failed attempts.

```javascript
if (user.failedAttempts >= 5) {
  if (Date.now() - user.lockedUntil < 900000) {
    // 15 minutes
    throw new Error("Account locked");
  }
}
```

---

## 🎯 Authentication Flow

### Registration Flow:

```
1. User submit: username, email, password
2. Server validate input
3. Server hash password with bcrypt/argon2
4. Server save user to database (with hashed password)
5. Server send verification email (optional)
6. Return success response
```

### Login Flow:

```
1. User submit: username/email + password
2. Server find user in database
3. Server compare password with hash (bcrypt.compare)
4. If valid:
   - Generate token/session
   - Return token to client
5. If invalid:
   - Increment failed attempts
   - Return error
```

### Authenticated Request Flow:

```
1. Client send request with token/session
2. Server validate token/session
3. If valid:
   - Extract user info from token
   - Process request
   - Check authorization (if needed)
   - Return response
4. If invalid:
   - Return 401 Unauthorized
```

---

## 📋 Best Practices

### Password Requirements:

```javascript
// Good password policy
const passwordRequirements = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSpecialChars: true,
  disallowCommon: true, // Block "password123", etc.
};

function validatePassword(password) {
  if (password.length < 8) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[a-z]/.test(password)) return false;
  if (!/[0-9]/.test(password)) return false;
  if (!/[!@#$%^&*]/.test(password)) return false;
  return true;
}
```

### Security Headers:

```javascript
// Express middleware
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Strict-Transport-Security", "max-age=31536000");
  next();
});
```

### Input Validation:

```javascript
// ALWAYS validate and sanitize input
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function sanitizeInput(input) {
  // Remove dangerous characters
  return input.replace(/[<>'"]/g, "");
}
```

---

## ⚠️ Common Vulnerabilities

### 1. **SQL Injection**

```javascript
// ❌ BAD - Vulnerable
const query = `SELECT * FROM users WHERE username = '${username}'`;

// ✅ GOOD - Use parameterized queries
const query = "SELECT * FROM users WHERE username = ?";
db.query(query, [username]);
```

### 2. **XSS (Cross-Site Scripting)**

```javascript
// ❌ BAD - Vulnerable
res.send(`<h1>Hello ${username}</h1>`);

// ✅ GOOD - Escape HTML
const escapeHtml = (str) => {
  return str.replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[char];
  });
};
```

### 3. **CSRF (Cross-Site Request Forgery)**

```javascript
// Use CSRF tokens
const csrf = require("csurf");
app.use(csrf({ cookie: true }));
```

---

## 📝 Summary

### Key Concepts:

1. ✅ **Authentication** = Verify WHO (identity)
2. ✅ **Authorization** = Verify WHAT (permissions)
3. ✅ **Never store plain passwords** - Always hash
4. ✅ **Use bcrypt or argon2** for password hashing
5. ✅ **Implement rate limiting** untuk prevent brute force
6. ✅ **Use HTTPS** untuk encrypt data in transit
7. ✅ **Validate & sanitize** all user input
8. ✅ **Follow principle of least privilege**

### Authentication Methods:

- Token-based (JWT) - Stateless, scalable
- Session-based - Stateful, more control
- OAuth2 - Third-party authentication
- MFA - Extra security layer

### Security Checklist:

- [ ] Hash passwords with bcrypt/argon2
- [ ] Use HTTPS in production
- [ ] Implement rate limiting
- [ ] Add security headers
- [ ] Validate all input
- [ ] Use parameterized queries
- [ ] Implement CSRF protection
- [ ] Use httpOnly cookies for sessions
- [ ] Set proper CORS policies
- [ ] Regular security audits

---

**Next Step:** Lihat implementasi lengkap di `01-auth-examples.js`!
