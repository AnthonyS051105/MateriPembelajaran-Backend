/**
 * ==========================================
 * EXPRESS.JS COMPREHENSIVE EXAMPLES
 * ==========================================
 *
 * File ini berisi contoh lengkap penggunaan Express.js
 * mulai dari basic hingga advanced concepts.
 *
 * Cara menjalankan:
 * 1. Install dependencies: npm install express
 * 2. Jalankan file: node 01-express-examples.js
 * 3. Buka browser: http://localhost:3000
 */

// ==========================================
// 1. IMPORT DAN SETUP DASAR
// ==========================================

// Import Express module
const express = require("express");

// Membuat instance aplikasi Express
// app adalah object utama yang akan kita gunakan
const app = express();

// Set port - gunakan PORT dari environment variable atau default 3000
const PORT = process.env.PORT || 3000;

// ==========================================
// 2. MIDDLEWARE SETUP
// ==========================================

/**
 * express.json() - Middleware untuk parsing JSON request body
 * Tanpa ini, req.body akan undefined saat terima JSON data
 */
app.use(express.json());

/**
 * express.urlencoded() - Middleware untuk parsing URL-encoded data
 * Biasanya digunakan untuk form HTML submission
 * extended: true artinya bisa parse nested objects
 */
app.use(express.urlencoded({ extended: true }));

/**
 * Custom Logger Middleware
 * Middleware ini akan dijalankan untuk SETIAP request
 * Berguna untuk debugging dan monitoring
 */
app.use((req, res, next) => {
  // Catat timestamp, HTTP method, dan URL yang diakses
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);

  // next() WAJIB dipanggil untuk melanjutkan ke middleware/route berikutnya
  // Jika tidak memanggil next(), request akan "tergantung" dan tidak ada response
  next();
});

// ==========================================
// 3. BASIC ROUTES
// ==========================================

/**
 * ROUTE 1: Homepage (GET)
 * - Method: GET (mengambil data)
 * - Path: / (root)
 * - Handler: function dengan parameter (req, res)
 */
app.get("/", (req, res) => {
  // res.send() mengirim response text/html
  res.send(`
    <h1>🚀 Express.js Learning API</h1>
    <p>Welcome to Express.js comprehensive examples!</p>
    <h3>Available Endpoints:</h3>
    <ul>
      <li>GET / - Homepage (this page)</li>
      <li>GET /api/hello - Simple JSON response</li>
      <li>GET /api/users - Get all users</li>
      <li>GET /api/users/:id - Get user by ID</li>
      <li>GET /api/search?name=xxx&age=yyy - Search with query params</li>
      <li>POST /api/users - Create new user</li>
      <li>PUT /api/users/:id - Update user</li>
      <li>PATCH /api/users/:id - Partial update user</li>
      <li>DELETE /api/users/:id - Delete user</li>
      <li>GET /api/error - Error handling example</li>
    </ul>
  `);
});

/**
 * ROUTE 2: Simple JSON Response
 * Mendemonstrasikan penggunaan res.json() untuk mengirim JSON
 */
app.get("/api/hello", (req, res) => {
  // res.json() automatically sets Content-Type: application/json
  res.json({
    message: "Hello from Express.js!",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

// ==========================================
// 4. WORKING WITH DATA (In-Memory Database)
// ==========================================

/**
 * Simulasi database - array of objects
 * Dalam production, ini akan diganti dengan database real (MongoDB, PostgreSQL, etc.)
 */
let users = [
  { id: 1, name: "John Doe", email: "john@example.com", age: 28 },
  { id: 2, name: "Jane Smith", email: "jane@example.com", age: 32 },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", age: 45 },
];

// ID counter untuk auto-increment
let nextId = 4;

// ==========================================
// 5. CRUD OPERATIONS
// ==========================================

/**
 * GET ALL USERS
 * Endpoint: GET /api/users
 * Response: Array of all users
 */
app.get("/api/users", (req, res) => {
  // Kirim semua users sebagai JSON
  res.json({
    success: true,
    count: users.length,
    data: users,
  });
});

/**
 * GET USER BY ID (Route Parameters)
 * Endpoint: GET /api/users/:id
 *
 * :id adalah route parameter - nilai dinamis di URL
 * Contoh: /api/users/1 akan mengambil user dengan id = 1
 */
app.get("/api/users/:id", (req, res) => {
  // req.params berisi semua route parameters
  // parseInt() mengubah string menjadi number
  const userId = parseInt(req.params.id);

  // Cari user dengan id yang sesuai
  const user = users.find((u) => u.id === userId);

  // Jika user tidak ditemukan
  if (!user) {
    // Status 404 = Not Found
    return res.status(404).json({
      success: false,
      error: `User with id ${userId} not found`,
    });
  }

  // Jika user ditemukan, kirim data user
  res.json({
    success: true,
    data: user,
  });
});

/**
 * SEARCH USERS (Query Parameters)
 * Endpoint: GET /api/search?name=john&age=25
 *
 * Query parameters digunakan untuk filtering/searching
 * Format: ?key1=value1&key2=value2
 */
app.get("/api/search", (req, res) => {
  // req.query berisi semua query parameters sebagai object
  const { name, age } = req.query;

  console.log("Search params:", { name, age });

  // Filter users berdasarkan query parameters
  let results = users;

  // Jika name parameter ada, filter by name (case-insensitive)
  if (name) {
    results = results.filter((user) =>
      user.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  // Jika age parameter ada, filter by age
  if (age) {
    const ageNum = parseInt(age);
    results = results.filter((user) => user.age === ageNum);
  }

  res.json({
    success: true,
    searchParams: { name, age },
    count: results.length,
    data: results,
  });
});

/**
 * CREATE NEW USER (POST Request)
 * Endpoint: POST /api/users
 * Body: { "name": "...", "email": "...", "age": ... }
 *
 * POST digunakan untuk membuat resource baru
 */
app.post("/api/users", (req, res) => {
  // req.body berisi data yang dikirim client (sudah di-parse oleh express.json())
  const { name, email, age } = req.body;

  // ========================================
  // VALIDASI INPUT (sangat penting!)
  // ========================================

  // Validasi: name harus ada
  if (!name) {
    return res.status(400).json({
      success: false,
      error: "Name is required",
    });
  }

  // Validasi: email harus ada dan valid
  if (!email || !email.includes("@")) {
    return res.status(400).json({
      success: false,
      error: "Valid email is required",
    });
  }

  // Validasi: age harus ada dan harus number
  if (!age || typeof age !== "number" || age < 0) {
    return res.status(400).json({
      success: false,
      error: "Age must be a positive number",
    });
  }

  // Validasi: email harus unique
  const emailExists = users.some((u) => u.email === email);
  if (emailExists) {
    return res.status(400).json({
      success: false,
      error: "Email already exists",
    });
  }

  // Buat user baru
  const newUser = {
    id: nextId++, // Auto-increment ID
    name,
    email,
    age,
  };

  // Tambahkan ke array users
  users.push(newUser);

  // Status 201 = Created (untuk resource baru)
  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
});

/**
 * UPDATE USER (PUT Request - Full Update)
 * Endpoint: PUT /api/users/:id
 * Body: { "name": "...", "email": "...", "age": ... }
 *
 * PUT mengganti SELURUH resource
 * Semua field harus disertakan
 */
app.put("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const { name, email, age } = req.body;

  // Cari index user di array
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      error: "User not found",
    });
  }

  // Validasi semua field (PUT butuh semua field)
  if (!name || !email || !age) {
    return res.status(400).json({
      success: false,
      error: "Name, email, and age are required for PUT request",
    });
  }

  // Update user (replace completely)
  users[userIndex] = {
    id: userId, // Keep the same ID
    name,
    email,
    age,
  };

  res.json({
    success: true,
    message: "User updated successfully",
    data: users[userIndex],
  });
});

/**
 * PARTIAL UPDATE USER (PATCH Request)
 * Endpoint: PATCH /api/users/:id
 * Body: { "name": "..." } (hanya field yang ingin diupdate)
 *
 * PATCH hanya update field yang disertakan
 * Field lain tetap tidak berubah
 */
app.patch("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const updates = req.body;

  // Cari user
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      error: "User not found",
    });
  }

  // Validasi: minimal ada 1 field untuk update
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      error: "At least one field to update is required",
    });
  }

  // Validasi email jika ada
  if (updates.email && !updates.email.includes("@")) {
    return res.status(400).json({
      success: false,
      error: "Invalid email format",
    });
  }

  // Update hanya field yang disertakan (spread operator)
  users[userIndex] = {
    ...users[userIndex], // Keep existing fields
    ...updates, // Override with new values
  };

  res.json({
    success: true,
    message: "User updated successfully",
    data: users[userIndex],
  });
});

/**
 * DELETE USER
 * Endpoint: DELETE /api/users/:id
 *
 * DELETE menghapus resource
 */
app.delete("/api/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);

  // Cari index user
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      error: "User not found",
    });
  }

  // Simpan data user yang akan dihapus (untuk response)
  const deletedUser = users[userIndex];

  // Hapus user dari array
  users.splice(userIndex, 1);

  res.json({
    success: true,
    message: "User deleted successfully",
    data: deletedUser,
  });
});

// ==========================================
// 6. ERROR HANDLING
// ==========================================

/**
 * Route yang sengaja throw error
 * Untuk mendemonstrasikan error handling
 */
app.get("/api/error", (req, res) => {
  // Throw error secara sengaja
  throw new Error("This is a deliberate error for testing!");
});

/**
 * 404 Handler - Route tidak ditemukan
 * HARUS ditempatkan SETELAH semua routes
 * Karena Express menjalankan middleware secara berurutan
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
    requestedUrl: req.url,
    availableEndpoints: [
      "GET /",
      "GET /api/hello",
      "GET /api/users",
      "GET /api/users/:id",
      "POST /api/users",
      "PUT /api/users/:id",
      "PATCH /api/users/:id",
      "DELETE /api/users/:id",
    ],
  });
});

/**
 * Global Error Handler
 * HARUS memiliki 4 parameters: (err, req, res, next)
 * Express mengenali ini sebagai error handler dari jumlah parameternya
 * HARUS ditempatkan PALING AKHIR setelah semua routes dan middleware
 */
app.use((err, req, res, next) => {
  // Log error ke console (untuk debugging)
  console.error("Error occurred:");
  console.error(err.stack);

  // Kirim response error ke client
  res.status(500).json({
    success: false,
    error: "Internal Server Error",
    message: err.message,
    // Dalam production, jangan expose stack trace
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// ==========================================
// 7. START SERVER
// ==========================================

/**
 * app.listen() menjalankan server
 * Parameter 1: PORT number
 * Parameter 2: Callback function (dipanggil ketika server berhasil start)
 */
app.listen(PORT, () => {
  console.log("=".repeat(50));
  console.log("🚀 Express.js Server is running!");
  console.log("=".repeat(50));
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`⏰ Started at: ${new Date().toISOString()}`);
  console.log(`🔧 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log("=".repeat(50));
  console.log("\n✅ Server ready to accept requests!\n");
  console.log("📚 Try these commands in another terminal:");
  console.log(`   curl http://localhost:${PORT}/api/users`);
  console.log(`   curl http://localhost:${PORT}/api/users/1`);
  console.log(
    `   curl -X POST http://localhost:${PORT}/api/users -H "Content-Type: application/json" -d '{"name":"Test","email":"test@example.com","age":25}'`
  );
  console.log("\n💡 Press Ctrl+C to stop the server\n");
});

/**
 * ==========================================
 * TESTING GUIDE
 * ==========================================
 *
 * Gunakan salah satu tools berikut untuk testing:
 *
 * 1. CURL (Command Line):
 *
 *    # GET all users
 *    curl http://localhost:3000/api/users
 *
 *    # GET user by ID
 *    curl http://localhost:3000/api/users/1
 *
 *    # POST create new user
 *    curl -X POST http://localhost:3000/api/users \
 *      -H "Content-Type: application/json" \
 *      -d '{"name":"Alice","email":"alice@example.com","age":30}'
 *
 *    # PUT update user
 *    curl -X PUT http://localhost:3000/api/users/1 \
 *      -H "Content-Type: application/json" \
 *      -d '{"name":"John Updated","email":"john.new@example.com","age":29}'
 *
 *    # PATCH partial update
 *    curl -X PATCH http://localhost:3000/api/users/1 \
 *      -H "Content-Type: application/json" \
 *      -d '{"age":35}'
 *
 *    # DELETE user
 *    curl -X DELETE http://localhost:3000/api/users/1
 *
 *    # Search with query params
 *    curl "http://localhost:3000/api/search?name=john"
 *
 * 2. POSTMAN atau Insomnia (GUI Tools)
 *    - Lebih mudah untuk testing API
 *    - Bisa save collections
 *
 * 3. Browser (untuk GET requests)
 *    - Buka: http://localhost:3000
 *    - Buka: http://localhost:3000/api/users
 *
 * ==========================================
 * KEY TAKEAWAYS
 * ==========================================
 *
 * 1. ✅ Express.js mempermudah pembuatan HTTP server
 * 2. ✅ Middleware dijalankan secara berurutan (order matters!)
 * 3. ✅ Routing menentukan response berdasarkan URL + HTTP method
 * 4. ✅ req.params untuk route parameters (/users/:id)
 * 5. ✅ req.query untuk query strings (?name=john)
 * 6. ✅ req.body untuk request body (POST/PUT/PATCH)
 * 7. ✅ Selalu validasi input dari user
 * 8. ✅ Gunakan proper HTTP status codes
 * 9. ✅ Error handling yang baik penting untuk production
 * 10. ✅ next() diperlukan untuk melanjutkan middleware chain
 *
 * ==========================================
 * NEXT STEPS
 * ==========================================
 *
 * Setelah memahami basics ini, pelajari:
 * 1. Middleware lebih dalam (file 02-middleware-examples.js)
 * 2. Router untuk organisasi code yang lebih baik
 * 3. Database integration (MongoDB, PostgreSQL)
 * 4. Authentication & Authorization
 * 5. Security best practices
 * 6. Testing dengan Jest/Supertest
 * 7. Deployment ke production
 */
