# 📚 Variables dan Data Types dalam JavaScript

## 🎯 Tujuan Pembelajaran

Setelah mempelajari materi ini, Anda akan memahami:

- Cara mendeklarasikan variabel di JavaScript
- Perbedaan `var`, `let`, dan `const`
- Semua tipe data yang ada di JavaScript
- Cara melakukan type conversion dan type checking

---

## 📖 Penjelasan Fundamental

### Apa itu Variable?

**Variable** adalah wadah/container untuk menyimpan data dalam program. Bayangkan seperti kotak dengan label yang berisi sesuatu di dalamnya.

**Analogi:** Seperti lemari pakaian Anda. Setiap laci adalah variabel yang menyimpan jenis pakaian berbeda (kaos, celana, dll).

### Apa itu Data Type?

**Data Type** adalah jenis/klasifikasi data yang menentukan:

- Operasi apa yang bisa dilakukan pada data
- Berapa banyak memori yang dibutuhkan
- Cara data disimpan

---

## 🔑 Deklarasi Variabel

### 1. `var` (Old Way - Hindari!)

```javascript
var nama = "John";
```

**Karakteristik:**

- Function-scoped (tidak block-scoped)
- Bisa di-redeclare
- Bisa di-reassign
- Hoisting (dipindahkan ke atas scope)

### 2. `let` (Modern Way - Recommended)

```javascript
let umur = 25;
```

**Karakteristik:**

- Block-scoped
- Tidak bisa di-redeclare dalam scope yang sama
- Bisa di-reassign
- Temporal Dead Zone (TDZ)

### 3. `const` (Modern Way - Recommended untuk nilai tetap)

```javascript
const PI = 3.14159;
```

**Karakteristik:**

- Block-scoped
- Tidak bisa di-redeclare
- Tidak bisa di-reassign
- Harus diinisialisasi saat deklarasi

---

## 📊 Tipe Data Primitif

### 1. **String** (Teks)

Menyimpan teks/karakter.

```javascript
let nama = "John Doe";
let alamat = "Jakarta";
let greeting = `Hello, ${nama}!`; // Template literal
```

**Karakteristik:**

- Dibungkus dengan `"..."`, `'...'`, atau `` `...` ``
- Immutable (tidak bisa diubah langsung)

### 2. **Number** (Angka)

Menyimpan angka (integer atau float).

```javascript
let umur = 25; // Integer
let tinggi = 175.5; // Float
let negatif = -10; // Negatif
let infinity = Infinity; // Infinity
let notANumber = NaN; // Not a Number
```

**Karakteristik:**

- Hanya ada satu tipe number (tidak ada int, float terpisah)
- Range: -(2^53 - 1) hingga (2^53 - 1)

### 3. **Boolean** (True/False)

Menyimpan nilai kebenaran.

```javascript
let isLoggedIn = true;
let hasPermission = false;
```

**Karakteristik:**

- Hanya 2 nilai: `true` atau `false`
- Hasil dari operasi perbandingan

### 4. **Undefined**

Variabel yang sudah dideklarasikan tapi belum diberi nilai.

```javascript
let x;
console.log(x); // undefined
```

### 5. **Null**

Nilai kosong yang disengaja/eksplisit.

```javascript
let user = null; // Tidak ada user
```

**Perbedaan dengan Undefined:**

- `undefined`: Belum diberi nilai (otomatis)
- `null`: Sengaja dikosongkan (manual)

### 6. **Symbol** (ES6)

Identifier unik yang immutable.

```javascript
let sym1 = Symbol("description");
let sym2 = Symbol("description");
console.log(sym1 === sym2); // false (selalu unik)
```

### 7. **BigInt** (ES2020)

Untuk angka yang sangat besar.

```javascript
let bigNumber = 9007199254740991n;
let anotherBig = BigInt("9007199254740991");
```

---

## 📦 Tipe Data Non-Primitif (Reference Types)

### 1. **Object**

Kumpulan pasangan key-value.

```javascript
let user = {
  nama: "John",
  umur: 25,
  email: "john@example.com",
};
```

### 2. **Array**

Kumpulan data terurut (indexed).

```javascript
let colors = ["red", "green", "blue"];
let numbers = [1, 2, 3, 4, 5];
let mixed = [1, "text", true, null];
```

### 3. **Function**

Blok kode yang bisa dipanggil.

```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```

---

## 🔄 Type Conversion (Konversi Tipe)

### 1. **String Conversion**

```javascript
let num = 123;
let str = String(num); // "123"
let str2 = num.toString(); // "123"
let str3 = num + ""; // "123" (implicit)
```

### 2. **Number Conversion**

```javascript
let str = "123";
let num = Number(str); // 123
let num2 = parseInt(str); // 123 (integer)
let num3 = parseFloat("3.14"); // 3.14 (float)
let num4 = +str; // 123 (implicit)
```

### 3. **Boolean Conversion**

```javascript
Boolean(1); // true
Boolean(0); // false
Boolean(""); // false
Boolean("text"); // true
Boolean(null); // false
Boolean(undefined); // false
```

**Falsy Values:** `0`, `""`, `null`, `undefined`, `NaN`, `false`
**Truthy Values:** Semua nilai selain falsy

---

## 🔍 Type Checking

### 1. **typeof Operator**

```javascript
typeof "hello"; // "string"
typeof 42; // "number"
typeof true; // "boolean"
typeof undefined; // "undefined"
typeof null; // "object" (ini bug historis!)
typeof {}; // "object"
typeof []; // "object"
typeof function () {}; // "function"
```

### 2. **instanceof Operator**

```javascript
[] instanceof Array           // true
{} instanceof Object          // true
new Date() instanceof Date    // true
```

### 3. **Array.isArray()**

```javascript
Array.isArray([]); // true
Array.isArray({}); // false
```

---

## 🎓 Syntax Penting yang Harus Dikuasai

| Syntax                         | Kegunaan                            | Contoh                |
| ------------------------------ | ----------------------------------- | --------------------- |
| `let variableName = value;`    | Deklarasi variabel yang bisa diubah | `let age = 25;`       |
| `const CONSTANT_NAME = value;` | Deklarasi konstanta                 | `const PI = 3.14;`    |
| `typeof value`                 | Cek tipe data                       | `typeof 42`           |
| `String(value)`                | Konversi ke string                  | `String(123)`         |
| `Number(value)`                | Konversi ke number                  | `Number("123")`       |
| `Boolean(value)`               | Konversi ke boolean                 | `Boolean(1)`          |
| `parseInt(string)`             | Parse string ke integer             | `parseInt("42")`      |
| `parseFloat(string)`           | Parse string ke float               | `parseFloat("3.14")`  |
| `` `${variable}` ``            | Template literal (interpolasi)      | `` `Hello ${name}` `` |

---

## 💡 Best Practices

1. **Gunakan `const` sebisa mungkin** - Untuk nilai yang tidak berubah
2. **Gunakan `let` untuk nilai yang berubah** - Hindari `var`
3. **Nama variabel harus deskriptif** - `userName` lebih baik dari `x`
4. **Gunakan camelCase** - `firstName`, bukan `first_name`
5. **Konstanta gunakan UPPER_CASE** - `const MAX_USERS = 100`
6. **Selalu inisialisasi variabel** - Jangan biarkan `undefined`

---

## 📝 Contoh Kasus Nyata

**Analogi Toko Online:**

```javascript
// Informasi produk
const productName = "Laptop Gaming"; // String - nama produk
let stock = 50; // Number - stok barang
let price = 15000000; // Number - harga
let isAvailable = stock > 0; // Boolean - tersedia atau tidak
let discount = null; // Null - belum ada diskon
let category; // Undefined - kategori belum ditentukan

// Perhitungan
let totalPrice = price - (discount || 0);
let priceString = `Rp ${totalPrice.toLocaleString("id-ID")}`;
```

---

## ❓ Pertanyaan Umum (FAQ)

**Q: Kapan pakai `let` dan kapan pakai `const`?**
A: Gunakan `const` untuk nilai yang tidak berubah (default). Gunakan `let` hanya ketika nilai akan berubah.

**Q: Kenapa `typeof null` mengembalikan "object"?**
A: Ini adalah bug historis di JavaScript yang tidak bisa diperbaiki karena akan merusak banyak kode yang sudah ada.

**Q: Apa bedanya `==` dan `===`?**
A: `==` membandingkan nilai (dengan type coercion), `===` membandingkan nilai dan tipe (strict).

---

## 🔗 Lihat Juga

- [Functions dan Scope](../1.1-JavaScript-Fundamentals/02-Functions-and-Scope.md)
- [Object-Oriented Programming](../1.1-JavaScript-Fundamentals/03-OOP.md)
- [Async Programming](../1.1-JavaScript-Fundamentals/04-Async-Programming.md)

---

## 📚 Referensi

- [MDN Web Docs - Variables](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types)
- [JavaScript.info - Data Types](https://javascript.info/types)
