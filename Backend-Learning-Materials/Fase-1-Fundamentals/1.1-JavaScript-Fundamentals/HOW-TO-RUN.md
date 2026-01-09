# 🚀 Cara Menjalankan Contoh Kode

## 📋 Prerequisites

Pastikan Anda sudah menginstall:

- **Node.js** (v18 atau lebih baru)
  - Download: https://nodejs.org/
  - Cek versi: `node --version`

---

## ▶️ Menjalankan File JavaScript

### Cara 1: Menggunakan Node.js (Terminal)

1. **Buka Terminal**

   - Linux/Mac: Buka Terminal
   - Windows: Buka Command Prompt atau PowerShell

2. **Navigate ke folder file**

   ```bash
   cd Backend-Learning-Materials/Fase-1-Fundamentals/1.1-JavaScript-Fundamentals/
   ```

3. **Jalankan file**
   ```bash
   node 01-variables-examples.js
   ```

### Cara 2: Menggunakan VS Code

1. **Buka file** yang ingin dijalankan
2. **Klik kanan** di editor
3. **Pilih "Run Code"** (jika sudah install extension Code Runner)
4. Atau tekan `Ctrl+Alt+N` (Windows/Linux) atau `Cmd+Option+N` (Mac)

### Cara 3: Menggunakan Browser Console

1. **Buka browser** (Chrome/Firefox)
2. **Tekan F12** untuk membuka DevTools
3. **Pilih tab Console**
4. **Copy-paste** kode yang ingin dijalankan
5. **Tekan Enter**

---

## 📂 Daftar File dan Cara Menjalankannya

### Fase 1.1 - JavaScript Fundamentals

#### 1. Variables dan Data Types

```bash
node 01-variables-examples.js
```

**Apa yang akan Anda lihat:**

- Contoh semua tipe data (string, number, boolean, dll)
- Operasi pada setiap tipe data
- Type conversion dan type checking
- Contoh kasus nyata: Sistem toko online

**Durasi:** ~1 menit

---

#### 2. Functions dan Scope

```bash
node 02-functions-examples.js
```

**Apa yang akan Anda lihat:**

- Function declaration, expression, arrow function
- Parameter, argument, default parameters
- Scope: global, function, block, lexical
- Closure examples
- Higher-order functions
- Array methods: map, filter, reduce, dll
- Contoh kasus nyata: E-commerce functions

**Durasi:** ~2 menit

---

#### 3. Object-Oriented Programming (OOP)

```bash
node 03-oop-examples.js
```

**Apa yang akan Anda lihat:**

- Object literal, constructor function, ES6 class
- Inheritance dengan extends dan super
- Encapsulation dengan private fields (#)
- Getters dan Setters
- Static methods dan properties
- `this` keyword dan binding
- Contoh lengkap: E-commerce system dengan OOP

**Durasi:** ~2 menit

---

#### 4. Asynchronous Programming

```bash
node 04-async-examples.js
```

**Apa yang akan Anda lihat:**

- Synchronous vs Asynchronous execution
- Callback functions dan callback hell
- Promises (then, catch, finally)
- Promise chaining
- Async/Await syntax
- Sequential vs Parallel execution
- Promise utility methods (all, allSettled, race, any)
- Contoh real-world: E-commerce API calls
- Advanced patterns: async generator, debounce, queue

**Durasi:** ~30 detik (banyak async operations dengan delay)

⚠️ **Catatan:** File ini menggunakan banyak `setTimeout()`, jadi output akan muncul bertahap dalam 30 detik. Tunggu sampai melihat "SELESAI" di akhir.

---

## 🧪 Eksperimen dengan Kode

### Tips untuk Belajar Lebih Efektif:

1. **Jalankan file tanpa modifikasi** terlebih dahulu

   - Lihat output dan pahami hasilnya

2. **Modifikasi nilai-nilai**

   - Ubah variabel, parameter, atau nilai
   - Lihat bagaimana output berubah

3. **Tambahkan console.log()**

   - Tambahkan di berbagai bagian kode
   - Lihat alur eksekusi program

4. **Buat variasi sendiri**

   - Buat contoh kasus baru
   - Implementasikan konsep yang sama dengan cara berbeda

5. **Sengaja buat error**
   - Lihat error message
   - Pelajari cara debug

### Contoh Eksperimen:

**File: 01-variables-examples.js**

```javascript
// BEFORE:
let productName = "Laptop Gaming ASUS";
let price = 15000000;

// EXPERIMENT:
let productName = "MacBook Pro M3";
let price = 25000000;
// Lihat bagaimana perhitungan berubah
```

**File: 02-functions-examples.js**

```javascript
// BEFORE:
const calculateDiscount = (price, discountPercent = 0) => {
  return price - (price * discountPercent) / 100;
};

// EXPERIMENT:
// Ubah default discount
const calculateDiscount = (price, discountPercent = 10) => {
  return price - (price * discountPercent) / 100;
};
// Atau tambah validasi
```

**File: 03-oop-examples.js**

```javascript
// EXPERIMENT: Buat class baru
class Book extends BaseProduct {
  constructor(id, name, price, stock, author) {
    super(id, name, price, stock);
    this.author = author;
  }

  toString() {
    return `"${this.name}" by ${this.author}`;
  }
}

const book = new Book("B001", "Clean Code", 350000, 20, "Robert Martin");
console.log(book.toString());
```

---

## 🐛 Troubleshooting

### Error: "node: command not found"

**Solusi:**

- Install Node.js dari https://nodejs.org/
- Restart terminal setelah install

### Error: "Cannot find module"

**Solusi:**

- Pastikan Anda berada di folder yang benar
- Gunakan `pwd` (Linux/Mac) atau `cd` (Windows) untuk cek lokasi

### Error: "SyntaxError: Unexpected token"

**Solusi:**

- Pastikan menggunakan Node.js v14+ untuk ES6+ features
- Update Node.js ke versi terbaru

### Output tidak lengkap (file async)

**Solusi:**

- Tunggu ~30 detik untuk semua async operations selesai
- Cari output "SELESAI" di akhir

---

## 📝 Latihan Mandiri

Setelah menjalankan semua file, coba buat file sendiri:

### Latihan 1: Calculator App

```bash
# Buat file baru
touch calculator.js

# Edit file dan buat calculator dengan:
# - Function add, subtract, multiply, divide
# - Error handling untuk divide by zero
# - Test dengan berbagai input
```

### Latihan 2: Todo List

```bash
# Buat file baru
touch todo-list.js

# Buat todo list dengan:
# - Class TodoList dengan methods: add, remove, complete, list
# - Array untuk menyimpan todos
# - Test semua functionality
```

### Latihan 3: Async API Simulator

```bash
# Buat file baru
touch api-simulator.js

# Simulasi API calls dengan:
# - Function yang return Promises
# - Async/await untuk call API
# - Error handling
# - Parallel execution
```

---

## 🎯 Next Steps

Setelah comfortable dengan JavaScript Fundamentals:

1. **Lanjut ke Fase 1.2** - Command Line & Git
2. **Lanjut ke Fase 1.3** - Web Fundamentals (HTTP, REST API)
3. **Mulai build project** - Todo API, Blog API, dll

---

## 💡 Tips Debugging

### 1. Gunakan console.log() strategis

```javascript
console.log("=== START ===");
console.log("Variable x:", x);
console.log("Type of x:", typeof x);
console.log("=== END ===");
```

### 2. Gunakan console.table() untuk array/object

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" },
];
console.table(users); // Tampilan table di console
```

### 3. Gunakan debugger keyword

```javascript
function calculate(a, b) {
  debugger; // Program akan pause di sini saat run dengan --inspect
  return a + b;
}
```

### 4. Run dengan Node.js inspector

```bash
node --inspect-brk 01-variables-examples.js
# Buka chrome://inspect di Chrome
```

---

## 📚 Resources

- **Node.js Documentation**: https://nodejs.org/docs/
- **MDN JavaScript Guide**: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
- **JavaScript.info**: https://javascript.info/

---

**Selamat belajar dan coding! 🚀**
