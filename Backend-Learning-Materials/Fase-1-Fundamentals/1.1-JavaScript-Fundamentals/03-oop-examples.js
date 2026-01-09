/**
 * ========================================
 * OBJECT-ORIENTED PROGRAMMING - CONTOH LENGKAP
 * ========================================
 * File ini berisi contoh implementasi lengkap dari semua konsep
 * OOP dalam JavaScript dengan ES6 Classes.
 */

console.log("=== 1. OBJECT BASICS ===\n");

// 1.1 Object Literal (Cara sederhana untuk single object)
const userLiteral = {
  name: "John Doe",
  age: 25,
  email: "john@example.com",

  // Method dalam object literal
  greet: function () {
    return `Hello, I'm ${this.name}`;
  },

  // Method shorthand (ES6)
  introduce() {
    return `I'm ${this.name}, ${this.age} years old`;
  },
};

console.log("1.1 Object Literal:");
console.log(userLiteral);
console.log(userLiteral.greet());
console.log(userLiteral.introduce());

// 1.2 Constructor Function (Old way - sebelum ES6)
function UserConstructor(name, age, email) {
  this.name = name;
  this.age = age;
  this.email = email;

  this.greet = function () {
    return `Hello, I'm ${this.name}`;
  };
}

console.log("\n1.2 Constructor Function:");
const user1 = new UserConstructor("Jane Smith", 28, "jane@example.com");
console.log(user1);
console.log(user1.greet());

// 1.3 ES6 Class (Modern way - RECOMMENDED) ⭐
class User {
  constructor(name, age, email) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  greet() {
    return `Hello, I'm ${this.name}`;
  }

  introduce() {
    return `I'm ${this.name}, ${this.age} years old`;
  }

  getInfo() {
    return {
      name: this.name,
      age: this.age,
      email: this.email,
    };
  }
}

console.log("\n1.3 ES6 Class:");
const user2 = new User("Bob Johnson", 30, "bob@example.com");
console.log(user2);
console.log(user2.greet());
console.log(user2.introduce());

console.log("\n=== 2. CLASS DAN CONSTRUCTOR ===\n");

// 2.1 Class dengan Constructor yang Kompleks
class Product {
  constructor(id, name, price, stock = 0) {
    // Validasi input
    if (!id || !name) {
      throw new Error("ID and name are required");
    }
    if (price < 0) {
      throw new Error("Price cannot be negative");
    }

    // Initialize properties
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  // Instance method
  updatePrice(newPrice) {
    if (newPrice < 0) {
      throw new Error("Price cannot be negative");
    }
    this.price = newPrice;
    this.updatedAt = new Date();
  }

  updateStock(quantity) {
    this.stock += quantity;
    this.updatedAt = new Date();
  }

  isAvailable() {
    return this.stock > 0;
  }

  getFormattedPrice() {
    return `Rp ${this.price.toLocaleString("id-ID")}`;
  }

  toString() {
    return `${this.name} - ${this.getFormattedPrice()} (Stock: ${this.stock})`;
  }
}

console.log("2.1 Product Class:");
const laptop = new Product("LP001", "Laptop Gaming", 15000000, 10);
console.log(laptop.toString());
console.log("Available?", laptop.isAvailable());

laptop.updateStock(-3); // Sold 3 units
console.log("After selling 3:", laptop.toString());

laptop.updatePrice(14000000); // Price drop
console.log("After price update:", laptop.toString());

// 2.2 Multiple Instances
console.log("\n2.2 Multiple Instances:");
const mouse = new Product("MS001", "Gaming Mouse", 500000, 50);
const keyboard = new Product("KB001", "Mechanical Keyboard", 1000000, 30);

console.log(laptop.toString());
console.log(mouse.toString());
console.log(keyboard.toString());

console.log("\n=== 3. INHERITANCE (PEWARISAN) ===\n");

// 3.1 Parent Class (Base Class)
class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  eat() {
    return `${this.name} is eating`;
  }

  sleep() {
    return `${this.name} is sleeping`;
  }

  speak() {
    return `${this.name} makes a sound`;
  }

  getInfo() {
    return `${this.name} is ${this.age} years old`;
  }
}

console.log("3.1 Parent Class - Animal:");
const animal = new Animal("Generic Animal", 5);
console.log(animal.getInfo());
console.log(animal.speak());

// 3.2 Child Class (Derived Class) - Dog
class Dog extends Animal {
  constructor(name, age, breed) {
    super(name, age); // Panggil constructor parent
    this.breed = breed;
  }

  // Override method parent
  speak() {
    return `${this.name} barks: Woof! Woof!`;
  }

  // Method baru khusus Dog
  fetch() {
    return `${this.name} fetches the ball`;
  }

  // Override getInfo dengan tambahan info
  getInfo() {
    return `${super.getInfo()} and is a ${this.breed}`;
  }
}

console.log("\n3.2 Child Class - Dog:");
const dog = new Dog("Buddy", 3, "Golden Retriever");
console.log(dog.getInfo());
console.log(dog.speak()); // Method yang di-override
console.log(dog.fetch()); // Method baru
console.log(dog.eat()); // Method dari parent
console.log(dog.sleep()); // Method dari parent

// 3.3 Another Child Class - Cat
class Cat extends Animal {
  constructor(name, age, color) {
    super(name, age);
    this.color = color;
  }

  speak() {
    return `${this.name} meows: Meow! Meow!`;
  }

  scratch() {
    return `${this.name} scratches the furniture`;
  }

  getInfo() {
    return `${super.getInfo()} and has ${this.color} fur`;
  }
}

console.log("\n3.3 Another Child Class - Cat:");
const cat = new Cat("Whiskers", 2, "orange");
console.log(cat.getInfo());
console.log(cat.speak());
console.log(cat.scratch());

// 3.4 Inheritance dalam E-Commerce System
console.log("\n3.4 E-Commerce Inheritance:");

// Base Product Class
class BaseProduct {
  constructor(id, name, price, stock) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
  }

  isAvailable() {
    return this.stock > 0;
  }

  getPrice() {
    return `Rp ${this.price.toLocaleString("id-ID")}`;
  }
}

// Electronics Product
class Electronics extends BaseProduct {
  constructor(id, name, price, stock, warranty, brand) {
    super(id, name, price, stock);
    this.warranty = warranty; // in years
    this.brand = brand;
  }

  getWarrantyInfo() {
    return `${this.warranty} year(s) warranty`;
  }

  toString() {
    return `${this.brand} ${
      this.name
    } - ${this.getPrice()} (${this.getWarrantyInfo()})`;
  }
}

// Book Product
class Book extends BaseProduct {
  constructor(id, name, price, stock, author, publisher, pages) {
    super(id, name, price, stock);
    this.author = author;
    this.publisher = publisher;
    this.pages = pages;
  }

  toString() {
    return `"${this.name}" by ${this.author} - ${this.getPrice()} (${
      this.pages
    } pages)`;
  }
}

// Clothing Product
class Clothing extends BaseProduct {
  constructor(id, name, price, stock, size, color, material) {
    super(id, name, price, stock);
    this.size = size;
    this.color = color;
    this.material = material;
  }

  toString() {
    return `${this.name} (${this.size}, ${
      this.color
    }) - ${this.getPrice()} - Material: ${this.material}`;
  }
}

const electronics = new Electronics("EL001", "Laptop", 15000000, 10, 2, "ASUS");
const book = new Book(
  "BK001",
  "Clean Code",
  350000,
  20,
  "Robert C. Martin",
  "Pearson",
  464
);
const clothing = new Clothing(
  "CL001",
  "T-Shirt",
  150000,
  50,
  "L",
  "Black",
  "Cotton"
);

console.log(electronics.toString());
console.log(book.toString());
console.log(clothing.toString());

console.log("\n=== 4. ENCAPSULATION (PRIVATE FIELDS) ===\n");

// 4.1 Private Fields dengan # (ES2022)
class BankAccount {
  #balance; // Private field
  #accountNumber; // Private field
  #transactions; // Private field

  constructor(accountNumber, initialBalance) {
    this.#accountNumber = accountNumber;
    this.#balance = initialBalance;
    this.#transactions = [];
    this.owner = ""; // Public field
  }

  // Public method untuk deposit
  deposit(amount) {
    if (amount <= 0) {
      return "Amount must be positive";
    }

    this.#balance += amount;
    this.#addTransaction("deposit", amount);
    return `Deposited: Rp ${amount.toLocaleString(
      "id-ID"
    )}. New balance: ${this.getBalance()}`;
  }

  // Public method untuk withdraw
  withdraw(amount) {
    if (amount <= 0) {
      return "Amount must be positive";
    }

    if (amount > this.#balance) {
      return "Insufficient balance";
    }

    this.#balance -= amount;
    this.#addTransaction("withdraw", amount);
    return `Withdrawn: Rp ${amount.toLocaleString(
      "id-ID"
    )}. New balance: ${this.getBalance()}`;
  }

  // Public method untuk cek balance (Getter)
  getBalance() {
    return `Rp ${this.#balance.toLocaleString("id-ID")}`;
  }

  // Private method
  #addTransaction(type, amount) {
    this.#transactions.push({
      type,
      amount,
      date: new Date(),
      balanceAfter: this.#balance,
    });
  }

  // Public method untuk lihat transaksi
  getTransactionHistory() {
    return this.#transactions.map((t) => ({
      type: t.type,
      amount: `Rp ${t.amount.toLocaleString("id-ID")}`,
      date: t.date.toLocaleString("id-ID"),
      balanceAfter: `Rp ${t.balanceAfter.toLocaleString("id-ID")}`,
    }));
  }
}

console.log("4.1 Private Fields - Bank Account:");
const account = new BankAccount("1234567890", 1000000);
account.owner = "John Doe"; // Public field - bisa diakses

console.log("Owner:", account.owner);
console.log("Initial balance:", account.getBalance());

console.log("\n" + account.deposit(500000));
console.log(account.withdraw(200000));
console.log(account.withdraw(2000000)); // Insufficient

// console.log(account.#balance);  // ❌ SyntaxError! Private field
// account.#addTransaction('hack', 1000000);  // ❌ Error! Private method

console.log("\nTransaction History:");
console.log(account.getTransactionHistory());

// 4.2 Convention dengan Underscore (Old way - bukan benar-benar private)
class User_OldWay {
  constructor(username, password) {
    this.username = username;
    this._password = password; // Convention: _ berarti "private"
  }

  _hashPassword(password) {
    // Convention: _ berarti "private method"
    return password.split("").reverse().join(""); // Dummy hash
  }

  verifyPassword(password) {
    return this._hashPassword(password) === this._password;
  }
}

console.log("\n4.2 Underscore Convention:");
const userOld = new User_OldWay(
  "john",
  "password123".split("").reverse().join("")
);
console.log("Can access _password (not truly private):", userOld._password);

console.log("\n=== 5. GETTERS DAN SETTERS ===\n");

// 5.1 Getters dan Setters Basic
class Person {
  constructor(firstName, lastName, birthYear) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.birthYear = birthYear;
  }

  // Getter - computed property
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  // Setter - set full name
  set fullName(value) {
    const parts = value.split(" ");
    this.firstName = parts[0];
    this.lastName = parts[1] || "";
  }

  // Getter untuk age
  get age() {
    return new Date().getFullYear() - this.birthYear;
  }

  // Getter untuk info
  get info() {
    return `${this.fullName} is ${this.age} years old`;
  }
}

console.log("5.1 Getters dan Setters:");
const person = new Person("John", "Doe", 1990);
console.log("Full name (getter):", person.fullName); // Akses seperti property
console.log("Age (getter):", person.age);
console.log("Info:", person.info);

person.fullName = "Jane Smith"; // Set menggunakan setter
console.log("After setter:", person.fullName);
console.log("First name:", person.firstName);
console.log("Last name:", person.lastName);

// 5.2 Getters dan Setters dengan Validasi
class Temperature {
  constructor(celsius) {
    this._celsius = celsius;
  }

  // Getter untuk Celsius
  get celsius() {
    return this._celsius;
  }

  // Setter dengan validasi
  set celsius(value) {
    if (value < -273.15) {
      throw new Error("Temperature below absolute zero is not possible");
    }
    this._celsius = value;
  }

  // Getter untuk Fahrenheit
  get fahrenheit() {
    return (this._celsius * 9) / 5 + 32;
  }

  // Setter untuk Fahrenheit
  set fahrenheit(value) {
    this.celsius = ((value - 32) * 5) / 9; // Convert to celsius
  }

  // Getter untuk Kelvin
  get kelvin() {
    return this._celsius + 273.15;
  }

  set kelvin(value) {
    this.celsius = value - 273.15;
  }
}

console.log("\n5.2 Temperature Conversion:");
const temp = new Temperature(25);
console.log(`${temp.celsius}°C = ${temp.fahrenheit}°F = ${temp.kelvin}K`);

temp.fahrenheit = 100;
console.log(`After setting to 100°F: ${temp.celsius}°C`);

// 5.3 Practical Example: Product dengan Discount
class ProductWithDiscount {
  #basePrice;
  #discountPercent;

  constructor(name, basePrice) {
    this.name = name;
    this.#basePrice = basePrice;
    this.#discountPercent = 0;
  }

  get price() {
    return this.#basePrice;
  }

  set price(value) {
    if (value < 0) {
      throw new Error("Price cannot be negative");
    }
    this.#basePrice = value;
  }

  get discount() {
    return this.#discountPercent;
  }

  set discount(percent) {
    if (percent < 0 || percent > 100) {
      throw new Error("Discount must be between 0 and 100");
    }
    this.#discountPercent = percent;
  }

  get finalPrice() {
    return this.#basePrice * (1 - this.#discountPercent / 100);
  }

  get savings() {
    return this.#basePrice - this.finalPrice;
  }

  toString() {
    if (this.#discountPercent > 0) {
      return `${this.name}: Rp ${this.#basePrice.toLocaleString(
        "id-ID"
      )} → Rp ${this.finalPrice.toLocaleString("id-ID")} (Save ${
        this.#discountPercent
      }%)`;
    }
    return `${this.name}: Rp ${this.#basePrice.toLocaleString("id-ID")}`;
  }
}

console.log("\n5.3 Product with Discount:");
const product = new ProductWithDiscount("Laptop", 15000000);
console.log(product.toString());

product.discount = 20;
console.log(product.toString());
console.log("You save:", `Rp ${product.savings.toLocaleString("id-ID")}`);

console.log("\n=== 6. STATIC METHODS DAN PROPERTIES ===\n");

// 6.1 Static Methods dan Properties
class MathHelper {
  static PI = 3.14159;
  static E = 2.71828;

  static add(a, b) {
    return a + b;
  }

  static subtract(a, b) {
    return a - b;
  }

  static multiply(a, b) {
    return a * b;
  }

  static divide(a, b) {
    if (b === 0) throw new Error("Cannot divide by zero");
    return a / b;
  }

  static circleArea(radius) {
    return this.PI * radius ** 2;
  }

  static circleCircumference(radius) {
    return 2 * this.PI * radius;
  }
}

console.log("6.1 Static Methods - Math Helper:");
console.log("PI:", MathHelper.PI);
console.log("Add 5 + 3:", MathHelper.add(5, 3));
console.log("Circle area (r=10):", MathHelper.circleArea(10));
console.log("Circle circumference (r=10):", MathHelper.circleCircumference(10));

// Tidak bisa dipanggil dari instance
// const helper = new MathHelper();
// helper.add(5, 3);  // ❌ Error!

// 6.2 Static Counter untuk Instances
class User_WithCounter {
  static #userCount = 0; // Private static field
  static #users = []; // Private static field

  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.id = ++User_WithCounter.#userCount;
    User_WithCounter.#users.push(this);
  }

  static getUserCount() {
    return User_WithCounter.#userCount;
  }

  static getAllUsers() {
    return User_WithCounter.#users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
    }));
  }

  static findUserById(id) {
    return User_WithCounter.#users.find((u) => u.id === id);
  }

  static findUserByEmail(email) {
    return User_WithCounter.#users.find((u) => u.email === email);
  }
}

console.log("\n6.2 Static Counter:");
const u1 = new User_WithCounter("John", "john@example.com");
const u2 = new User_WithCounter("Jane", "jane@example.com");
const u3 = new User_WithCounter("Bob", "bob@example.com");

console.log("Total users:", User_WithCounter.getUserCount());
console.log("All users:", User_WithCounter.getAllUsers());
console.log("Find user ID 2:", User_WithCounter.findUserById(2));

// 6.3 Factory Pattern dengan Static Method
class Product_Factory {
  constructor(id, name, price, type) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.type = type;
  }

  // Static factory methods
  static createElectronics(id, name, price, warranty) {
    const product = new Product_Factory(id, name, price, "electronics");
    product.warranty = warranty;
    return product;
  }

  static createBook(id, name, price, author) {
    const product = new Product_Factory(id, name, price, "book");
    product.author = author;
    return product;
  }

  static createClothing(id, name, price, size) {
    const product = new Product_Factory(id, name, price, "clothing");
    product.size = size;
    return product;
  }
}

console.log("\n6.3 Factory Pattern:");
const prod1 = Product_Factory.createElectronics(
  "E001",
  "Laptop",
  15000000,
  "2 years"
);
const prod2 = Product_Factory.createBook(
  "B001",
  "Clean Code",
  350000,
  "Robert Martin"
);
const prod3 = Product_Factory.createClothing("C001", "T-Shirt", 150000, "L");

console.log(prod1);
console.log(prod2);
console.log(prod3);

console.log("\n=== 7. THIS KEYWORD ===\n");

// 7.1 this dalam Method
class Counter {
  constructor() {
    this.count = 0;
  }

  increment() {
    this.count++;
    console.log(`Count: ${this.count}`);
  }

  decrement() {
    this.count--;
    console.log(`Count: ${this.count}`);
  }

  reset() {
    this.count = 0;
    console.log("Counter reset");
  }
}

console.log("7.1 this dalam Method:");
const counter = new Counter();
counter.increment();
counter.increment();
counter.decrement();

// 7.2 Masalah this saat Pass Method sebagai Callback
console.log("\n7.2 Masalah this dalam Callback:");
const btn = {
  text: "Click me",
  click() {
    console.log(`Button "${this.text}" clicked`);
  },
};

btn.click(); // ✅ Works fine

// Simulasi callback (this hilang!)
const callback = btn.click;
// callback();  // ❌ this.text is undefined!

// 7.3 Solution 1: Arrow Function
const btn2 = {
  text: "Click me",
  click: function () {
    // Arrow function tidak punya this sendiri, pakai parent scope
    setTimeout(() => {
      console.log(`Button "${this.text}" clicked (arrow function)`);
    }, 100);
  },
};

btn2.click(); // ✅ Works!

// 7.4 Solution 2: bind()
const btn3 = {
  text: "Click me",
  click() {
    console.log(`Button "${this.text}" clicked`);
  },
};

const boundClick = btn3.click.bind(btn3);
setTimeout(boundClick, 200); // ✅ Works!

// 7.5 call() dan apply()
console.log("\n7.5 call() dan apply():");
function greet(greeting, punctuation) {
  console.log(`${greeting}, I'm ${this.name}${punctuation}`);
}

const person1 = { name: "John" };
const person2 = { name: "Jane" };

greet.call(person1, "Hello", "!"); // call dengan individual arguments
greet.apply(person2, ["Hi", "!!"]); // apply dengan array

console.log("\n=== 8. CONTOH LENGKAP: E-COMMERCE SYSTEM ===\n");

// Complete E-Commerce System dengan OOP
class ECommerceProduct {
  static #productCount = 0;
  #discount = 0;

  constructor(id, name, price, stock, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
    this.category = category;
    this.createdAt = new Date();
    ECommerceProduct.#productCount++;
  }

  get finalPrice() {
    return this.price * (1 - this.#discount / 100);
  }

  set discount(percent) {
    if (percent < 0 || percent > 100) {
      throw new Error("Discount must be between 0-100");
    }
    this.#discount = percent;
  }

  get discountPercent() {
    return this.#discount;
  }

  isAvailable() {
    return this.stock > 0;
  }

  static getTotalProducts() {
    return ECommerceProduct.#productCount;
  }
}

class ShoppingCart {
  #items = [];

  addItem(product, quantity) {
    if (!product.isAvailable()) {
      throw new Error(`${product.name} is out of stock`);
    }

    if (quantity > product.stock) {
      throw new Error(`Only ${product.stock} ${product.name} available`);
    }

    const existingItem = this.#items.find(
      (item) => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.#items.push({ product, quantity });
    }

    return `Added ${quantity}x ${product.name} to cart`;
  }

  removeItem(productId) {
    const index = this.#items.findIndex(
      (item) => item.product.id === productId
    );
    if (index !== -1) {
      const removed = this.#items.splice(index, 1)[0];
      return `Removed ${removed.product.name} from cart`;
    }
    return "Product not found in cart";
  }

  get items() {
    return this.#items.map((item) => ({
      product: item.product.name,
      quantity: item.quantity,
      price: item.product.finalPrice,
      subtotal: item.product.finalPrice * item.quantity,
    }));
  }

  get total() {
    return this.#items.reduce((sum, item) => {
      return sum + item.product.finalPrice * item.quantity;
    }, 0);
  }

  get itemCount() {
    return this.#items.reduce((sum, item) => sum + item.quantity, 0);
  }

  clear() {
    this.#items = [];
    return "Cart cleared";
  }
}

class Customer {
  #orderHistory = [];

  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.cart = new ShoppingCart();
  }

  checkout() {
    if (this.cart.itemCount === 0) {
      throw new Error("Cart is empty");
    }

    const order = {
      items: this.cart.items,
      total: this.cart.total,
      date: new Date(),
    };

    this.#orderHistory.push(order);
    this.cart.clear();

    return `Order placed successfully! Total: Rp ${order.total.toLocaleString(
      "id-ID"
    )}`;
  }

  getOrderHistory() {
    return this.#orderHistory.map((order, index) => ({
      orderNumber: index + 1,
      date: order.date.toLocaleString("id-ID"),
      items: order.items.length,
      total: `Rp ${order.total.toLocaleString("id-ID")}`,
    }));
  }
}

// Demo E-Commerce System
console.log("8. Complete E-Commerce Demo:");

// Create products
const laptop2 = new ECommerceProduct(
  "P001",
  "Laptop",
  15000000,
  10,
  "Electronics"
);
const mouse2 = new ECommerceProduct("P002", "Mouse", 500000, 50, "Electronics");
const keyboard2 = new ECommerceProduct(
  "P003",
  "Keyboard",
  1000000,
  30,
  "Electronics"
);

// Apply discount
laptop2.discount = 10;
mouse2.discount = 5;

console.log(`\nProducts (${ECommerceProduct.getTotalProducts()} total):`);
console.log(
  `- ${laptop2.name}: Rp ${laptop2.finalPrice.toLocaleString("id-ID")} (${
    laptop2.discountPercent
  }% off)`
);
console.log(
  `- ${mouse2.name}: Rp ${mouse2.finalPrice.toLocaleString("id-ID")} (${
    mouse2.discountPercent
  }% off)`
);
console.log(
  `- ${keyboard2.name}: Rp ${keyboard2.finalPrice.toLocaleString("id-ID")}`
);

// Create customer
const customer = new Customer("John Doe", "john@example.com");

// Add to cart
console.log("\n" + customer.cart.addItem(laptop2, 1));
console.log(customer.cart.addItem(mouse2, 2));
console.log(customer.cart.addItem(keyboard2, 1));

// View cart
console.log("\nShopping Cart:");
console.log(customer.cart.items);
console.log(`Total items: ${customer.cart.itemCount}`);
console.log(`Total price: Rp ${customer.cart.total.toLocaleString("id-ID")}`);

// Checkout
console.log("\n" + customer.checkout());

// Add more and checkout again
customer.cart.addItem(mouse2, 3);
customer.checkout();

// View order history
console.log("\nOrder History:");
console.log(customer.getOrderHistory());

console.log("\n=== SELESAI ===");
console.log("Anda telah mempelajari semua konsep OOP dalam JavaScript!");
console.log("Lanjutkan ke: Async Programming");
