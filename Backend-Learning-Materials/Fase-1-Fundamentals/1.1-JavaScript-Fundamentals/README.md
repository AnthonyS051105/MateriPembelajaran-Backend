# 📚 Fase 1.1: JavaScript Fundamentals - Index

## 🎯 Overview

Fase ini mencakup semua fundamental JavaScript yang Anda butuhkan untuk backend development dengan Node.js. Setiap topik dilengkapi dengan:

- 📄 File markdown berisi teori lengkap
- 💻 File JavaScript berisi contoh kode lengkap dengan komentar detail

**Durasi:** 3-4 minggu (20-30 jam)

---

## 📚 Topik yang Dibahas

### 1️⃣ Variables dan Data Types

**File:**

- `01-Variables-and-Data-Types.md` - Teori lengkap
- `01-variables-examples.js` - Contoh kode

**Apa yang Anda Pelajari:**

- ✅ Deklarasi variabel: `var`, `let`, `const`
- ✅ Tipe data primitif: string, number, boolean, undefined, null, symbol, bigint
- ✅ Tipe data non-primitif: object, array, function
- ✅ Type conversion dan type checking
- ✅ Best practices dalam naming dan scoping

**Konsep Penting:**

- Block scope vs function scope
- Immutability dengan `const`
- Type coercion dan strict equality
- Falsy dan truthy values

**Durasi:** 4-6 jam

---

### 2️⃣ Functions dan Scope

**File:**

- `02-Functions-and-Scope.md` - Teori lengkap
- `02-functions-examples.js` - Contoh kode

**Apa yang Anda Pelajari:**

- ✅ Function declaration, expression, dan arrow function
- ✅ Parameter, argument, default parameters, rest parameters
- ✅ Return statement dan implicit return
- ✅ Scope: global, function, block, lexical
- ✅ Closure dan aplikasinya
- ✅ Higher-order functions dan callbacks
- ✅ Array methods: map, filter, reduce, find, some, every

**Konsep Penting:**

- Closure untuk data privacy
- Pure functions vs impure functions
- Function composition
- Callback hell dan solusinya

**Durasi:** 6-8 jam

---

### 3️⃣ Object-Oriented Programming (OOP)

**File:**

- `03-OOP.md` - Teori lengkap
- `03-oop-examples.js` - Contoh kode

**Apa yang Anda Pelajari:**

- ✅ 4 Pilar OOP: Encapsulation, Inheritance, Polymorphism, Abstraction
- ✅ ES6 Classes dan constructors
- ✅ Inheritance dengan `extends` dan `super`
- ✅ Private fields dengan `#`
- ✅ Getters dan setters
- ✅ Static methods dan properties
- ✅ `this` keyword dan binding

**Konsep Penting:**

- Composition over inheritance
- Prototype dan prototype chain
- Method overriding
- Factory pattern dengan static methods

**Durasi:** 6-8 jam

---

### 4️⃣ Asynchronous Programming

**File:**

- `04-Async-Programming.md` - Teori lengkap
- `04-async-examples.js` - Contoh kode

**Apa yang Anda Pelajari:**

- ✅ Synchronous vs asynchronous execution
- ✅ Callback functions dan callback hell
- ✅ Promises: then, catch, finally
- ✅ Promise chaining
- ✅ Async/await syntax (modern way)
- ✅ Error handling dalam async code
- ✅ Sequential vs parallel execution
- ✅ Promise utility methods: all, allSettled, race, any

**Konsep Penting:**

- Event loop dan non-blocking I/O
- Microtask queue vs macrotask queue
- Race conditions
- Async patterns: retry, debounce, throttle

**Durasi:** 6-8 jam

⚠️ **Catatan:** File async-examples.js menggunakan banyak setTimeout, tunggu ~30 detik untuk output lengkap.

---

### 5️⃣ Error Handling

**File:**

- `05-Error-Handling.md` - Teori lengkap
- `05-error-examples.js` - Contoh kode (akan dibuat)

**Apa yang Anda Pelajari:**

- ✅ Jenis-jenis error: SyntaxError, TypeError, ReferenceError, RangeError
- ✅ Try-catch-finally statement
- ✅ Throwing errors dengan `throw`
- ✅ Custom error classes
- ✅ Error handling dalam async code
- ✅ Error handling patterns dan best practices

**Konsep Penting:**

- Error propagation
- Graceful degradation
- Error logging vs user-facing messages
- Error boundaries

**Durasi:** 4-6 jam

---

## 🎯 Learning Path

### Week 1: Variables & Functions

```
Day 1-2: Variables dan Data Types
Day 3-4: Functions dan Scope
Day 5:   Practice dan Review
```

### Week 2: OOP & Async

```
Day 1-2: Object-Oriented Programming
Day 3-4: Asynchronous Programming
Day 5:   Error Handling
```

### Week 3-4: Practice & Projects

```
- Build mini projects
- Code challenges
- Review dan reinforcement
```

---

## 🚀 Cara Menggunakan Materi Ini

### Step 1: Baca Teori

1. Buka file `.md` (markdown)
2. Baca dengan seksama
3. Pahami konsep dan syntax penting
4. Catat poin-poin penting

### Step 2: Pelajari Contoh Kode

1. Buka file `-examples.js`
2. Baca komentar dengan teliti
3. Jalankan kode: `node filename.js`
4. Perhatikan output

### Step 3: Eksperimen

1. Modifikasi contoh kode
2. Ubah nilai dan lihat hasilnya
3. Tambahkan console.log() untuk debugging
4. Buat variasi sendiri

### Step 4: Latihan

1. Kerjakan latihan di akhir setiap file
2. Buat project mini (lihat bagian Projects)
3. Code challenges online (LeetCode, HackerRank)

---

## 💻 Projects untuk Praktik

### Beginner Projects

#### 1. **Calculator App**

```javascript
// Features:
- Basic operations: +, -, *, /
- Error handling (divide by zero)
- Function-based design
- Input validation
```

#### 2. **Todo List**

```javascript
// Features:
- Add, remove, complete tasks
- OOP approach (TodoList class)
- Array methods (filter, map, find)
- Data persistence (later: localStorage)
```

#### 3. **User Manager**

```javascript
// Features:
- CRUD operations (Create, Read, Update, Delete)
- User class dengan validation
- Search dan filter users
- Error handling
```

#### 4. **Async Data Fetcher**

```javascript
// Features:
- Simulate API calls dengan setTimeout
- Promise-based functions
- Async/await syntax
- Error handling dan retry logic
- Parallel vs sequential execution
```

---

## 🎓 Assessment

### Self-Check Questions

**Variables & Data Types:**

- [ ] Apa perbedaan `let`, `const`, dan `var`?
- [ ] Apa itu type coercion?
- [ ] Bagaimana cara mengecek tipe data?
- [ ] Apa bedanya `null` dan `undefined`?

**Functions & Scope:**

- [ ] Apa itu closure dan kapan menggunakannya?
- [ ] Apa bedanya arrow function dan function biasa?
- [ ] Jelaskan lexical scope
- [ ] Apa itu higher-order function?

**OOP:**

- [ ] Apa 4 pilar OOP?
- [ ] Bagaimana cara membuat private field?
- [ ] Kapan menggunakan static method?
- [ ] Apa itu inheritance?

**Async Programming:**

- [ ] Apa bedanya sync dan async?
- [ ] Apa itu Promise?
- [ ] Kapan menggunakan `Promise.all()`?
- [ ] Bagaimana error handling dalam async code?

**Error Handling:**

- [ ] Kapan menggunakan try-catch?
- [ ] Bagaimana cara membuat custom error?
- [ ] Apa itu error propagation?
- [ ] Best practices error handling?

---

## 📊 Progress Tracker

```
[ ] Variables dan Data Types - Complete
    [ ] Read theory
    [ ] Run examples
    [ ] Practice exercises
    [ ] Build mini project

[ ] Functions dan Scope - Complete
    [ ] Read theory
    [ ] Run examples
    [ ] Practice exercises
    [ ] Build mini project

[ ] Object-Oriented Programming - Complete
    [ ] Read theory
    [ ] Run examples
    [ ] Practice exercises
    [ ] Build mini project

[ ] Asynchronous Programming - Complete
    [ ] Read theory
    [ ] Run examples
    [ ] Practice exercises
    [ ] Build mini project

[ ] Error Handling - Complete
    [ ] Read theory
    [ ] Run examples
    [ ] Practice exercises
    [ ] Build mini project
```

---

## 🔥 Challenge Projects

Setelah menyelesaikan semua topik, coba projects ini:

### 1. **Blog Post Manager**

```
Features:
- CRUD untuk blog posts
- Search dan filter
- Async data operations
- Input validation
- Error handling
- OOP design
```

### 2. **E-Commerce Cart System**

```
Features:
- Product class
- Shopping cart dengan methods
- Calculate total dengan discount
- Async payment simulation
- Error handling
- Data validation
```

### 3. **Task Queue System**

```
Features:
- Queue class untuk manage tasks
- Async task processing
- Concurrency control
- Error handling dan retry
- Promise-based API
```

---

## 💡 Tips Sukses

### DO's ✅

1. **Practice coding setiap hari** - Consistency is key
2. **Buat catatan sendiri** - Write in your own words
3. **Eksperimen dengan kode** - Break things and fix them
4. **Build projects** - Apply what you learn
5. **Join coding communities** - Learn from others
6. **Review regularly** - Repetition strengthens understanding

### DON'Ts ❌

1. **Jangan skip fundamentals** - They're the foundation
2. **Jangan hanya copy-paste** - Understand the code
3. **Jangan takut error** - Errors are learning opportunities
4. **Jangan stuck di tutorial** - Balance learning and building
5. **Jangan belajar terlalu cepat** - Master each concept

---

## 🔗 Next Steps

Setelah menguasai Fase 1.1:

1. **Lanjut ke Fase 1.2** - Command Line & Git
2. **Lanjut ke Fase 1.3** - Web Fundamentals (HTTP, REST API)
3. **Mulai build portfolio projects**
4. **Explore Node.js dokumentasi**

---

## 📚 Additional Resources

### Online:

- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [JavaScript.info](https://javascript.info/)
- [Eloquent JavaScript (Free Book)](https://eloquentjavascript.net/)

### Practice:

- [LeetCode](https://leetcode.com/)
- [HackerRank](https://www.hackerrank.com/)
- [Codewars](https://www.codewars.com/)
- [Exercism](https://exercism.org/)

### Videos:

- [JavaScript Crash Course - Traversy Media](https://www.youtube.com/)
- [The Net Ninja - JavaScript](https://www.youtube.com/)

---

## ✅ Completion Checklist

Anda siap lanjut ke fase berikutnya jika sudah:

- [ ] Memahami semua konsep fundamental
- [ ] Bisa menulis kode tanpa melihat contoh
- [ ] Menyelesaikan minimal 3 projects
- [ ] Comfortable dengan async programming
- [ ] Bisa handle errors dengan baik
- [ ] Score >70% di self-assessment

---

**Selamat belajar! Anda sudah mengambil langkah pertama untuk menjadi backend developer! 🚀**

---

**Last Updated:** Januari 2026
**Next Update:** Error handling examples dan additional practice projects
