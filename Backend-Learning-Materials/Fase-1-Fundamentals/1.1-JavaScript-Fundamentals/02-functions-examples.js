/**
 * ========================================
 * FUNCTIONS DAN SCOPE - CONTOH LENGKAP
 * ========================================
 * File ini berisi contoh implementasi lengkap dari semua konsep
 * functions dan scope dalam JavaScript.
 */

console.log("=== 1. CARA MEMBUAT FUNCTION ===\n");

// 1.1 FUNCTION DECLARATION
// Cara tradisional, bisa dipanggil sebelum dideklarasikan (hoisting)
function greetDeclaration(name) {
  return `Hello, ${name}! (from declaration)`;
}

console.log("1.1 Function Declaration:");
console.log(greetDeclaration("John"));

// Hoisting example
console.log("\nHoisting example:");
console.log(hoistedFunction()); // Bisa dipanggil sebelum deklarasi!

function hoistedFunction() {
  return "I was hoisted!";
}

// 1.2 FUNCTION EXPRESSION
// Function disimpan dalam variabel, TIDAK di-hoist
const greetExpression = function (name) {
  return `Hello, ${name}! (from expression)`;
};

console.log("\n1.2 Function Expression:");
console.log(greetExpression("Jane"));

// Tidak bisa dipanggil sebelum deklarasi
// console.log(notHoisted()); // ❌ ReferenceError!
// const notHoisted = function() { return "Not hoisted"; };

// 1.3 ARROW FUNCTION (ES6) - ⭐ Recommended
// Sintaks lebih ringkas dan modern
const greetArrow = (name) => {
  return `Hello, ${name}! (from arrow)`;
};

// Arrow function dengan implicit return (untuk single expression)
const greetArrowShort = (name) => `Hello, ${name}! (short arrow)`;

console.log("\n1.3 Arrow Function:");
console.log(greetArrow("Bob"));
console.log(greetArrowShort("Alice"));

// Arrow function dengan satu parameter (tanpa parentheses)
var double = (num) => num * 2;
console.log("Double 5:", double(5));

// Arrow function tanpa parameter
var sayHello = () => "Hello!";
console.log(sayHello());

console.log("\n=== 2. PARAMETER DAN ARGUMENT ===\n");

// 2.1 Parameter vs Argument
function add(a, b) {
  // a dan b adalah PARAMETER
  console.log("Parameter a:", a);
  console.log("Parameter b:", b);
  return a + b;
}

console.log("2.1 Calling add with arguments:");
let result = add(5, 3); // 5 dan 3 adalah ARGUMENT
console.log("Result:", result);

// 2.2 Default Parameters (ES6)
function greet(name = "Guest", greeting = "Hello") {
  return `${greeting}, ${name}!`;
}

console.log("\n2.2 Default Parameters:");
console.log(greet()); // "Hello, Guest!"
console.log(greet("John")); // "Hello, John!"
console.log(greet("John", "Hi")); // "Hi, John!"

// Default parameter dengan expression
function createUser(name, role = "user", timestamp = Date.now()) {
  return { name, role, timestamp };
}

console.log("\nDefault parameter dengan expression:");
console.log(createUser("John"));

// 2.3 Rest Parameters (...args)
// Menerima jumlah argument tidak terbatas sebagai array
function sum(...numbers) {
  console.log("\n2.3 Rest Parameters:");
  console.log("Arguments received:", numbers); // Array
  return numbers.reduce((total, num) => total + num, 0);
}

console.log("sum(1, 2, 3):", sum(1, 2, 3));
console.log("sum(1, 2, 3, 4, 5):", sum(1, 2, 3, 4, 5));

// Rest parameters dengan parameter normal
function multiply(multiplier, ...numbers) {
  console.log("\nMultiply dengan rest parameters:");
  console.log("Multiplier:", multiplier);
  console.log("Numbers:", numbers);
  return numbers.map((num) => num * multiplier);
}

console.log("multiply(2, 1, 2, 3):", multiply(2, 1, 2, 3));

// 2.4 Arguments Object (old way - hindari di kode modern)
function oldWaySum() {
  console.log("\n2.4 Arguments Object (old way):");
  console.log("arguments:", arguments); // Bukan array asli!
  let total = 0;
  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i];
  }
  return total;
}

console.log("oldWaySum(1, 2, 3):", oldWaySum(1, 2, 3));

console.log("\n=== 3. RETURN STATEMENT ===\n");

// 3.1 Return dengan nilai
function calculateArea(width, height) {
  let area = width * height;
  return area; // Mengembalikan nilai
  console.log("Ini tidak akan dieksekusi"); // Kode setelah return diabaikan
}

console.log("3.1 Calculate area (5, 3):", calculateArea(5, 3));

// 3.2 Return tanpa nilai (undefined)
function logMessage(message) {
  console.log(message);
  // Tidak ada return statement
}

let returnValue = logMessage("3.2 Testing return");
console.log("Return value:", returnValue); // undefined

// 3.3 Return object
function createProduct(name, price) {
  return {
    name: name,
    price: price,
    createdAt: new Date(),
  };
}

console.log("\n3.3 Return object:");
console.log(createProduct("Laptop", 15000000));

// 3.4 Return function (Higher-order function)
function createMultiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

console.log("\n3.4 Return function:");
var double = createMultiplier(2);
let triple = createMultiplier(3);
console.log("double(5):", double(5)); // 10
console.log("triple(5):", triple(5)); // 15

// 3.5 Early return untuk validasi
function divide(a, b) {
  // Early return untuk validasi
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

console.log("\n3.5 Early return:");
console.log("divide(10, 2):", divide(10, 2));
console.log("divide(10, 0):", divide(10, 0));

console.log("\n=== 4. SCOPE (RUANG LINGKUP VARIABEL) ===\n");

// 4.1 GLOBAL SCOPE
let globalVariable = "I am global";
const GLOBAL_CONSTANT = "Global constant";

function accessGlobal() {
  console.log("Inside function:", globalVariable); // ✅ Bisa diakses
}

console.log("4.1 Global Scope:");
console.log("Outside function:", globalVariable); // ✅ Bisa diakses
accessGlobal();

// 4.2 FUNCTION SCOPE
function functionScopeExample() {
  let functionVariable = "I am in function scope";
  var oldWayVariable = "I am also function scope";

  console.log("\n4.2 Function Scope:");
  console.log("Inside function:", functionVariable); // ✅ Bisa diakses

  if (true) {
    let blockVar = "Block variable";
    var functionVar = "Function variable";
    console.log("Inside if block:", blockVar); // ✅ Bisa diakses
  }

  // console.log(blockVar); // ❌ ReferenceError! (block scope)
  console.log("Outside if block:", functionVar); // ✅ Bisa diakses (function scope)
}

functionScopeExample();
// console.log(functionVariable); // ❌ ReferenceError! (di luar function)

// 4.3 BLOCK SCOPE (let & const)
console.log("\n4.3 Block Scope:");
if (true) {
  let blockScopedLet = "Block with let";
  const blockScopedConst = "Block with const";
  var functionScopedVar = "Function with var";

  console.log("Inside block:", blockScopedLet); // ✅ Bisa diakses
}

// console.log(blockScopedLet); // ❌ ReferenceError!
// console.log(blockScopedConst); // ❌ ReferenceError!
console.log("Outside block:", functionScopedVar); // ✅ Bisa diakses (var tidak block-scoped!)

// 4.4 LEXICAL SCOPE (Static Scope)
let outerVar = "Outer";

function outerFunction() {
  let middleVar = "Middle";

  function middleFunction() {
    let innerVar = "Inner";

    function innerFunction() {
      console.log("\n4.4 Lexical Scope:");
      console.log("innerVar:", innerVar); // ✅ Own scope
      console.log("middleVar:", middleVar); // ✅ Parent scope
      console.log("outerVar:", outerVar); // ✅ Grandparent scope
    }

    innerFunction();
  }

  middleFunction();
}

outerFunction();

console.log("\n=== 5. CLOSURE ===\n");

// 5.1 Closure Dasar
function createCounter() {
  let count = 0; // Private variable

  return function () {
    count++; // Mengakses variabel parent
    return count;
  };
}

console.log("5.1 Closure - Counter:");
let counter1 = createCounter();
console.log("counter1():", counter1()); // 1
console.log("counter1():", counter1()); // 2
console.log("counter1():", counter1()); // 3

let counter2 = createCounter(); // Counter baru dengan state terpisah
console.log("counter2():", counter2()); // 1
console.log("counter2():", counter2()); // 2

// 5.2 Closure untuk Data Privacy
function createBankAccount(initialBalance) {
  let balance = initialBalance; // Private variable

  return {
    deposit: function (amount) {
      if (amount > 0) {
        balance += amount;
        return `Deposited: ${amount}. New balance: ${balance}`;
      }
      return "Invalid amount";
    },
    withdraw: function (amount) {
      if (amount > 0 && amount <= balance) {
        balance -= amount;
        return `Withdrawn: ${amount}. New balance: ${balance}`;
      }
      return "Invalid amount or insufficient balance";
    },
    getBalance: function () {
      return balance;
    },
  };
}

console.log("\n5.2 Closure - Bank Account:");
let account = createBankAccount(1000);
console.log(account.deposit(500));
console.log(account.withdraw(200));
console.log("Current balance:", account.getBalance());
// console.log(account.balance); // ❌ undefined (private!)

// 5.3 Closure dalam Loop (Common Pitfall)
console.log("\n5.3 Closure dalam Loop:");

// ❌ PROBLEM dengan var
console.log("Problem dengan var:");
for (var i = 1; i <= 3; i++) {
  setTimeout(function () {
    console.log("var i:", i); // Semua print 4!
  }, 100);
}

// ✅ SOLUTION dengan let
setTimeout(() => {
  console.log("\nSolution dengan let:");
  for (let j = 1; j <= 3; j++) {
    setTimeout(function () {
      console.log("let j:", j); // Print 1, 2, 3
    }, 200);
  }
}, 150);

// ✅ SOLUTION dengan IIFE (old way)
setTimeout(() => {
  console.log("\nSolution dengan IIFE:");
  for (var k = 1; k <= 3; k++) {
    (function (num) {
      setTimeout(function () {
        console.log("IIFE num:", num); // Print 1, 2, 3
      }, 100);
    })(k);
  }
}, 350);

console.log("\n=== 6. HIGHER-ORDER FUNCTIONS ===\n");

// 6.1 Function sebagai Parameter (Callback)
function processArray(arr, callback) {
  console.log("6.1 Function sebagai Parameter:");
  let result = [];
  for (let item of arr) {
    result.push(callback(item));
  }
  return result;
}

let numbers = [1, 2, 3, 4];
let doubled = processArray(numbers, (num) => num * 2);
let squared = processArray(numbers, (num) => num ** 2);

console.log("Original:", numbers);
console.log("Doubled:", doubled);
console.log("Squared:", squared);

// 6.2 Function yang Mengembalikan Function
function createGreeter(greeting) {
  return function (name) {
    return `${greeting}, ${name}!`;
  };
}

console.log("\n6.2 Function yang Mengembalikan Function:");
var sayHello = createGreeter("Hello");
let sayHi = createGreeter("Hi");

console.log(sayHello("John")); // "Hello, John!"
console.log(sayHi("Jane")); // "Hi, Jane!"

// 6.3 Chaining Functions
function createCalculator(initialValue) {
  let value = initialValue;

  return {
    add: function (num) {
      value += num;
      return this; // Return this untuk chaining
    },
    subtract: function (num) {
      value -= num;
      return this;
    },
    multiply: function (num) {
      value *= num;
      return this;
    },
    divide: function (num) {
      if (num !== 0) value /= num;
      return this;
    },
    getValue: function () {
      return value;
    },
  };
}

console.log("\n6.3 Chaining Functions:");
let calc = createCalculator(10);
let result2 = calc.add(5).multiply(2).subtract(10).getValue();
console.log("Result:", result2); // 20

console.log("\n=== 7. BUILT-IN ARRAY METHODS (HOF) ===\n");

let products = [
  {
    id: 1,
    name: "Laptop",
    price: 15000000,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 2,
    name: "Mouse",
    price: 150000,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 3,
    name: "Desk",
    price: 2000000,
    category: "Furniture",
    inStock: false,
  },
  {
    id: 4,
    name: "Chair",
    price: 1500000,
    category: "Furniture",
    inStock: true,
  },
  {
    id: 5,
    name: "Keyboard",
    price: 500000,
    category: "Electronics",
    inStock: true,
  },
];

// 7.1 forEach() - Iterasi array
console.log("7.1 forEach() - Iterasi setiap element:");
products.forEach((product, index) => {
  console.log(
    `${index + 1}. ${product.name} - Rp ${product.price.toLocaleString(
      "id-ID"
    )}`
  );
});

// 7.2 map() - Transform array (membuat array baru)
console.log("\n7.2 map() - Transform array:");
let productNames = products.map((product) => product.name);
console.log("Product names:", productNames);

let discountedPrices = products.map((product) => ({
  name: product.name,
  originalPrice: product.price,
  discountedPrice: product.price * 0.9, // 10% discount
}));
console.log("Discounted prices:", discountedPrices);

// 7.3 filter() - Filter array berdasarkan kondisi
console.log("\n7.3 filter() - Filter array:");
let electronics = products.filter(
  (product) => product.category === "Electronics"
);
console.log(
  "Electronics:",
  electronics.map((p) => p.name)
);

let affordableProducts = products.filter((product) => product.price < 1000000);
console.log(
  "Affordable products:",
  affordableProducts.map((p) => p.name)
);

let availableProducts = products.filter((product) => product.inStock);
console.log(
  "Available products:",
  availableProducts.map((p) => p.name)
);

// 7.4 reduce() - Reduce array ke single value
console.log("\n7.4 reduce() - Reduce to single value:");

// Total harga semua produk
let totalPrice = products.reduce((total, product) => total + product.price, 0);
console.log("Total price:", `Rp ${totalPrice.toLocaleString("id-ID")}`);

// Grouping by category
let grouped = products.reduce((acc, product) => {
  if (!acc[product.category]) {
    acc[product.category] = [];
  }
  acc[product.category].push(product.name);
  return acc;
}, {});
console.log("Grouped by category:", grouped);

// 7.5 find() - Cari element pertama yang memenuhi kondisi
console.log("\n7.5 find() - Cari element pertama:");
let expensiveProduct = products.find((product) => product.price > 10000000);
console.log(
  "Expensive product:",
  expensiveProduct ? expensiveProduct.name : "Not found"
);

let laptop = products.find((product) => product.name === "Laptop");
console.log("Laptop:", laptop);

// 7.6 findIndex() - Cari index element
console.log("\n7.6 findIndex():");
let laptopIndex = products.findIndex((product) => product.name === "Laptop");
console.log("Laptop index:", laptopIndex);

// 7.7 some() - Cek apakah ada element yang memenuhi kondisi
console.log("\n7.7 some() - Apakah ada yang memenuhi kondisi:");
let hasExpensive = products.some((product) => product.price > 10000000);
console.log("Has expensive product?", hasExpensive);

let hasOutOfStock = products.some((product) => !product.inStock);
console.log("Has out of stock product?", hasOutOfStock);

// 7.8 every() - Cek apakah semua element memenuhi kondisi
console.log("\n7.8 every() - Apakah semua memenuhi kondisi:");
let allInStock = products.every((product) => product.inStock);
console.log("All in stock?", allInStock);

let allAffordable = products.every((product) => product.price < 20000000);
console.log("All affordable (<20M)?", allAffordable);

// 7.9 sort() - Urutkan array (MUTATES original array!)
console.log("\n7.9 sort() - Urutkan array:");
let sortedByPrice = [...products].sort((a, b) => a.price - b.price);
console.log("Sorted by price (ascending):");
sortedByPrice.forEach((p) =>
  console.log(`  ${p.name}: Rp ${p.price.toLocaleString("id-ID")}`)
);

// 7.10 Chaining methods
console.log("\n7.10 Chaining methods:");
let result3 = products
  .filter((product) => product.inStock) // Filter yang in stock
  .filter((product) => product.category === "Electronics") // Filter electronics
  .map((product) => ({ name: product.name, price: product.price * 0.9 })) // 10% discount
  .sort((a, b) => a.price - b.price); // Sort by price

console.log("Available electronics with 10% discount (sorted):");
result3.forEach((p) =>
  console.log(`  ${p.name}: Rp ${p.price.toLocaleString("id-ID")}`)
);

console.log("\n=== 8. CONTOH KASUS NYATA: E-COMMERCE FUNCTIONS ===\n");

// 8.1 Validasi
const isValidEmail = (email) => {
  return email.includes("@") && email.includes(".") && email.length >= 5;
};

const isValidPassword = (password) => {
  return password.length >= 8;
};

console.log("8.1 Validasi:");
console.log(
  "isValidEmail('user@example.com'):",
  isValidEmail("user@example.com")
);
console.log("isValidEmail('invalid'):", isValidEmail("invalid"));
console.log("isValidPassword('pass123456'):", isValidPassword("pass123456"));

// 8.2 Perhitungan Harga
const calculateDiscount = (price, discountPercent = 0) => {
  return price - (price * discountPercent) / 100;
};

const calculateTax = (price, taxPercent = 10) => {
  return (price * taxPercent) / 100;
};

const calculateFinalPrice = (price, discount = 0, tax = 10) => {
  let discountedPrice = calculateDiscount(price, discount);
  let taxAmount = calculateTax(discountedPrice, tax);
  return discountedPrice + taxAmount;
};

console.log("\n8.2 Perhitungan Harga:");
console.log("Original price: Rp 1,000,000");
console.log(
  "With 10% discount:",
  `Rp ${calculateDiscount(1000000, 10).toLocaleString("id-ID")}`
);
console.log(
  "Final price (10% disc, 10% tax):",
  `Rp ${calculateFinalPrice(1000000, 10, 10).toLocaleString("id-ID")}`
);

// 8.3 Filter dan Search Produk
const filterByPrice = (products, minPrice, maxPrice) => {
  return products.filter((p) => p.price >= minPrice && p.price <= maxPrice);
};

const filterByCategory = (products, category) => {
  return products.filter((p) => p.category === category);
};

const searchProducts = (products, keyword) => {
  keyword = keyword.toLowerCase();
  return products.filter((p) => p.name.toLowerCase().includes(keyword));
};

console.log("\n8.3 Filter dan Search:");
console.log(
  "Price range 100k-1M:",
  filterByPrice(products, 100000, 1000000).map((p) => p.name)
);
console.log(
  "Category Electronics:",
  filterByCategory(products, "Electronics").map((p) => p.name)
);
console.log(
  "Search 'desk':",
  searchProducts(products, "desk").map((p) => p.name)
);

// 8.4 Shopping Cart
const calculateCartTotal = (cartItems) => {
  return cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
};

const applyCartDiscount = (cartTotal, discountCode) => {
  const discounts = {
    SAVE10: 0.1, // 10%
    SAVE20: 0.2, // 20%
    SAVE50: 0.5, // 50%
  };

  let discountPercent = discounts[discountCode] || 0;
  return {
    original: cartTotal,
    discount: cartTotal * discountPercent,
    final: cartTotal * (1 - discountPercent),
  };
};

let cart = [
  { name: "Laptop", price: 15000000, quantity: 1 },
  { name: "Mouse", price: 150000, quantity: 2 },
  { name: "Keyboard", price: 500000, quantity: 1 },
];

console.log("\n8.4 Shopping Cart:");
let cartTotal = calculateCartTotal(cart);
console.log("Cart total:", `Rp ${cartTotal.toLocaleString("id-ID")}`);

let finalPrice = applyCartDiscount(cartTotal, "SAVE20");
console.log("With SAVE20 code:", finalPrice);

console.log("\n=== 9. PURE FUNCTIONS vs IMPURE FUNCTIONS ===\n");

// 9.1 Pure Function - Tidak ada side effects, return value sama untuk input sama
function pureAdd(a, b) {
  return a + b;
}

console.log("9.1 Pure Function:");
console.log("pureAdd(2, 3):", pureAdd(2, 3)); // Selalu 5
console.log("pureAdd(2, 3):", pureAdd(2, 3)); // Selalu 5

// 9.2 Impure Function - Ada side effects (mengubah state luar)
let globalCounter = 0;

function impureAdd(a, b) {
  globalCounter++; // Side effect!
  return a + b;
}

console.log("\n9.2 Impure Function:");
console.log("impureAdd(2, 3):", impureAdd(2, 3));
console.log("globalCounter:", globalCounter); // Berubah!
console.log("impureAdd(2, 3):", impureAdd(2, 3));
console.log("globalCounter:", globalCounter); // Berubah lagi!

console.log("\n=== SELESAI ===");
console.log("Anda telah mempelajari semua konsep Functions dan Scope!");
console.log("Lanjutkan ke: Object-Oriented Programming (OOP)");
