# 📚 Error Handling dalam JavaScript

## 🎯 Tujuan Pembelajaran

Setelah mempelajari materi ini, Anda akan memahami:

- Jenis-jenis error di JavaScript
- Try-catch-finally statement
- Throwing custom errors
- Error handling best practices
- Error handling dalam async code
- Error logging dan debugging

---

## 📖 Penjelasan Fundamental

### Apa itu Error Handling?

**Error Handling** adalah cara menangani kesalahan yang terjadi saat program berjalan, sehingga program tidak crash dan bisa memberikan feedback yang berguna ke user.

**Analogi:** Error handling seperti airbag di mobil. Ketika terjadi kecelakaan (error), airbag melindungi Anda (program) dari kerusakan fatal dan memberikan cara untuk recovery.

**Kenapa Error Handling Penting?**

1. **Prevent crashes** - Program tidak tiba-tiba berhenti
2. **User experience** - Memberikan pesan error yang jelas
3. **Debugging** - Memudahkan mencari sumber masalah
4. **Security** - Tidak expose sensitive information dalam error
5. **Reliability** - Program lebih robust dan reliable

---

## 🚨 Jenis-Jenis Error di JavaScript

### 1. **SyntaxError** - Error dalam penulisan kode

```javascript
// Missing closing bracket
function test() {
  console.log("Hello"
} // ❌ SyntaxError: missing ) after argument list
```

### 2. **ReferenceError** - Variabel tidak ditemukan

```javascript
console.log(nonExistentVariable);
// ❌ ReferenceError: nonExistentVariable is not defined
```

### 3. **TypeError** - Operasi pada tipe yang salah

```javascript
const num = 42;
num.toUpperCase();
// ❌ TypeError: num.toUpperCase is not a function

null.someMethod();
// ❌ TypeError: Cannot read property 'someMethod' of null
```

### 4. **RangeError** - Nilai di luar range

```javascript
const arr = new Array(-1);
// ❌ RangeError: Invalid array length

function recursion() {
  recursion();
}
recursion();
// ❌ RangeError: Maximum call stack size exceeded
```

### 5. **URIError** - Error dalam encode/decode URI

```javascript
decodeURIComponent("%");
// ❌ URIError: URI malformed
```

### 6. **EvalError** - Error dalam eval() (jarang digunakan)

```javascript
// Deprecated, tidak digunakan di modern JavaScript
```

---

## 🛡️ Try-Catch-Finally

### Basic Syntax

```javascript
try {
  // Kode yang mungkin error
  riskyOperation();
} catch (error) {
  // Handling error
  console.error("Error occurred:", error);
} finally {
  // Selalu dijalankan (opsional)
  cleanup();
}
```

### 1. **Try Block** - Kode yang dipantau

```javascript
try {
  const result = 10 / 0; // Tidak error, hasilnya Infinity
  console.log(result);

  const obj = null;
  console.log(obj.name); // ❌ Error di sini

  console.log("Ini tidak akan dijalankan");
} catch (error) {
  console.error("Caught:", error.message);
}
```

### 2. **Catch Block** - Menangkap error

```javascript
try {
  throw new Error("Something went wrong");
} catch (error) {
  console.log("Error name:", error.name); // "Error"
  console.log("Error message:", error.message); // "Something went wrong"
  console.log("Error stack:", error.stack); // Stack trace
}
```

### 3. **Finally Block** - Selalu dijalankan

```javascript
function readFile(filename) {
  let file = null;

  try {
    file = openFile(filename);
    return processFile(file);
  } catch (error) {
    console.error("Error reading file:", error);
    return null;
  } finally {
    // Cleanup - selalu dijalankan meskipun ada return
    if (file) {
      closeFile(file);
    }
    console.log("Cleanup completed");
  }
}
```

---

## 🎯 Throwing Errors

### 1. **throw Statement** - Melempar error

```javascript
function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

try {
  const result = divide(10, 0);
} catch (error) {
  console.error(error.message); // "Cannot divide by zero"
}
```

### 2. **Throw Primitive Values** (Tidak disarankan)

```javascript
throw "Error message"; // String
throw 42; // Number
throw true; // Boolean
throw { message: "Error" }; // Object

// ❌ Tidak disarankan! Gunakan Error object
```

### 3. **Built-in Error Types**

```javascript
// Generic Error
throw new Error("Generic error");

// Specific error types
throw new TypeError("Expected string");
throw new RangeError("Value out of range");
throw new ReferenceError("Variable not found");
```

---

## 🎨 Custom Errors

### Membuat Custom Error Class

```javascript
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

class DatabaseError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "DatabaseError";
    this.code = code;
  }
}

class NotFoundError extends Error {
  constructor(resource) {
    super(`${resource} not found`);
    this.name = "NotFoundError";
    this.statusCode = 404;
  }
}

// Usage
function validateEmail(email) {
  if (!email.includes("@")) {
    throw new ValidationError("Invalid email format");
  }
  return true;
}

try {
  validateEmail("invalid-email");
} catch (error) {
  if (error instanceof ValidationError) {
    console.error("Validation failed:", error.message);
  }
}
```

---

## 🔄 Error Handling dalam Async Code

### 1. **Try-Catch dengan Async/Await**

```javascript
async function fetchData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error; // Re-throw jika perlu
  }
}

// Usage
async function getData() {
  try {
    const data = await fetchData("https://api.example.com/data");
    console.log(data);
  } catch (error) {
    console.error("Failed to get data:", error.message);
  }
}
```

### 2. **Catch dengan Promises**

```javascript
function fetchData(url) {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error("Error:", error);
      throw error;
    });
}

// Usage
fetchData("https://api.example.com/data")
  .then((data) => console.log(data))
  .catch((error) => console.error("Failed:", error));
```

### 3. **Error Handling dengan Promise.all()**

```javascript
async function fetchMultiple() {
  try {
    const [users, posts, comments] = await Promise.all([
      fetch("/api/users"),
      fetch("/api/posts"),
      fetch("/api/comments"),
    ]);

    return { users, posts, comments };
  } catch (error) {
    // Jika salah satu gagal, semua gagal
    console.error("One of the requests failed:", error);
    throw error;
  }
}
```

### 4. **Graceful Error Handling dengan allSettled()**

```javascript
async function fetchMultipleGraceful() {
  const results = await Promise.allSettled([
    fetch("/api/users"),
    fetch("/api/posts"),
    fetch("/api/comments"),
  ]);

  const successful = results.filter((r) => r.status === "fulfilled");
  const failed = results.filter((r) => r.status === "rejected");

  if (failed.length > 0) {
    console.warn(`${failed.length} requests failed`);
  }

  return successful.map((r) => r.value);
}
```

---

## 🎓 Error Handling Patterns

### 1. **Error-First Callback Pattern** (Node.js style)

```javascript
function readFile(filename, callback) {
  // Simulate async operation
  setTimeout(() => {
    if (!filename) {
      callback(new Error("Filename is required"), null);
    } else {
      callback(null, { content: "File content" });
    }
  }, 100);
}

// Usage
readFile("test.txt", (error, data) => {
  if (error) {
    console.error("Error:", error.message);
    return;
  }
  console.log("Data:", data);
});
```

### 2. **Result Pattern** (Go-style)

```javascript
function divide(a, b) {
  if (b === 0) {
    return { success: false, error: "Cannot divide by zero" };
  }
  return { success: true, data: a / b };
}

// Usage
const result = divide(10, 2);
if (!result.success) {
  console.error("Error:", result.error);
} else {
  console.log("Result:", result.data);
}
```

### 3. **Either Pattern** (Functional programming)

```javascript
class Either {
  constructor(value, isRight = true) {
    this.value = value;
    this.isRight = isRight;
  }

  static right(value) {
    return new Either(value, true);
  }

  static left(value) {
    return new Either(value, false);
  }

  map(fn) {
    return this.isRight ? Either.right(fn(this.value)) : this;
  }

  fold(leftFn, rightFn) {
    return this.isRight ? rightFn(this.value) : leftFn(this.value);
  }
}

function divide(a, b) {
  return b === 0 ? Either.left("Cannot divide by zero") : Either.right(a / b);
}

// Usage
divide(10, 2)
  .map((x) => x * 2)
  .fold(
    (error) => console.error("Error:", error),
    (result) => console.log("Result:", result)
  );
```

---

## 💡 Best Practices

### 1. **Catch Specific Errors**

```javascript
// ✅ Good - Catch specific errors
try {
  riskyOperation();
} catch (error) {
  if (error instanceof ValidationError) {
    // Handle validation error
  } else if (error instanceof DatabaseError) {
    // Handle database error
  } else {
    // Handle unexpected error
    throw error;
  }
}

// ❌ Bad - Catch all tanpa handling
try {
  riskyOperation();
} catch (error) {
  // Do nothing
}
```

### 2. **Provide Context in Error Messages**

```javascript
// ✅ Good - Clear and specific
throw new Error(`Failed to fetch user with ID ${userId}: ${error.message}`);

// ❌ Bad - Vague
throw new Error("Error");
```

### 3. **Don't Expose Sensitive Information**

```javascript
// ✅ Good - Safe error message
catch (error) {
  console.error("Database error occurred");
  return { error: "Internal server error" };
}

// ❌ Bad - Exposing details
catch (error) {
  return { error: error.stack }; // Expose stack trace!
}
```

### 4. **Log Errors Properly**

```javascript
// ✅ Good - Structured logging
catch (error) {
  logger.error({
    message: error.message,
    stack: error.stack,
    timestamp: new Date(),
    userId: currentUser.id
  });
}

// ❌ Bad - No logging
catch (error) {
  // Silent failure
}
```

### 5. **Use Finally for Cleanup**

```javascript
// ✅ Good - Cleanup in finally
let connection;
try {
  connection = await database.connect();
  await connection.query(sql);
} catch (error) {
  console.error("Query failed:", error);
} finally {
  if (connection) {
    await connection.close(); // Always cleanup
  }
}
```

### 6. **Don't Use Try-Catch for Control Flow**

```javascript
// ❌ Bad - Using errors for control flow
try {
  const user = users.find((u) => u.id === userId);
  if (!user) throw new Error("Not found");
  return user;
} catch (error) {
  return null;
}

// ✅ Good - Use regular conditions
const user = users.find((u) => u.id === userId);
return user || null;
```

---

## 🎓 Syntax Penting yang Harus Dikuasai

| Syntax                       | Kegunaan                | Contoh                            |
| ---------------------------- | ----------------------- | --------------------------------- |
| `try { ... }`                | Blok kode yang dipantau | `try { riskyCode(); }`            |
| `catch (error) { ... }`      | Tangkap error           | `catch (e) { console.error(e); }` |
| `finally { ... }`            | Selalu dijalankan       | `finally { cleanup(); }`          |
| `throw new Error(msg)`       | Lempar error            | `throw new Error("Failed");`      |
| `error.message`              | Pesan error             | `console.log(error.message);`     |
| `error.name`                 | Nama error              | `console.log(error.name);`        |
| `error.stack`                | Stack trace             | `console.log(error.stack);`       |
| `error instanceof ErrorType` | Cek tipe error          | `if (error instanceof TypeError)` |

---

## 📝 Contoh Kasus Nyata: User Registration

```javascript
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
    this.statusCode = 400;
  }
}

class DatabaseError extends Error {
  constructor(message) {
    super(message);
    this.name = "DatabaseError";
    this.statusCode = 500;
  }
}

async function registerUser(userData) {
  try {
    // 1. Validate input
    if (!userData.email) {
      throw new ValidationError("email", "Email is required");
    }
    if (!userData.email.includes("@")) {
      throw new ValidationError("email", "Invalid email format");
    }
    if (!userData.password || userData.password.length < 8) {
      throw new ValidationError(
        "password",
        "Password must be at least 8 characters"
      );
    }

    // 2. Check if user exists
    const existingUser = await database.findUser(userData.email);
    if (existingUser) {
      throw new ValidationError("email", "Email already registered");
    }

    // 3. Create user
    const user = await database.createUser(userData);

    return {
      success: true,
      data: { id: user.id, email: user.email },
    };
  } catch (error) {
    // Handle different error types
    if (error instanceof ValidationError) {
      return {
        success: false,
        error: {
          type: "validation",
          field: error.field,
          message: error.message,
        },
      };
    }

    if (error instanceof DatabaseError) {
      // Log untuk developer
      console.error("Database error:", error);

      // Return generic message untuk user
      return {
        success: false,
        error: {
          type: "server",
          message: "Server error. Please try again later.",
        },
      };
    }

    // Unexpected error
    console.error("Unexpected error:", error);
    throw error;
  }
}
```

---

## ❓ Pertanyaan Umum (FAQ)

**Q: Kapan harus menggunakan try-catch?**
A: Gunakan untuk operasi yang mungkin error (API calls, file operations, parsing JSON, dll). Tidak perlu untuk operasi biasa.

**Q: Apakah try-catch mempengaruhi performance?**
A: Ya, sedikit. Tapi prioritaskan reliability. Gunakan di tempat yang tepat, jangan wrap semua kode.

**Q: Haruskah semua error di-catch?**
A: Tidak. Biarkan error unexpected bubble up. Catch hanya error yang bisa Anda handle dengan baik.

**Q: Apa bedanya throw dan return error?**
A: `throw` untuk exceptional conditions (error). `return` untuk normal flow. Throw memberhentikan eksekusi, return tidak.

---

## 🔗 Lihat Juga

- [Async Programming](../1.1-JavaScript-Fundamentals/04-Async-Programming.md)
- [Functions dan Scope](../1.1-JavaScript-Fundamentals/02-Functions-and-Scope.md)
- [Testing](../../Fase-2-Backend-Core/2.4-Testing/01-Unit-Testing.md)

---

## 📚 Referensi

- [MDN Web Docs - Error](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)
- [MDN Web Docs - try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)
