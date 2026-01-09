# 📚 Object-Oriented Programming (OOP) dalam JavaScript

## 🎯 Tujuan Pembelajaran

Setelah mempelajari materi ini, Anda akan memahami:

- Konsep dasar OOP (Object, Class, Instance)
- 4 Pilar OOP: Encapsulation, Inheritance, Polymorphism, Abstraction
- Class, Constructor, dan Methods
- Prototype dan Prototype Chain
- `this` keyword dan binding
- Static methods dan properties
- Getters dan Setters

---

## 📖 Penjelasan Fundamental

### Apa itu Object-Oriented Programming (OOP)?

**OOP** adalah paradigma pemrograman yang mengorganisir kode dalam bentuk **object** yang memiliki **properties** (data) dan **methods** (fungsi).

**Analogi:** OOP seperti membuat blueprint (Class) untuk rumah. Dari satu blueprint, Anda bisa membangun banyak rumah (Object/Instance) dengan karakteristik yang sama tapi nilai berbeda.

**Keuntungan OOP:**

1. **Code Reusability** - Kode bisa digunakan kembali
2. **Modularity** - Kode terorganisir dalam unit-unit kecil
3. **Maintainability** - Mudah di-maintain dan di-update
4. **Scalability** - Mudah dikembangkan

---

## 🏛️ 4 Pilar OOP

### 1. **Encapsulation** (Enkapsulasi)

Membungkus data dan method dalam satu unit (class) dan menyembunyikan detail implementasi.

**Analogi:** Remote TV. Anda tidak perlu tahu bagaimana remote bekerja di dalam, cukup tekan tombol.

### 2. **Inheritance** (Pewarisan)

Class bisa mewarisi properties dan methods dari class lain.

**Analogi:** Anak mewarisi sifat dari orang tua. Anak punya sifat bawaan dari orang tua + sifat unik sendiri.

### 3. **Polymorphism** (Polimorfisme)

Kemampuan object berbeda untuk merespons method yang sama dengan cara berbeda.

**Analogi:** Perintah "bersuara" untuk kucing menghasilkan "meong", untuk anjing "guk guk".

### 4. **Abstraction** (Abstraksi)

Menyembunyikan kompleksitas dan hanya menampilkan fitur penting.

**Analogi:** Mobil. Anda cukup tahu stir, gas, rem. Tidak perlu tahu detail mesin di dalam.

---

## 📦 Object Basics

### 1. **Object Literal** (Cara Sederhana)

```javascript
let user = {
  name: "John",
  age: 25,
  email: "john@example.com",
  greet: function () {
    return `Hello, I'm ${this.name}`;
  },
};
```

### 2. **Constructor Function** (Old Way)

```javascript
function User(name, age, email) {
  this.name = name;
  this.age = age;
  this.email = email;
  this.greet = function () {
    return `Hello, I'm ${this.name}`;
  };
}

let user1 = new User("John", 25, "john@example.com");
```

### 3. **ES6 Class** (Modern Way - Recommended) ⭐

```javascript
class User {
  constructor(name, age, email) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  greet() {
    return `Hello, I'm ${this.name}`;
  }
}

let user1 = new User("John", 25, "john@example.com");
```

---

## 🏗️ Class dan Constructor

### Struktur Class

```javascript
class ClassName {
  // Constructor - dipanggil saat object dibuat
  constructor(param1, param2) {
    this.property1 = param1;
    this.property2 = param2;
  }

  // Instance Method - method yang dipanggil dari instance
  methodName() {
    // ...
  }

  // Static Method - method yang dipanggil dari class
  static staticMethodName() {
    // ...
  }
}
```

### Constructor

**Constructor** adalah method spesial yang otomatis dipanggil saat membuat instance baru.

```javascript
class Product {
  constructor(name, price) {
    this.name = name; // Initialize property
    this.price = price;
    this.createdAt = new Date();
  }
}

let product = new Product("Laptop", 15000000);
```

---

## 🔄 Inheritance (Pewarisan)

### Extends dan Super

```javascript
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  // Dog mewarisi dari Animal
  constructor(name, breed) {
    super(name); // Panggil constructor parent
    this.breed = breed;
  }

  speak() {
    // Override method parent
    return `${this.name} barks!`;
  }

  fetch() {
    // Method baru khusus Dog
    return `${this.name} fetches the ball`;
  }
}
```

**Keywords:**

- `extends`: Membuat class child dari parent
- `super()`: Memanggil constructor parent
- `super.methodName()`: Memanggil method parent

---

## 🔒 Encapsulation (Private Fields)

### Private Fields (ES2022) dengan `#`

```javascript
class BankAccount {
  #balance; // Private field

  constructor(initialBalance) {
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  getBalance() {
    // Public method untuk akses private field
    return this.#balance;
  }
}

let account = new BankAccount(1000);
// console.log(account.#balance);  // ❌ SyntaxError! Private field
console.log(account.getBalance()); // ✅ 1000
```

### Convention: Underscore untuk "Private" (Old Way)

```javascript
class User {
  constructor(name, password) {
    this.name = name;
    this._password = password; // Convention: _ = private
  }

  // Ini hanya convention, masih bisa diakses dari luar
}
```

---

## 🎭 Getters dan Setters

### Syntax

```javascript
class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  // Getter - akses seperti property
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  // Setter - set seperti property
  set fullName(value) {
    let parts = value.split(" ");
    this.firstName = parts[0];
    this.lastName = parts[1];
  }

  // Getter dengan validasi
  get age() {
    return this._age;
  }

  set age(value) {
    if (value < 0) {
      throw new Error("Age cannot be negative");
    }
    this._age = value;
  }
}

let person = new Person("John", "Doe");
console.log(person.fullName); // "John Doe" (getter)
person.fullName = "Jane Smith"; // Setter
```

**Kegunaan Getters/Setters:**

1. Validasi data saat set
2. Computed properties
3. Backward compatibility
4. Logging/debugging

---

## ⚡ Static Methods dan Properties

### Static Members

**Static** members milik class, bukan instance. Dipanggil dari class, bukan object.

```javascript
class MathHelper {
  static PI = 3.14159; // Static property

  static add(a, b) {
    // Static method
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }
}

// Dipanggil dari class, bukan instance
console.log(MathHelper.PI); // 3.14159
console.log(MathHelper.add(5, 3)); // 8

// Tidak bisa dipanggil dari instance
let helper = new MathHelper();
// helper.add(5, 3);  // ❌ Error!
```

**Kapan Menggunakan Static:**

1. Utility functions (tidak butuh instance data)
2. Factory methods
3. Constants
4. Counter untuk instance

---

## 🎯 `this` Keyword

### Apa itu `this`?

`this` adalah referensi ke object yang sedang mengeksekusi kode.

### Context `this` yang Berbeda:

#### 1. **Method Call**

```javascript
let user = {
  name: "John",
  greet() {
    console.log(this.name); // this = user object
  },
};
user.greet(); // "John"
```

#### 2. **Function Call**

```javascript
function showThis() {
  console.log(this); // this = global object (atau undefined in strict mode)
}
```

#### 3. **Constructor**

```javascript
class User {
  constructor(name) {
    this.name = name; // this = instance baru
  }
}
```

#### 4. **Arrow Function** - TIDAK punya `this` sendiri

```javascript
let user = {
  name: "John",
  greet: () => {
    console.log(this.name); // this = lexical scope (bukan user!)
  },
};
```

### Binding `this`

#### 1. **bind()** - Membuat function baru dengan `this` terikat

```javascript
let user = { name: "John" };
function greet() {
  console.log(this.name);
}

let boundGreet = greet.bind(user);
boundGreet(); // "John"
```

#### 2. **call()** - Memanggil function dengan `this` tertentu

```javascript
greet.call(user); // "John"
greet.call({ name: "Jane" }); // "Jane"
```

#### 3. **apply()** - Sama seperti call, tapi arguments sebagai array

```javascript
function introduce(age, city) {
  console.log(`${this.name}, ${age}, ${city}`);
}

introduce.apply({ name: "John" }, [25, "Jakarta"]);
```

---

## 🔗 Prototype dan Prototype Chain

### Apa itu Prototype?

Setiap object di JavaScript memiliki **prototype** - object lain yang menjadi "parent" untuk inheritance.

```javascript
function User(name) {
  this.name = name;
}

// Menambahkan method ke prototype
User.prototype.greet = function () {
  return `Hello, ${this.name}`;
};

let user1 = new User("John");
let user2 = new User("Jane");

console.log(user1.greet()); // "Hello, John"
console.log(user2.greet()); // "Hello, Jane"
// Kedua instance share method yang sama di memory!
```

### Prototype Chain

JavaScript mencari property/method dari object → prototype → prototype parent → ... → Object.prototype → null

```javascript
let user = { name: "John" };
// user → Object.prototype → null

class Animal {}
class Dog extends Animal {}
let dog = new Dog();
// dog → Dog.prototype → Animal.prototype → Object.prototype → null
```

---

## 🎓 Syntax Penting yang Harus Dikuasai

| Syntax                | Kegunaan                   | Contoh                                    |
| --------------------- | -------------------------- | ----------------------------------------- |
| `class ClassName {}`  | Deklarasi class            | `class User {}`                           |
| `constructor() {}`    | Constructor method         | `constructor(name) { this.name = name; }` |
| `new ClassName()`     | Buat instance              | `new User("John")`                        |
| `extends ParentClass` | Inheritance                | `class Dog extends Animal`                |
| `super()`             | Panggil parent constructor | `super(name)`                             |
| `static methodName()` | Static method              | `static add(a, b) {}`                     |
| `get propertyName()`  | Getter                     | `get fullName() {}`                       |
| `set propertyName()`  | Setter                     | `set fullName(value) {}`                  |
| `#privateField`       | Private field              | `#balance = 0;`                           |
| `this.propertyName`   | Access instance property   | `this.name`                               |

---

## 💡 Best Practices

1. **Gunakan ES6 Class untuk OOP di JavaScript**

   ```javascript
   // ✅ Good
   class User {}

   // ❌ Hindari (kecuali ada alasan khusus)
   function User() {}
   ```

2. **Satu Class, Satu Responsibility**

   ```javascript
   // ✅ Good - Separate concerns
   class User {}
   class UserValidator {}
   class UserRepository {}

   // ❌ Bad - Too many responsibilities
   class UserEverything {}
   ```

3. **Gunakan Private Fields untuk Encapsulation**

   ```javascript
   class BankAccount {
     #balance = 0; // ✅ Private

     getBalance() {
       return this.#balance;
     }
   }
   ```

4. **Prefer Composition Over Inheritance**

   ```javascript
   // ✅ Good - Composition
   class User {
     constructor() {
       this.logger = new Logger();
       this.validator = new Validator();
     }
   }

   // ❌ Hindari deep inheritance chains
   class A extends B extends C extends D { }
   ```

5. **Nama Class dengan PascalCase**

   ```javascript
   // ✅ Good
   class UserAccount {}
   class ProductManager {}

   // ❌ Bad
   class useraccount {}
   class product_manager {}
   ```

---

## 📝 Contoh Kasus Nyata: E-Commerce System

```javascript
// Base Product Class
class Product {
  constructor(id, name, price, stock) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
  }

  isAvailable() {
    return this.stock > 0;
  }

  updateStock(quantity) {
    this.stock += quantity;
  }
}

// Electronics extends Product
class Electronics extends Product {
  constructor(id, name, price, stock, warranty) {
    super(id, name, price, stock);
    this.warranty = warranty;
  }

  getWarrantyInfo() {
    return `${this.warranty} years warranty`;
  }
}

// Shopping Cart
class ShoppingCart {
  #items = []; // Private field

  addItem(product, quantity) {
    if (!product.isAvailable()) {
      throw new Error("Product not available");
    }

    this.#items.push({ product, quantity });
  }

  get total() {
    // Getter
    return this.#items.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);
  }

  get itemCount() {
    return this.#items.length;
  }
}
```

---

## ❓ Pertanyaan Umum (FAQ)

**Q: Kapan menggunakan class vs object literal?**
A: Gunakan class jika perlu multiple instances dengan behavior sama. Gunakan object literal untuk single instance atau config.

**Q: Apa bedanya static method vs instance method?**
A: Static method dipanggil dari class (ClassName.method()), instance method dari object (object.method()).

**Q: Kapan pakai inheritance vs composition?**
A: Prefer composition. Gunakan inheritance hanya jika ada relationship "is-a" yang jelas (Dog is-a Animal).

---

## 🔗 Lihat Juga

- [Functions dan Scope](../1.1-JavaScript-Fundamentals/02-Functions-and-Scope.md)
- [Async Programming](../1.1-JavaScript-Fundamentals/04-Async-Programming.md)
- [Error Handling](../1.1-JavaScript-Fundamentals/05-Error-Handling.md)

---

## 📚 Referensi

- [MDN Web Docs - Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
- [JavaScript.info - Classes](https://javascript.info/classes)
