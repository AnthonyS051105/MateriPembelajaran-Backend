# Middleware and Routing

## 📚 Pengenalan Middleware

Middleware adalah fungsi yang memiliki akses ke request object (req), response object (res), dan fungsi middleware berikutnya dalam siklus request-response aplikasi. Middleware adalah jantung dari Express.js dan sangat powerful untuk membangun aplikasi yang scalable.

### 🎯 Apa itu Middleware?

**Definisi Sederhana:** Middleware adalah "perantara" yang dijalankan antara request client dan response server.

**Analogi Restoran:**
Bayangkan Anda memesan makanan di restoran:

1. **Waiter** menerima pesanan (Middleware 1)
2. **Quality Control** memeriksa pesanan valid (Middleware 2)
3. **Chef** memasak makanan (Route Handler)
4. **Server** mengantar makanan (Response)

Setiap tahap adalah middleware yang bisa:

- Memodifikasi request
- Memodifikasi response
- Menghentikan request chain
- Memanggil middleware berikutnya

---

## 🔧 Jenis-Jenis Middleware

### 1. **Application-Level Middleware**

Middleware yang di-bind ke instance app menggunakan `app.use()` atau `app.METHOD()`

```javascript
// Dijalankan untuk SEMUA routes
app.use((req, res, next) => {
  console.log("Time:", Date.now());
  next();
});

// Dijalankan untuk path tertentu
app.use("/api", (req, res, next) => {
  console.log("API Route accessed");
  next();
});
```

### 2. **Router-Level Middleware**

Sama seperti application-level, tapi di-bind ke `express.Router()`

```javascript
const router = express.Router();

router.use((req, res, next) => {
  console.log("Router middleware");
  next();
});
```

### 3. **Built-in Middleware**

Middleware yang sudah tersedia di Express

```javascript
express.json(); // Parse JSON body
express.urlencoded(); // Parse URL-encoded body
express.static("public"); // Serve static files
express.raw(); // Parse raw body
express.text(); // Parse text body
```

### 4. **Third-Party Middleware**

Middleware dari package eksternal

```javascript
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

app.use(cors()); // Enable CORS
app.use(helmet()); // Security headers
app.use(morgan("dev")); // HTTP request logger
```

### 5. **Error-Handling Middleware**

Middleware khusus untuk menangani error (4 parameters)

```javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});
```

---

## 🎓 Konsep Penting Middleware

### 1. **Middleware Stack**

Middleware dieksekusi secara berurutan sesuai urutan deklarasi

```javascript
app.use(middleware1); // Dijalankan pertama
app.use(middleware2); // Dijalankan kedua
app.use(middleware3); // Dijalankan ketiga
```

**PENTING:** Order matters! Middleware dijalankan dari atas ke bawah.

### 2. **next() Function**

`next()` adalah fungsi untuk melanjutkan ke middleware berikutnya.

```javascript
// Benar - memanggil next()
app.use((req, res, next) => {
  console.log("Middleware 1");
  next(); // Lanjut ke middleware berikutnya
});

// Salah - tidak memanggil next()
app.use((req, res, next) => {
  console.log("Middleware 2");
  // Request akan "hang" karena tidak ada next() atau response
});
```

**Kapan TIDAK perlu next():**

- Ketika Anda mengirim response (`res.send()`, `res.json()`, dll)
- Ketika terjadi error dan ingin skip semua middleware (`next(error)`)

### 3. **next() dengan Parameter**

```javascript
next(); // Lanjut ke middleware normal berikutnya
next("route"); // Skip middleware di stack ini, lanjut ke route berikutnya
next(error); // Lanjut ke error handling middleware
```

---

## 🛣️ Routing Deep Dive

### 1. **Basic Routing**

```javascript
app.METHOD(PATH, HANDLER);
```

- **METHOD:** HTTP method (get, post, put, delete, dll)
- **PATH:** URL path
- **HANDLER:** Callback function

### 2. **Route Parameters**

Parameter dinamis di URL

```javascript
// Single parameter
app.get("/users/:id", (req, res) => {
  console.log(req.params.id);
});

// Multiple parameters
app.get("/users/:userId/posts/:postId", (req, res) => {
  console.log(req.params.userId);
  console.log(req.params.postId);
});

// Optional parameter (?)
app.get("/users/:id/:name?", (req, res) => {
  // name is optional
});
```

### 3. **Route Patterns**

Express mendukung pattern matching:

```javascript
// Match abecd, abcd
app.get("/ab?cd", handler);

// Match abcd, abbcd, abbbcd, dll
app.get("/ab+cd", handler);

// Match abcd, abxcd, ab123cd, dll
app.get("/ab*cd", handler);

// Match /users/123, /users/abc
app.get("/users/:id([0-9]+)", handler); // Only numbers

// Regular expression
app.get(/.*fly$/, handler); // End with "fly"
```

### 4. **Route Handlers (Multiple Callbacks)**

```javascript
// Single callback
app.get("/user", (req, res) => {
  res.send("User");
});

// Multiple callbacks
app.get(
  "/user",
  function (req, res, next) {
    console.log("First handler");
    next();
  },
  function (req, res) {
    res.send("Second handler");
  }
);

// Array of callbacks
const cb1 = (req, res, next) => {
  console.log("Callback 1");
  next();
};

const cb2 = (req, res) => {
  res.send("Callback 2");
};

app.get("/user", [cb1, cb2]);
```

### 5. **app.route() - Chainable Route**

Membuat route chain untuk path yang sama:

```javascript
app
  .route("/book")
  .get((req, res) => {
    res.send("Get a book");
  })
  .post((req, res) => {
    res.send("Add a book");
  })
  .put((req, res) => {
    res.send("Update a book");
  });
```

---

## 📦 Express Router

Router adalah mini-application yang hanya memiliki middleware dan routing functions.

### Keuntungan Router:

1. ✅ Modularisasi code
2. ✅ Organisasi lebih baik
3. ✅ Reusable
4. ✅ Maintainable

### Basic Router Usage:

```javascript
// routes/users.js
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Users list");
});

router.get("/:id", (req, res) => {
  res.send("User detail");
});

module.exports = router;

// app.js
const userRouter = require("./routes/users");
app.use("/users", userRouter);
```

---

## 🔐 Common Middleware Patterns

### 1. **Authentication Middleware**

```javascript
const authenticateUser = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  // Verify token
  try {
    req.user = verifyToken(token);
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

// Gunakan di route tertentu
app.get("/protected", authenticateUser, (req, res) => {
  res.json({ message: "Protected data", user: req.user });
});
```

### 2. **Validation Middleware**

```javascript
const validateUser = (req, res, next) => {
  const { name, email } = req.body;

  if (!name || name.length < 3) {
    return res.status(400).json({
      error: "Name must be at least 3 characters",
    });
  }

  if (!email || !email.includes("@")) {
    return res.status(400).json({
      error: "Invalid email",
    });
  }

  next();
};

app.post("/users", validateUser, createUser);
```

### 3. **Logging Middleware**

```javascript
const logger = (req, res, next) => {
  const start = Date.now();

  // Log setelah response selesai
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} ${res.statusCode} - ${duration}ms`);
  });

  next();
};
```

### 4. **Rate Limiting Middleware**

```javascript
const rateLimit = {};

const rateLimiter = (req, res, next) => {
  const ip = req.ip;
  const now = Date.now();

  if (!rateLimit[ip]) {
    rateLimit[ip] = { count: 1, resetTime: now + 60000 };
  } else if (now > rateLimit[ip].resetTime) {
    rateLimit[ip] = { count: 1, resetTime: now + 60000 };
  } else if (rateLimit[ip].count >= 100) {
    return res.status(429).json({
      error: "Too many requests",
    });
  } else {
    rateLimit[ip].count++;
  }

  next();
};
```

---

## 🎯 Best Practices

### 1. **Middleware Order**

```javascript
// ✅ CORRECT ORDER
app.use(cors()); // 1. CORS first
app.use(helmet()); // 2. Security headers
app.use(morgan("dev")); // 3. Logging
app.use(express.json()); // 4. Body parsing
app.use(authenticateUser); // 5. Authentication
app.use("/api", apiRoutes); // 6. Routes
app.use(notFoundHandler); // 7. 404 handler
app.use(errorHandler); // 8. Error handler (last!)
```

### 2. **Async Middleware**

```javascript
// ❌ WRONG - error tidak tertangkap
app.get("/users", async (req, res) => {
  const users = await User.find(); // Jika error, app crash!
  res.json(users);
});

// ✅ CORRECT - dengan try-catch
app.get("/users", async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    next(error); // Pass ke error handler
  }
});

// ✅ BETTER - wrapper function
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

app.get(
  "/users",
  asyncHandler(async (req, res) => {
    const users = await User.find();
    res.json(users);
  })
);
```

### 3. **Conditional Middleware**

```javascript
// Apply middleware hanya untuk environment tertentu
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Apply middleware hanya untuk route tertentu
app.use("/api", authenticateUser);
```

### 4. **Middleware Composition**

```javascript
// Gabungkan multiple middleware
const protect = [authenticateUser, authorizeRole("admin"), validateRequest];

app.post("/admin/users", protect, createUser);
```

---

## 📊 Middleware Execution Flow

```
Client Request
      ↓
app.use(middleware1)     ← Global middleware
      ↓
app.use('/api', middleware2)  ← Path-specific middleware
      ↓
app.get('/api/users', middleware3, handler)  ← Route middleware
      ↓
Route Handler (controller)
      ↓
Response to Client
      ↓
(If error occurs)
      ↓
Error Handling Middleware
```

---

## 🚨 Common Mistakes

### 1. **Forgetting next()**

```javascript
// ❌ Request akan hang
app.use((req, res, next) => {
  console.log("Middleware");
  // Missing next()!
});
```

### 2. **Sending Response After next()**

```javascript
// ❌ Error: Cannot set headers after they are sent
app.use((req, res, next) => {
  res.send("Response");
  next(); // Jangan call next() setelah response!
});
```

### 3. **Wrong Error Handler Signature**

```javascript
// ❌ Tidak akan berfungsi sebagai error handler
app.use((err, req, res) => {
  // Missing 'next' parameter
  res.status(500).send(err.message);
});

// ✅ Correct - harus 4 parameters
app.use((err, req, res, next) => {
  res.status(500).send(err.message);
});
```

### 4. **Error Handler Not at the End**

```javascript
// ❌ Error handler harus paling akhir
app.use(errorHandler);
app.use("/api", routes); // Routes tidak akan tercapai jika ada error
```

---

## 📝 Summary

### Key Points:

1. ✅ **Middleware** adalah fungsi yang dieksekusi antara request dan response
2. ✅ **Order matters** - middleware dijalankan sesuai urutan deklarasi
3. ✅ **next()** wajib dipanggil untuk melanjutkan middleware chain
4. ✅ **Router** membantu modularisasi dan organisasi code
5. ✅ **Error handler** harus 4 parameters dan ditempatkan paling akhir
6. ✅ **Async middleware** harus menggunakan try-catch atau wrapper
7. ✅ Middleware bisa digunakan untuk: authentication, validation, logging, error handling, dll

### Middleware Types:

- 🔹 Application-level
- 🔹 Router-level
- 🔹 Built-in
- 🔹 Third-party
- 🔹 Error-handling

**Next Step:** Lihat implementasi lengkap di `02-middleware-examples.js`!
