/**
 * ==========================================
 * MIDDLEWARE AND ROUTING COMPREHENSIVE EXAMPLES
 * ==========================================
 *
 * File ini berisi contoh lengkap penggunaan Middleware dan Routing
 * di Express.js dengan berbagai pattern dan use cases.
 *
 * Cara menjalankan:
 * 1. Install dependencies: npm install express
 * 2. Jalankan file: node 02-middleware-examples.js
 * 3. Test dengan curl, Postman, atau browser
 */

const express = require("express");
const app = express();
const PORT = process.env.PORT || 3001;

// ==========================================
// 1. BUILT-IN MIDDLEWARE
// ==========================================

/**
 * express.json()
 * Parse incoming requests with JSON payloads
 * Tanpa ini, req.body akan undefined untuk JSON data
 */
app.use(express.json());

/**
 * express.urlencoded()
 * Parse incoming requests with URL-encoded payloads
 * Biasa digunakan untuk HTML form submissions
 */
app.use(express.urlencoded({ extended: true }));

/**
 * express.static()
 * Serve static files (HTML, CSS, JS, images)
 * Files di folder 'public' bisa diakses langsung via URL
 *
 * Contoh: jika ada file public/style.css
 * Bisa diakses via: http://localhost:3001/style.css
 */
// app.use(express.static('public'));

// ==========================================
// 2. CUSTOM APPLICATION-LEVEL MIDDLEWARE
// ==========================================

/**
 * MIDDLEWARE 1: Request Logger
 * Log setiap incoming request dengan detail
 * Berguna untuk debugging dan monitoring
 */
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const ip = req.ip;

  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);

  // PENTING: Panggil next() untuk melanjutkan ke middleware berikutnya
  next();
};

// Apply ke semua routes
app.use(requestLogger);

/**
 * MIDDLEWARE 2: Request Timer
 * Mengukur berapa lama waktu yang dibutuhkan untuk memproses request
 */
const requestTimer = (req, res, next) => {
  // Simpan waktu mulai di request object
  req.startTime = Date.now();

  // Event 'finish' dipanggil ketika response selesai dikirim
  res.on("finish", () => {
    const duration = Date.now() - req.startTime;
    console.log(`⏱️  Request completed in ${duration}ms`);
  });

  next();
};

app.use(requestTimer);

/**
 * MIDDLEWARE 3: Request ID Generator
 * Generate unique ID untuk setiap request
 * Berguna untuk tracking dan debugging
 */
const requestIdGenerator = (req, res, next) => {
  // Generate random ID
  req.id = Math.random().toString(36).substring(7);

  // Set response header
  res.setHeader("X-Request-ID", req.id);

  console.log(`🆔 Request ID: ${req.id}`);
  next();
};

app.use(requestIdGenerator);

/**
 * MIDDLEWARE 4: Security Headers
 * Menambahkan security headers untuk melindungi aplikasi
 */
const securityHeaders = (req, res, next) => {
  // Mencegah browser meng-cache sensitive data
  res.setHeader(
    "Cache-Control",
    "no-store, no-cache, must-revalidate, private"
  );

  // Mencegah XSS attacks
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");

  // Content Security Policy
  res.setHeader("Content-Security-Policy", "default-src 'self'");

  next();
};

app.use(securityHeaders);

// ==========================================
// 3. CONDITIONAL MIDDLEWARE
// ==========================================

/**
 * MIDDLEWARE 5: Path-Specific Middleware
 * Hanya dijalankan untuk path yang dimulai dengan /api
 */
app.use("/api", (req, res, next) => {
  console.log("🔹 API Route accessed");
  next();
});

// ==========================================
// 4. AUTHENTICATION & AUTHORIZATION MIDDLEWARE
// ==========================================

/**
 * MIDDLEWARE 6: Mock Authentication
 * Simulasi pengecekan authentication token
 * Dalam production, ini akan memeriksa JWT token atau session
 */
const authenticateUser = (req, res, next) => {
  // Ambil token dari Authorization header
  const token = req.headers.authorization;

  console.log("🔐 Checking authentication...");

  // Jika tidak ada token
  if (!token) {
    return res.status(401).json({
      success: false,
      error: "Unauthorized - No token provided",
      message: "Please provide Authorization header",
    });
  }

  // Simulasi validasi token (dalam real app, verify JWT)
  if (token !== "Bearer valid-token-123") {
    return res.status(401).json({
      success: false,
      error: "Unauthorized - Invalid token",
    });
  }

  // Token valid - simpan user info di request object
  req.user = {
    id: 1,
    username: "john_doe",
    role: "admin",
  };

  console.log("✅ User authenticated:", req.user.username);

  // Lanjutkan ke middleware/route berikutnya
  next();
};

/**
 * MIDDLEWARE 7: Authorization (Role-Based)
 * Memeriksa apakah user memiliki role tertentu
 * Middleware ini harus dijalankan SETELAH authenticateUser
 */
const authorizeRole = (...allowedRoles) => {
  // Return middleware function
  return (req, res, next) => {
    console.log("🔑 Checking authorization...");

    // Pastikan user sudah authenticated
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized - Please authenticate first",
      });
    }

    // Cek apakah user role ada di allowedRoles
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: "Forbidden - Insufficient permissions",
        requiredRoles: allowedRoles,
        userRole: req.user.role,
      });
    }

    console.log("✅ User authorized");
    next();
  };
};

// ==========================================
// 5. VALIDATION MIDDLEWARE
// ==========================================

/**
 * MIDDLEWARE 8: Body Validation
 * Validasi request body untuk create user
 */
const validateUserCreation = (req, res, next) => {
  const { name, email, age } = req.body;
  const errors = [];

  console.log("🔍 Validating user data...");

  // Validasi name
  if (!name) {
    errors.push("Name is required");
  } else if (name.length < 3) {
    errors.push("Name must be at least 3 characters");
  }

  // Validasi email
  if (!email) {
    errors.push("Email is required");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("Invalid email format");
  }

  // Validasi age
  if (age === undefined) {
    errors.push("Age is required");
  } else if (typeof age !== "number") {
    errors.push("Age must be a number");
  } else if (age < 0 || age > 150) {
    errors.push("Age must be between 0 and 150");
  }

  // Jika ada error, kirim response error
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors: errors,
    });
  }

  console.log("✅ Validation passed");
  next();
};

/**
 * MIDDLEWARE 9: ID Parameter Validation
 * Validasi bahwa ID adalah angka yang valid
 */
const validateId = (req, res, next) => {
  const id = parseInt(req.params.id);

  if (isNaN(id) || id < 1) {
    return res.status(400).json({
      success: false,
      error: "Invalid ID format",
      message: "ID must be a positive number",
    });
  }

  // Simpan parsed ID ke request
  req.parsedId = id;
  next();
};

// ==========================================
// 6. RATE LIMITING MIDDLEWARE
// ==========================================

/**
 * MIDDLEWARE 10: Simple Rate Limiter
 * Membatasi jumlah request per IP address
 * Dalam production, gunakan library seperti express-rate-limit
 */
const requestCounts = {}; // Menyimpan counter per IP

const rateLimiter = (limit = 10, windowMs = 60000) => {
  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();

    // Inisialisasi tracking untuk IP ini jika belum ada
    if (!requestCounts[ip]) {
      requestCounts[ip] = {
        count: 0,
        resetTime: now + windowMs,
      };
    }

    // Reset counter jika window sudah expired
    if (now > requestCounts[ip].resetTime) {
      requestCounts[ip] = {
        count: 0,
        resetTime: now + windowMs,
      };
    }

    // Increment counter
    requestCounts[ip].count++;

    // Set response headers untuk rate limit info
    res.setHeader("X-RateLimit-Limit", limit);
    res.setHeader(
      "X-RateLimit-Remaining",
      Math.max(0, limit - requestCounts[ip].count)
    );
    res.setHeader(
      "X-RateLimit-Reset",
      new Date(requestCounts[ip].resetTime).toISOString()
    );

    // Cek apakah sudah melebihi limit
    if (requestCounts[ip].count > limit) {
      const retryAfter = Math.ceil((requestCounts[ip].resetTime - now) / 1000);

      return res.status(429).json({
        success: false,
        error: "Too Many Requests",
        message: `Rate limit exceeded. Try again in ${retryAfter} seconds`,
        retryAfter: retryAfter,
      });
    }

    console.log(
      `📊 Rate limit: ${requestCounts[ip].count}/${limit} for IP ${ip}`
    );
    next();
  };
};

// Apply rate limiter ke semua API routes (10 requests per minute)
app.use("/api", rateLimiter(10, 60000));

// ==========================================
// 7. ERROR HANDLING MIDDLEWARE FOR ASYNC
// ==========================================

/**
 * MIDDLEWARE 11: Async Wrapper
 * Wrapper untuk async functions agar error ter-catch otomatis
 * Tanpa ini, error di async function bisa crash server
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// ==========================================
// 8. SIMPLE DATA STORE
// ==========================================

let users = [
  { id: 1, name: "John Doe", email: "john@example.com", age: 28 },
  { id: 2, name: "Jane Smith", email: "jane@example.com", age: 32 },
];
let nextId = 3;

// ==========================================
// 9. ROUTES WITH MIDDLEWARE
// ==========================================

/**
 * ROUTE 1: Homepage - No special middleware
 */
app.get("/", (req, res) => {
  res.send(`
    <h1>🎯 Middleware & Routing Examples</h1>
    <h3>Test Authentication:</h3>
    <ul>
      <li>GET /api/public - No auth required</li>
      <li>GET /api/protected - Requires auth token</li>
      <li>GET /api/admin - Requires admin role</li>
    </ul>
    <h3>Test Validation:</h3>
    <ul>
      <li>POST /api/users - Create user (requires validation)</li>
      <li>GET /api/users/:id - Get user by ID (validates ID)</li>
    </ul>
    <h3>Test Rate Limiting:</h3>
    <ul>
      <li>Make 10+ requests to any /api/* endpoint within 1 minute</li>
    </ul>
    <h3>Authentication Test Commands:</h3>
    <pre>
# Without token (will fail)
curl http://localhost:3001/api/protected

# With valid token (will succeed)
curl -H "Authorization: Bearer valid-token-123" http://localhost:3001/api/protected

# Admin endpoint
curl -H "Authorization: Bearer valid-token-123" http://localhost:3001/api/admin
    </pre>
  `);
});

/**
 * ROUTE 2: Public endpoint - no authentication
 */
app.get("/api/public", (req, res) => {
  res.json({
    success: true,
    message: "This is a public endpoint",
    accessLevel: "public",
  });
});

/**
 * ROUTE 3: Protected endpoint - requires authentication
 * Menggunakan authenticateUser middleware
 */
app.get("/api/protected", authenticateUser, (req, res) => {
  res.json({
    success: true,
    message: "This is a protected endpoint",
    user: req.user,
    accessLevel: "authenticated",
  });
});

/**
 * ROUTE 4: Admin endpoint - requires authentication + admin role
 * Chain multiple middleware: authenticateUser -> authorizeRole
 */
app.get("/api/admin", authenticateUser, authorizeRole("admin"), (req, res) => {
  res.json({
    success: true,
    message: "This is an admin-only endpoint",
    user: req.user,
    accessLevel: "admin",
  });
});

/**
 * ROUTE 5: Get all users - with authentication
 */
app.get("/api/users", authenticateUser, (req, res) => {
  res.json({
    success: true,
    count: users.length,
    data: users,
  });
});

/**
 * ROUTE 6: Get user by ID - with authentication and ID validation
 */
app.get("/api/users/:id", authenticateUser, validateId, (req, res) => {
  const user = users.find((u) => u.id === req.parsedId);

  if (!user) {
    return res.status(404).json({
      success: false,
      error: "User not found",
    });
  }

  res.json({
    success: true,
    data: user,
  });
});

/**
 * ROUTE 7: Create user - with multiple middleware
 * Middleware chain: authenticateUser -> authorizeRole -> validateUserCreation
 */
app.post(
  "/api/users",
  authenticateUser,
  authorizeRole("admin"),
  validateUserCreation,
  (req, res) => {
    const { name, email, age } = req.body;

    // Cek duplicate email
    if (users.some((u) => u.email === email)) {
      return res.status(400).json({
        success: false,
        error: "Email already exists",
      });
    }

    const newUser = {
      id: nextId++,
      name,
      email,
      age,
    };

    users.push(newUser);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: newUser,
    });
  }
);

/**
 * ROUTE 8: Async operation example
 * Mendemonstrasikan penggunaan asyncHandler untuk async functions
 */
app.get(
  "/api/async-example",
  asyncHandler(async (req, res) => {
    // Simulasi async operation (e.g., database query)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simulasi error (uncomment untuk test error handling)
    // throw new Error('Simulated async error');

    res.json({
      success: true,
      message: "Async operation completed",
      timestamp: new Date().toISOString(),
    });
  })
);

// ==========================================
// 10. EXPRESS ROUTER EXAMPLE
// ==========================================

/**
 * Router untuk blog posts
 * Router adalah mini-application yang bisa digunakan untuk modularisasi
 */
const blogRouter = express.Router();

// Middleware khusus untuk blog router
blogRouter.use((req, res, next) => {
  console.log("📝 Blog router middleware");
  next();
});

// Blog routes
blogRouter.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Blog posts list",
    data: [
      { id: 1, title: "First Post", author: "John" },
      { id: 2, title: "Second Post", author: "Jane" },
    ],
  });
});

blogRouter.get("/:id", (req, res) => {
  res.json({
    success: true,
    message: "Blog post detail",
    data: {
      id: req.params.id,
      title: "Post Title",
      content: "Post content...",
    },
  });
});

// Mount blog router di /api/blog
app.use("/api/blog", blogRouter);

// ==========================================
// 11. CHAINABLE ROUTES (app.route())
// ==========================================

/**
 * Route chaining untuk path yang sama
 * Lebih clean daripada menulis app.get, app.post, dst terpisah
 */
app
  .route("/api/products")
  .get((req, res) => {
    res.json({ message: "Get all products" });
  })
  .post((req, res) => {
    res.json({ message: "Create product" });
  });

app
  .route("/api/products/:id")
  .get((req, res) => {
    res.json({ message: `Get product ${req.params.id}` });
  })
  .put((req, res) => {
    res.json({ message: `Update product ${req.params.id}` });
  })
  .delete((req, res) => {
    res.json({ message: `Delete product ${req.params.id}` });
  });

// ==========================================
// 12. WILDCARD AND REGEX ROUTES
// ==========================================

/**
 * Wildcard routes
 */
app.get("/api/files/*", (req, res) => {
  // req.params[0] berisi path setelah /api/files/
  const filePath = req.params[0];
  res.json({
    message: "File access",
    path: filePath,
  });
});

/**
 * Regex route - hanya menerima numeric ID
 */
app.get("/api/items/:id(\\d+)", (req, res) => {
  res.json({
    message: "Item detail",
    id: req.params.id,
    note: "ID must be numeric",
  });
});

// ==========================================
// 13. ERROR ROUTES
// ==========================================

/**
 * Route yang sengaja throw error (untuk testing error handler)
 */
app.get("/api/error", (req, res) => {
  throw new Error("This is a deliberate error for testing!");
});

/**
 * Route async error
 */
app.get(
  "/api/async-error",
  asyncHandler(async (req, res) => {
    // Simulasi async operation yang error
    await new Promise((resolve) => setTimeout(resolve, 500));
    throw new Error("Async error occurred!");
  })
);

// ==========================================
// 14. 404 HANDLER (Must be after all routes)
// ==========================================

/**
 * 404 Not Found Handler
 * Ini akan dijalankan jika tidak ada route yang match
 * HARUS ditempatkan SETELAH semua routes
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
    requestedUrl: req.originalUrl,
    method: req.method,
    message: "The requested endpoint does not exist",
  });
});

// ==========================================
// 15. ERROR HANDLER (Must be last)
// ==========================================

/**
 * Global Error Handler
 * HARUS memiliki 4 parameters: (err, req, res, next)
 * HARUS ditempatkan PALING AKHIR setelah semua middleware dan routes
 */
app.use((err, req, res, next) => {
  console.error("❌ Error occurred:");
  console.error("Message:", err.message);
  console.error("Stack:", err.stack);

  // Tentukan status code
  const statusCode = err.statusCode || 500;

  // Kirim error response
  res.status(statusCode).json({
    success: false,
    error: err.message || "Internal Server Error",
    // Hanya tampilkan stack trace di development
    ...(process.env.NODE_ENV === "development" && {
      stack: err.stack,
      requestId: req.id,
    }),
  });
});

// ==========================================
// 16. START SERVER
// ==========================================

app.listen(PORT, () => {
  console.log("=".repeat(60));
  console.log("🚀 MIDDLEWARE & ROUTING SERVER RUNNING");
  console.log("=".repeat(60));
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`⏰ Started: ${new Date().toISOString()}`);
  console.log("=".repeat(60));
  console.log("\n📚 Middleware Applied (in order):");
  console.log("   1. express.json() - Parse JSON body");
  console.log("   2. express.urlencoded() - Parse URL-encoded body");
  console.log("   3. requestLogger - Log all requests");
  console.log("   4. requestTimer - Measure request duration");
  console.log("   5. requestIdGenerator - Generate unique request ID");
  console.log("   6. securityHeaders - Add security headers");
  console.log("   7. rateLimiter - Rate limiting (10 req/min)");
  console.log("   8. Routes with specific middleware");
  console.log("   9. 404 Handler");
  console.log("   10. Error Handler");
  console.log("\n🧪 Test Commands:");
  console.log("   # Public endpoint:");
  console.log("   curl http://localhost:3001/api/public\n");
  console.log("   # Protected endpoint (with auth):");
  console.log(
    '   curl -H "Authorization: Bearer valid-token-123" http://localhost:3001/api/protected\n'
  );
  console.log("   # Admin endpoint:");
  console.log(
    '   curl -H "Authorization: Bearer valid-token-123" http://localhost:3001/api/admin\n'
  );
  console.log("   # Create user (needs auth + validation):");
  console.log("   curl -X POST http://localhost:3001/api/users \\");
  console.log('     -H "Authorization: Bearer valid-token-123" \\');
  console.log('     -H "Content-Type: application/json" \\');
  console.log(
    '     -d \'{"name":"Alice","email":"alice@example.com","age":30}\'\n'
  );
  console.log("   # Test rate limiting (run this 11 times quickly):");
  console.log(
    "   for i in {1..11}; do curl http://localhost:3001/api/public; done\n"
  );
  console.log("💡 Press Ctrl+C to stop\n");
});

/**
 * ==========================================
 * KEY CONCEPTS DEMONSTRATED
 * ==========================================
 *
 * 1. MIDDLEWARE TYPES:
 *    ✅ Built-in (express.json, express.urlencoded)
 *    ✅ Application-level (app.use)
 *    ✅ Router-level (router.use)
 *    ✅ Error-handling (4 parameters)
 *    ✅ Third-party (in comments)
 *
 * 2. MIDDLEWARE PATTERNS:
 *    ✅ Logging
 *    ✅ Authentication
 *    ✅ Authorization
 *    ✅ Validation
 *    ✅ Rate Limiting
 *    ✅ Security Headers
 *    ✅ Request Timing
 *
 * 3. ROUTING TECHNIQUES:
 *    ✅ Basic routes
 *    ✅ Route parameters
 *    ✅ Query parameters
 *    ✅ Multiple middleware per route
 *    ✅ Express Router
 *    ✅ Route chaining (app.route)
 *    ✅ Wildcard routes
 *    ✅ Regex routes
 *
 * 4. BEST PRACTICES:
 *    ✅ Middleware order matters
 *    ✅ Always call next() or send response
 *    ✅ Error handling for async functions
 *    ✅ Input validation
 *    ✅ Proper HTTP status codes
 *    ✅ Security headers
 *    ✅ Rate limiting
 *    ✅ Logging and monitoring
 *
 * 5. COMMON MISTAKES AVOIDED:
 *    ✅ Forgetting next()
 *    ✅ Sending response after next()
 *    ✅ Wrong error handler signature
 *    ✅ Error handler not at the end
 *    ✅ Unhandled promise rejections
 *
 * ==========================================
 * EXERCISE IDEAS
 * ==========================================
 *
 * 1. Add CORS middleware
 * 2. Implement JWT token validation (instead of mock)
 * 3. Add request/response body size limiter
 * 4. Create custom validation middleware for other entities
 * 5. Add compression middleware
 * 6. Implement API versioning (v1, v2)
 * 7. Add request caching middleware
 * 8. Create audit log middleware
 * 9. Add IP whitelist/blacklist middleware
 * 10. Implement API key authentication
 */
