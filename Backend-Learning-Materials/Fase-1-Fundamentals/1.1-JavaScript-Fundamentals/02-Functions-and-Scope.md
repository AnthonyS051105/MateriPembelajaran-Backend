# 📚 Functions dan Scope dalam JavaScript

## 🎯 Tujuan Pembelajaran

Setelah mempelajari materi ini, Anda akan memahami:

- Cara membuat dan menggunakan function
- Perbedaan function declaration, expression, dan arrow function
- Konsep scope dan closure
- Parameter, argument, dan return value
- Higher-order functions dan callback

---

## 📖 Penjelasan Fundamental

### Apa itu Function?

**Function** adalah blok kode yang dapat digunakan kembali (reusable) untuk melakukan tugas tertentu.

**Analogi:** Function seperti resep masakan. Anda menulis resep sekali, tapi bisa digunakan berkali-kali untuk membuat makanan yang sama.

**Keuntungan Function:**

1. **Reusability** - Kode bisa digunakan berkali-kali
2. **Modularity** - Memecah program besar jadi bagian kecil
3. **Maintainability** - Mudah di-update dan di-debug
4. **Abstraction** - Menyembunyikan kompleksitas

---

## 🔧 Cara Membuat Function

### 1. Function Declaration (Deklarasi Function)

Cara tradisional dan paling umum.

```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```

**Karakteristik:**

- Hoisting: Bisa dipanggil sebelum dideklarasikan
- Memiliki `name` property
- Bisa digunakan sebagai constructor

### 2. Function Expression (Ekspresi Function)

Function disimpan dalam variabel.

```javascript
const greet = function (name) {
  return `Hello, ${name}!`;
};
```

**Karakteristik:**

- Tidak di-hoist
- Bisa anonymous (tanpa nama)
- Tidak bisa digunakan sebagai constructor

### 3. Arrow Function (ES6) - ⭐ Recommended

Sintaks modern yang lebih ringkas.

```javascript
const greet = (name) => {
  return `Hello, ${name}!`;
};

// Atau lebih ringkas (implicit return):
const greet = (name) => `Hello, ${name}!`;
```

**Karakteristik:**

- Sintaks lebih pendek
- Tidak memiliki `this` binding sendiri
- Tidak bisa digunakan sebagai constructor
- Implicit return untuk single expression

**Kapan menggunakan Arrow Function:**

- Untuk function sederhana
- Sebagai callback function
- Ketika tidak butuh `this` binding

---

## 📊 Komponen Function

### 1. **Parameter** vs **Argument**

```javascript
function add(a, b) {
  // a dan b adalah PARAMETER
  return a + b;
}

let result = add(5, 3); // 5 dan 3 adalah ARGUMENT
```

**Parameter:** Variabel yang didefinisikan dalam function
**Argument:** Nilai yang dikirim saat memanggil function

### 2. **Return Statement**

Mengembalikan nilai dari function.

```javascript
function multiply(a, b) {
  return a * b; // Mengembalikan hasil perkalian
  console.log("Ini tidak akan dieksekusi"); // Kode setelah return diabaikan
}
```

**Penting:**

- Function tanpa `return` mengembalikan `undefined`
- Kode setelah `return` tidak akan dieksekusi
- Bisa return value apapun (number, string, object, dll)

### 3. **Default Parameters** (ES6)

Memberikan nilai default jika argument tidak diberikan.

```javascript
function greet(name = "Guest") {
  return `Hello, ${name}!`;
}

console.log(greet()); // "Hello, Guest!"
console.log(greet("John")); // "Hello, John!"
```

### 4. **Rest Parameters** (ES6)

Menerima jumlah argument tidak terbatas sebagai array.

```javascript
function sum(...numbers) {
  // ...numbers adalah rest parameter
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3)); // 6
console.log(sum(1, 2, 3, 4, 5)); // 15
```

---

## 🌍 Scope (Ruang Lingkup Variabel)

### Apa itu Scope?

**Scope** menentukan di mana variabel bisa diakses dalam kode.

**Analogi:** Scope seperti ruangan di rumah. Barang di kamar tidur tidak bisa diakses dari dapur, kecuali Anda membawanya keluar.

### 1. **Global Scope**

Variabel yang dideklarasikan di luar function. Bisa diakses dari mana saja.

```javascript
let globalVar = "Saya global";

function test() {
  console.log(globalVar); // ✅ Bisa diakses
}

console.log(globalVar); // ✅ Bisa diakses
```

### 2. **Function Scope**

Variabel yang dideklarasikan di dalam function. Hanya bisa diakses di dalam function tersebut.

```javascript
function test() {
  let functionVar = "Saya function scope";
  console.log(functionVar); // ✅ Bisa diakses
}

console.log(functionVar); // ❌ ReferenceError!
```

### 3. **Block Scope** (let & const)

Variabel yang dideklarasikan dengan `let` atau `const` di dalam block `{}`.

```javascript
if (true) {
  let blockVar = "Saya block scope";
  console.log(blockVar); // ✅ Bisa diakses
}

console.log(blockVar); // ❌ ReferenceError!
```

### 4. **Lexical Scope (Static Scope)**

Function bisa mengakses variabel dari parent scope-nya.

```javascript
let outer = "Outer variable";

function outerFunction() {
  let middle = "Middle variable";

  function innerFunction() {
    let inner = "Inner variable";
    console.log(inner); // ✅ Bisa akses inner
    console.log(middle); // ✅ Bisa akses middle (parent)
    console.log(outer); // ✅ Bisa akses outer (grandparent)
  }

  innerFunction();
}
```

---

## 🔒 Closure

### Apa itu Closure?

**Closure** adalah function yang dapat mengakses variabel dari parent scope-nya, bahkan setelah parent function selesai dieksekusi.

**Analogi:** Closure seperti tas punggung yang dibawa function. Meskipun sudah keluar dari parent function, function tetap membawa variabel parent dalam "tas"-nya.

```javascript
function createCounter() {
  let count = 0; // Private variable

  return function () {
    count++;
    return count;
  };
}

let counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

**Kegunaan Closure:**

1. **Data Privacy** - Membuat private variables
2. **Factory Functions** - Membuat function dengan konfigurasi
3. **Callbacks** - Menyimpan state dalam async operations

---

## 🎯 Higher-Order Functions

### Apa itu Higher-Order Function?

Function yang menerima function lain sebagai parameter ATAU mengembalikan function.

### 1. **Function sebagai Argument (Callback)**

```javascript
function processArray(arr, callback) {
  let result = [];
  for (let item of arr) {
    result.push(callback(item));
  }
  return result;
}

let numbers = [1, 2, 3, 4];
let doubled = processArray(numbers, (num) => num * 2);
console.log(doubled); // [2, 4, 6, 8]
```

### 2. **Function yang Mengembalikan Function**

```javascript
function multiply(factor) {
  return function (number) {
    return number * factor;
  };
}

let double = multiply(2);
let triple = multiply(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

---

## 🔄 Built-in Array Methods (HOF)

### 1. **forEach()** - Iterasi array

```javascript
let numbers = [1, 2, 3];
numbers.forEach((num, index) => {
  console.log(`Index ${index}: ${num}`);
});
```

### 2. **map()** - Transform array

```javascript
let numbers = [1, 2, 3];
let doubled = numbers.map((num) => num * 2);
// [2, 4, 6]
```

### 3. **filter()** - Filter array

```javascript
let numbers = [1, 2, 3, 4, 5];
let evens = numbers.filter((num) => num % 2 === 0);
// [2, 4]
```

### 4. **reduce()** - Reduce array to single value

```javascript
let numbers = [1, 2, 3, 4];
let sum = numbers.reduce((acc, num) => acc + num, 0);
// 10
```

### 5. **find()** - Cari element pertama

```javascript
let numbers = [1, 2, 3, 4, 5];
let found = numbers.find((num) => num > 3);
// 4
```

### 6. **some()** - Cek apakah ada yang memenuhi kondisi

```javascript
let numbers = [1, 2, 3];
let hasEven = numbers.some((num) => num % 2 === 0);
// true
```

### 7. **every()** - Cek apakah semua memenuhi kondisi

```javascript
let numbers = [2, 4, 6];
let allEven = numbers.every((num) => num % 2 === 0);
// true
```

---

## 🎓 Syntax Penting yang Harus Dikuasai

| Syntax                       | Kegunaan             | Contoh                            |
| ---------------------------- | -------------------- | --------------------------------- |
| `function name() {}`         | Function declaration | `function greet() {}`             |
| `const name = function() {}` | Function expression  | `const greet = function() {}`     |
| `const name = () => {}`      | Arrow function       | `const greet = () => {}`          |
| `return value;`              | Return nilai         | `return 42;`                      |
| `param = defaultValue`       | Default parameter    | `function(x = 0) {}`              |
| `...args`                    | Rest parameters      | `function(...args) {}`            |
| `array.map(fn)`              | Transform array      | `[1,2].map(x => x*2)`             |
| `array.filter(fn)`           | Filter array         | `[1,2,3].filter(x => x>1)`        |
| `array.reduce(fn, initial)`  | Reduce array         | `[1,2,3].reduce((a,b) => a+b, 0)` |

---

## 💡 Best Practices

1. **Gunakan Arrow Function untuk callback sederhana**

   ```javascript
   // ✅ Good
   numbers.map((n) => n * 2);

   // ❌ Terlalu verbose
   numbers.map(function (n) {
     return n * 2;
   });
   ```

2. **Satu Function, Satu Tugas (Single Responsibility)**

   ```javascript
   // ✅ Good
   function validateEmail(email) {
     /* ... */
   }
   function sendEmail(email) {
     /* ... */
   }

   // ❌ Bad
   function validateAndSendEmail(email) {
     /* ... */
   }
   ```

3. **Gunakan Nama Function yang Deskriptif**

   ```javascript
   // ✅ Good
   function calculateTotalPrice(items) {
     /* ... */
   }

   // ❌ Bad
   function calc(x) {
     /* ... */
   }
   ```

4. **Hindari Side Effects**

   ```javascript
   // ✅ Good - Pure function
   function add(a, b) {
     return a + b;
   }

   // ❌ Bad - Side effect
   let total = 0;
   function add(x) {
     total += x; // Mengubah variabel luar
   }
   ```

5. **Return Early untuk Validasi**

   ```javascript
   // ✅ Good
   function processUser(user) {
     if (!user) return;
     if (!user.email) return;
     // Proses user...
   }

   // ❌ Bad
   function processUser(user) {
     if (user && user.email) {
       // Nested code...
     }
   }
   ```

---

## 📝 Contoh Kasus Nyata: Sistem E-Commerce

```javascript
// Validasi email
const isValidEmail = (email) => {
  return email.includes("@") && email.includes(".");
};

// Hitung diskon
const calculateDiscount = (price, discountPercent = 0) => {
  return price - (price * discountPercent) / 100;
};

// Filter produk berdasarkan harga
const filterByPrice = (products, maxPrice) => {
  return products.filter((product) => product.price <= maxPrice);
};

// Hitung total harga
const calculateTotal = (cartItems) => {
  return cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
};
```

---

## ❓ Pertanyaan Umum (FAQ)

**Q: Kapan menggunakan function declaration vs arrow function?**
A: Gunakan arrow function untuk callback dan function sederhana. Gunakan function declaration untuk function kompleks yang butuh `this` binding.

**Q: Apa perbedaan parameter dan argument?**
A: Parameter adalah variabel dalam definisi function. Argument adalah nilai yang dikirim saat memanggil function.

**Q: Kenapa closure penting?**
A: Closure memungkinkan data privacy dan factory pattern, yang sangat berguna untuk membuat module dan private variables.

---

## 🔗 Lihat Juga

- [Variables dan Data Types](../1.1-JavaScript-Fundamentals/01-Variables-and-Data-Types.md)
- [Object-Oriented Programming](../1.1-JavaScript-Fundamentals/03-OOP.md)
- [Async Programming](../1.1-JavaScript-Fundamentals/04-Async-Programming.md)

---

## 📚 Referensi

- [MDN Web Docs - Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
- [JavaScript.info - Functions](https://javascript.info/function-basics)
