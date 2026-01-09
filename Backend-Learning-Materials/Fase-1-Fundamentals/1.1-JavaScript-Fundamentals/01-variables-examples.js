/**
 * ========================================
 * VARIABLES DAN DATA TYPES - CONTOH LENGKAP
 * ========================================
 * File ini berisi contoh implementasi lengkap dari semua konsep
 * variables dan data types dalam JavaScript.
 */

console.log("=== 1. DEKLARASI VARIABEL ===\n");

// 1.1 Menggunakan var (OLD WAY - HINDARI!)
var oldWay = "Ini cara lama";
console.log("var oldWay:", oldWay);

// Masalah var: bisa di-redeclare
var oldWay = "Bisa dideklarasikan ulang"; // ❌ Berbahaya!
console.log("var oldWay setelah redeclare:", oldWay);

// 1.2 Menggunakan let (MODERN WAY - RECOMMENDED)
let modernWay = "Ini cara modern";
console.log("let modernWay:", modernWay);

// let bisa di-reassign
modernWay = "Nilai baru";
console.log("let setelah reassign:", modernWay);

// Tapi tidak bisa di-redeclare
// let modernWay = "Ini akan error"; // ❌ SyntaxError!

// 1.3 Menggunakan const (UNTUK NILAI TETAP)
const CONSTANT_VALUE = "Nilai ini tidak bisa diubah";
console.log("const CONSTANT_VALUE:", CONSTANT_VALUE);

// const tidak bisa di-reassign
// CONSTANT_VALUE = "Error!"; // ❌ TypeError!

console.log("\n=== 2. TIPE DATA PRIMITIF ===\n");

// 2.1 STRING - Tipe data untuk teks
let firstName = "John"; // Double quotes
let lastName = "Doe"; // Single quotes
let fullName = `${firstName} ${lastName}`; // Template literal
let multiline = `Baris 1
Baris 2
Baris 3`;

console.log("String - firstName:", firstName, "| Type:", typeof firstName);
console.log("String - fullName:", fullName);
console.log("String - multiline:\n", multiline);

// Operasi string
let greeting = "Hello";
let name = "World";
let message = greeting + " " + name + "!"; // Concatenation
console.log("String concatenation:", message);
console.log("String length:", message.length);
console.log("String uppercase:", message.toUpperCase());
console.log("String lowercase:", message.toLowerCase());

// 2.2 NUMBER - Tipe data untuk angka
let age = 25; // Integer
let height = 175.5; // Float/Decimal
let temperature = -5; // Negative
let bigNumber = 1e6; // Scientific notation (1,000,000)
let hexNumber = 0xff; // Hexadecimal (255)
let infinityValue = Infinity; // Infinity
let notANumber = NaN; // Not a Number

console.log("\nNumber - age:", age, "| Type:", typeof age);
console.log("Number - height:", height);
console.log("Number - temperature:", temperature);
console.log("Number - bigNumber:", bigNumber);
console.log("Number - hexNumber:", hexNumber);
console.log("Number - Infinity:", infinityValue);
console.log("Number - NaN:", notANumber);

// Operasi matematika
let num1 = 10;
let num2 = 3;
console.log("\nOperasi Matematika:");
console.log("Penjumlahan:", num1 + num2); // 13
console.log("Pengurangan:", num1 - num2); // 7
console.log("Perkalian:", num1 * num2); // 30
console.log("Pembagian:", num1 / num2); // 3.333...
console.log("Modulus (sisa bagi):", num1 % num2); // 1
console.log("Pangkat:", num1 ** num2); // 1000

// Method number berguna
console.log("\nNumber Methods:");
console.log("toFixed(2):", (10 / 3).toFixed(2)); // "3.33"
console.log("parseInt():", parseInt("42")); // 42
console.log("parseFloat():", parseFloat("3.14")); // 3.14
console.log("isNaN():", isNaN("hello")); // true
console.log("isFinite():", isFinite(100)); // true

// 2.3 BOOLEAN - Tipe data true/false
let isLoggedIn = true;
let hasPermission = false;
let isAdult = age >= 18; // Hasil dari perbandingan

console.log(
  "\nBoolean - isLoggedIn:",
  isLoggedIn,
  "| Type:",
  typeof isLoggedIn
);
console.log("Boolean - hasPermission:", hasPermission);
console.log("Boolean - isAdult:", isAdult);

// Operasi boolean
console.log("\nOperasi Boolean:");
console.log("true && true:", true && true); // AND - true
console.log("true && false:", true && false); // AND - false
console.log("true || false:", true || false); // OR - true
console.log("false || false:", false || false); // OR - false
console.log("!true:", !true); // NOT - false
console.log("!false:", !false); // NOT - true

// 2.4 UNDEFINED - Variabel yang belum diberi nilai
let undefinedVariable;
let explicitUndefined = undefined;

console.log(
  "\nUndefined:",
  undefinedVariable,
  "| Type:",
  typeof undefinedVariable
);
console.log("Explicit undefined:", explicitUndefined);

// 2.5 NULL - Nilai kosong yang disengaja
let emptyValue = null;
let noUser = null;

console.log("\nNull:", emptyValue, "| Type:", typeof emptyValue); // Bug: typeof null = "object"
console.log("No user:", noUser);

// Perbedaan null vs undefined
console.log("\nPerbedaan null vs undefined:");
console.log("undefined == null:", undefined == null); // true (nilai sama)
console.log("undefined === null:", undefined === null); // false (tipe beda)

// 2.6 SYMBOL - Identifier unik (jarang dipakai di backend)
let symbol1 = Symbol("id");
let symbol2 = Symbol("id");
console.log("\nSymbol:", symbol1);
console.log("Symbol selalu unik:", symbol1 === symbol2); // false

// 2.7 BIGINT - Untuk angka sangat besar
let bigInt1 = 9007199254740991n; // Tambahkan 'n' di akhir
let bigInt2 = BigInt("9007199254740991");
console.log("\nBigInt:", bigInt1, "| Type:", typeof bigInt1);
console.log("BigInt operations:", bigInt1 + 1n);

console.log("\n=== 3. TIPE DATA NON-PRIMITIF ===\n");

// 3.1 OBJECT - Kumpulan key-value pairs
let user = {
  name: "John Doe",
  age: 25,
  email: "john@example.com",
  isActive: true,
  address: {
    city: "Jakarta",
    country: "Indonesia",
  },
};

console.log("Object - user:", user);
console.log("Object type:", typeof user);
console.log("Access property:", user.name);
console.log("Access nested property:", user.address.city);

// Menambah/mengubah property
user.phone = "08123456789"; // Tambah property baru
user.age = 26; // Ubah property existing
console.log("Object setelah dimodifikasi:", user);

// 3.2 ARRAY - Kumpulan data terurut
let fruits = ["Apple", "Banana", "Orange"];
let numbers = [1, 2, 3, 4, 5];
let mixed = [1, "text", true, null, { name: "John" }];

console.log("\nArray - fruits:", fruits);
console.log("Array type:", typeof fruits); // "object"
console.log("Array check:", Array.isArray(fruits)); // true
console.log("Array length:", fruits.length);
console.log("Array element:", fruits[0]); // Index dimulai dari 0

// Operasi array
fruits.push("Mango"); // Tambah di akhir
fruits.unshift("Grape"); // Tambah di awal
console.log("Array setelah push/unshift:", fruits);

let lastFruit = fruits.pop(); // Ambil dari akhir
let firstFruit = fruits.shift(); // Ambil dari awal
console.log("Last fruit:", lastFruit);
console.log("First fruit:", firstFruit);
console.log("Array setelah pop/shift:", fruits);

// 3.3 FUNCTION - Blok kode yang bisa dipanggil
function greet(name) {
  return `Hello, ${name}!`;
}

let greetArrow = (name) => `Hello, ${name}!`; // Arrow function

console.log("\nFunction result:", greet("John"));
console.log("Arrow function result:", greetArrow("Jane"));
console.log("Function type:", typeof greet); // "function"

console.log("\n=== 4. TYPE CONVERSION (KONVERSI TIPE) ===\n");

// 4.1 Konversi ke STRING
let num = 123;
let bool = true;

console.log("Number to String:");
console.log("  String(123):", String(num), "| Type:", typeof String(num));
console.log(
  "  (123).toString():",
  num.toString(),
  "| Type:",
  typeof num.toString()
);
console.log("  123 + '':", num + "", "| Type:", typeof (num + ""));

console.log("\nBoolean to String:");
console.log("  String(true):", String(bool));
console.log("  true.toString():", bool.toString());

// 4.2 Konversi ke NUMBER
let str = "456";
let boolTrue = true;
let boolFalse = false;

console.log("\nString to Number:");
console.log("  Number('456'):", Number(str), "| Type:", typeof Number(str));
console.log("  parseInt('456'):", parseInt(str));
console.log("  parseFloat('45.67'):", parseFloat("45.67"));
console.log("  +'456':", +str); // Unary plus operator

console.log("\nBoolean to Number:");
console.log("  Number(true):", Number(boolTrue)); // 1
console.log("  Number(false):", Number(boolFalse)); // 0

console.log("\nInvalid conversion:");
console.log("  Number('hello'):", Number("hello")); // NaN
console.log("  parseInt('abc'):", parseInt("abc")); // NaN

// 4.3 Konversi ke BOOLEAN
console.log("\nTo Boolean (Falsy values):");
console.log("  Boolean(0):", Boolean(0)); // false
console.log("  Boolean(''):", Boolean("")); // false
console.log("  Boolean(null):", Boolean(null)); // false
console.log("  Boolean(undefined):", Boolean(undefined)); // false
console.log("  Boolean(NaN):", Boolean(NaN)); // false

console.log("\nTo Boolean (Truthy values):");
console.log("  Boolean(1):", Boolean(1)); // true
console.log("  Boolean('text'):", Boolean("text")); // true
console.log("  Boolean([]):", Boolean([])); // true
console.log("  Boolean({}):", Boolean({})); // true

console.log("\n=== 5. TYPE CHECKING (CEK TIPE DATA) ===\n");

// 5.1 typeof operator
console.log("typeof checks:");
console.log("  typeof 'hello':", typeof "hello");
console.log("  typeof 42:", typeof 42);
console.log("  typeof true:", typeof true);
console.log("  typeof undefined:", typeof undefined);
console.log("  typeof null:", typeof null); // "object" (bug!)
console.log("  typeof {}:", typeof {});
console.log("  typeof []:", typeof []);
console.log("  typeof function(){}:", typeof function () {});

// 5.2 instanceof operator
console.log("\ninstanceof checks:");
console.log("  [] instanceof Array:", [] instanceof Array);
console.log("  {} instanceof Object:", {} instanceof Object);
console.log("  new Date() instanceof Date:", new Date() instanceof Date);

// 5.3 Array.isArray()
console.log("\nArray.isArray() checks:");
console.log("  Array.isArray([]):", Array.isArray([]));
console.log("  Array.isArray({}):", Array.isArray({}));
console.log("  Array.isArray('text'):", Array.isArray("text"));

// 5.4 Custom type checking function
function checkType(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

console.log("\nCustom type checker:");
console.log("  checkType(null):", checkType(null));
console.log("  checkType([]):", checkType([]));
console.log("  checkType({}):", checkType({}));
console.log("  checkType('text'):", checkType("text"));

console.log("\n=== 6. CONTOH KASUS NYATA: TOKO ONLINE ===\n");

// Simulasi data produk
const PRODUCT_ID = "LAPTOP-001"; // const untuk ID (tidak berubah)
let productName = "Laptop Gaming ASUS"; // let karena bisa berubah
let stock = 50; // let untuk stok
let price = 15000000; // let untuk harga
let isAvailable = stock > 0; // boolean berdasarkan kondisi
let discount = null; // null karena belum ada diskon
let category; // undefined - belum di-set

console.log("=== Informasi Produk ===");
console.log(`ID: ${PRODUCT_ID}`);
console.log(`Nama: ${productName}`);
console.log(`Stok: ${stock} unit`);
console.log(`Harga: Rp ${price.toLocaleString("id-ID")}`);
console.log(`Tersedia: ${isAvailable ? "Ya" : "Tidak"}`);
console.log(`Diskon: ${discount || "Tidak ada"}`);
console.log(`Kategori: ${category || "Belum ditentukan"}`);

// Simulasi pembelian
let quantityBought = 2;
stock = stock - quantityBought; // Update stok
isAvailable = stock > 0; // Update availability

console.log("\n=== Setelah Pembelian 2 Unit ===");
console.log(`Stok tersisa: ${stock} unit`);
console.log(`Masih tersedia: ${isAvailable ? "Ya" : "Tidak"}`);

// Simulasi penerapan diskon
discount = 0.1; // 10% diskon
let finalPrice = price - price * discount;

console.log("\n=== Setelah Diskon 10% ===");
console.log(`Harga asli: Rp ${price.toLocaleString("id-ID")}`);
console.log(`Diskon: ${discount * 100}%`);
console.log(`Harga final: Rp ${finalPrice.toLocaleString("id-ID")}`);

// Simulasi validasi input
let userInput = "5";
let quantity = Number(userInput);

console.log("\n=== Validasi Input User ===");
console.log(`Input user: "${userInput}" (${typeof userInput})`);
console.log(`Setelah konversi: ${quantity} (${typeof quantity})`);
console.log(`Valid number? ${!isNaN(quantity) && quantity > 0}`);

// Contoh data order (object complex)
let order = {
  orderId: "ORD-20260107-001",
  product: {
    id: PRODUCT_ID,
    name: productName,
    price: finalPrice,
  },
  quantity: quantity,
  totalPrice: finalPrice * quantity,
  customer: {
    name: "John Doe",
    email: "john@example.com",
    phone: "08123456789",
  },
  status: "pending",
  createdAt: new Date(),
  isPaid: false,
};

console.log("\n=== Data Order Lengkap ===");
console.log(JSON.stringify(order, null, 2)); // Pretty print

console.log("\n=== 7. BEST PRACTICES ===\n");

// ✅ GOOD PRACTICES
const MAX_STOCK = 100; // Konstanta dengan UPPER_CASE
let currentStock = 50; // Nama deskriptif dengan camelCase
let isProductAvailable = true; // Boolean dimulai dengan 'is', 'has', 'can'
let userEmail = "user@example.com"; // Nama yang jelas

console.log("✅ Good practices:");
console.log(`  MAX_STOCK: ${MAX_STOCK}`);
console.log(`  currentStock: ${currentStock}`);
console.log(`  isProductAvailable: ${isProductAvailable}`);

// ❌ BAD PRACTICES (untuk pembelajaran)
var x = 10; // Hindari var
let a; // Nama tidak deskriptif
let user_name = "John"; // Hindari snake_case (gunakan camelCase)
// let price = "15000000";  // Type tidak sesuai (harga harus number)

console.log("\n❌ Bad practices (contoh yang dihindari):");
console.log(`  var x: ${x} (gunakan let/const)`);
console.log(`  let a: ${a} (nama tidak deskriptif)`);
console.log(`  user_name: ${user_name} (gunakan camelCase: userName)`);

console.log("\n=== SELESAI ===");
console.log("Anda telah mempelajari semua konsep Variables dan Data Types!");
console.log("Lanjutkan ke: Functions and Scope");
