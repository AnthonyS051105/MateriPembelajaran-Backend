/**
 * ==========================================
 * FASTIFY FRAMEWORK COMPREHENSIVE EXAMPLES
 * ==========================================
 *
 * File ini berisi contoh lengkap penggunaan Fastify Framework
 * dengan focus pada performance, schema validation, dan plugin system.
 *
 * Cara menjalankan:
 * 1. Install dependencies: npm install fastify
 * 2. Jalankan file: node 03-fastify-examples.js
 * 3. Test dengan curl, Postman, atau browser
 */

// ==========================================
// 1. FASTIFY SETUP
// ==========================================

/**
 * Import Fastify
 * Fastify adalah function yang return instance
 */
const fastify = require("fastify")({
  // Enable built-in logger (menggunakan Pino - very fast logger)
  logger: {
    level: "info", // Log level: trace, debug, info, warn, error, fatal
    prettyPrint: true, // Format output untuk development (disable di production)
  },

  // Ignore trailing slash - /users dan /users/ dianggap sama
  ignoreTrailingSlash: true,

  // Case insensitive routing
  caseSensitive: false,

  // Request ID header name (untuk tracking requests)
  requestIdHeader: "x-request-id",

  // Max request body size (default: 1048576 = 1MB)
  bodyLimit: 1048576,

  // Disable request logging (kita akan custom)
  disableRequestLogging: false,
});

const PORT = process.env.PORT || 3002;

// ==========================================
// 2. SCHEMAS DEFINITION (REUSABLE)
// ==========================================

/**
 * JSON Schema untuk User
 * Schema digunakan untuk validation DAN serialization (faster response)
 */
const userSchema = {
  type: "object",
  required: ["name", "email", "age"], // Required fields
  properties: {
    name: {
      type: "string",
      minLength: 3, // Minimal 3 karakter
      maxLength: 50, // Maksimal 50 karakter
    },
    email: {
      type: "string",
      format: "email", // Must be valid email format
    },
    age: {
      type: "number",
      minimum: 0,
      maximum: 150,
    },
  },
};

/**
 * Response schema untuk single user
 */
const userResponseSchema = {
  type: "object",
  properties: {
    success: { type: "boolean" },
    data: {
      type: "object",
      properties: {
        id: { type: "number" },
        name: { type: "string" },
        email: { type: "string" },
        age: { type: "number" },
      },
    },
  },
};

/**
 * Response schema untuk array of users
 */
const usersListResponseSchema = {
  type: "object",
  properties: {
    success: { type: "boolean" },
    count: { type: "number" },
    data: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "number" },
          name: { type: "string" },
          email: { type: "string" },
          age: { type: "number" },
        },
      },
    },
  },
};

/**
 * Error response schema
 */
const errorResponseSchema = {
  type: "object",
  properties: {
    success: { type: "boolean" },
    error: { type: "string" },
    message: { type: "string" },
  },
};

// ==========================================
// 3. DATA STORE (In-Memory Database)
// ==========================================

let users = [
  { id: 1, name: "John Doe", email: "john@example.com", age: 28 },
  { id: 2, name: "Jane Smith", email: "jane@example.com", age: 32 },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", age: 45 },
];

let nextId = 4;

// ==========================================
// 4. DECORATORS (Shared Utilities)
// ==========================================

/**
 * Decorator: Tambahkan utility function ke Fastify instance
 * Bisa diakses via fastify.findUser atau request.server.findUser
 */
fastify.decorate("findUser", function (id) {
  return users.find((u) => u.id === id);
});

/**
 * Decorate Request: Tambahkan property ke request object
 * Berguna untuk attach data yang akan digunakan di handler
 */
fastify.decorateRequest("user", null);

/**
 * Decorate Reply: Tambahkan custom method ke reply object
 * Standardize response format
 */
fastify.decorateReply("success", function (data, statusCode = 200) {
  this.code(statusCode).send({
    success: true,
    data: data,
  });
});

fastify.decorateReply("error", function (message, statusCode = 400) {
  this.code(statusCode).send({
    success: false,
    error: message,
  });
});

// ==========================================
// 5. HOOKS (Lifecycle Events)
// ==========================================

/**
 * HOOK 1: onRequest
 * Dipanggil paling awal, sebelum routing dan parsing
 * Berguna untuk: logging, rate limiting, security checks
 */
fastify.addHook("onRequest", async (request, reply) => {
  // Log incoming request
  request.log.info(
    {
      method: request.method,
      url: request.url,
      requestId: request.id,
      ip: request.ip,
    },
    "Incoming request"
  );

  // Tambahkan custom header
  reply.header("X-Powered-By", "Fastify");
});

/**
 * HOOK 2: preHandler
 * Dipanggil sebelum route handler, setelah validation
 * Berguna untuk: authentication, authorization
 */
fastify.addHook("preHandler", async (request, reply) => {
  // Log setelah validation berhasil
  request.log.debug("Request validated, executing handler");

  // Bisa akses request.body, request.params, request.query
  // karena sudah di-parse dan di-validate
});

/**
 * HOOK 3: onResponse
 * Dipanggil setelah response dikirim
 * Berguna untuk: audit logging, metrics
 */
fastify.addHook("onResponse", async (request, reply) => {
  request.log.info(
    {
      method: request.method,
      url: request.url,
      statusCode: reply.statusCode,
      responseTime: reply.getResponseTime(),
    },
    "Request completed"
  );
});

/**
 * HOOK 4: onError
 * Dipanggil ketika terjadi error
 * Berguna untuk: error logging, monitoring
 */
fastify.addHook("onError", async (request, reply, error) => {
  request.log.error(
    {
      error: error.message,
      stack: error.stack,
      requestId: request.id,
    },
    "Request error"
  );
});

// ==========================================
// 6. BASIC ROUTES
// ==========================================

/**
 * ROUTE 1: Homepage
 * Basic route tanpa schema
 */
fastify.get("/", async (request, reply) => {
  // Return object akan otomatis di-serialize ke JSON
  return {
    message: "🚀 Fastify Framework Examples",
    version: "1.0.0",
    endpoints: {
      users: "GET /api/users - Get all users",
      user: "GET /api/users/:id - Get user by ID",
      create: "POST /api/users - Create new user",
      update: "PUT /api/users/:id - Update user",
      delete: "DELETE /api/users/:id - Delete user",
      search: "GET /api/search?name=xxx - Search users",
      protected: "GET /api/protected - Protected route (needs auth)",
      error: "GET /api/error - Trigger error example",
    },
    documentation: "Open http://localhost:3002 to see all endpoints",
  };
});

/**
 * ROUTE 2: Health Check
 * Digunakan untuk monitoring/load balancer
 */
fastify.get(
  "/health",
  {
    // Schema untuk response
    schema: {
      response: {
        200: {
          type: "object",
          properties: {
            status: { type: "string" },
            timestamp: { type: "string" },
            uptime: { type: "number" },
          },
        },
      },
    },
  },
  async (request, reply) => {
    return {
      status: "healthy",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
);

// ==========================================
// 7. ROUTES WITH SCHEMA VALIDATION
// ==========================================

/**
 * ROUTE 3: Get All Users
 * Dengan response schema untuk fast serialization
 */
fastify.get(
  "/api/users",
  {
    // Schema definition
    schema: {
      // Query string schema (untuk filtering nanti)
      querystring: {
        type: "object",
        properties: {
          limit: { type: "number", minimum: 1, maximum: 100 },
          offset: { type: "number", minimum: 0 },
        },
      },
      // Response schema
      response: {
        200: usersListResponseSchema,
      },
    },
  },
  async (request, reply) => {
    // Fastify sudah validate querystring sesuai schema
    const { limit = 10, offset = 0 } = request.query;

    // Slice untuk pagination
    const paginatedUsers = users.slice(offset, offset + limit);

    // Return akan otomatis di-serialize menggunakan response schema
    // Ini JAUH lebih cepat dari JSON.stringify biasa
    return {
      success: true,
      count: users.length,
      data: paginatedUsers,
    };
  }
);

/**
 * ROUTE 4: Get User by ID
 * Route parameters dengan validation
 */
fastify.get(
  "/api/users/:id",
  {
    schema: {
      // Params schema
      params: {
        type: "object",
        required: ["id"],
        properties: {
          id: {
            type: "number", // Fastify akan coerce string ke number
            minimum: 1,
          },
        },
      },
      // Response schemas untuk berbagai status code
      response: {
        200: userResponseSchema,
        404: errorResponseSchema,
      },
    },
  },
  async (request, reply) => {
    // params.id sudah di-validate dan di-convert ke number
    const userId = request.params.id;

    // Gunakan decorator yang sudah kita buat
    const user = fastify.findUser(userId);

    if (!user) {
      // Gunakan custom reply method
      return reply.error(`User with id ${userId} not found`, 404);
    }

    // Gunakan custom reply method
    return reply.success(user);
  }
);

/**
 * ROUTE 5: Search Users (Query Parameters)
 * Mendemonstrasikan query string validation
 */
fastify.get(
  "/api/search",
  {
    schema: {
      querystring: {
        type: "object",
        properties: {
          name: { type: "string", minLength: 1 },
          age: { type: "number", minimum: 0 },
          email: { type: "string" },
        },
        // Tidak ada required, semua optional
      },
      response: {
        200: usersListResponseSchema,
      },
    },
  },
  async (request, reply) => {
    const { name, age, email } = request.query;

    // Filter users based on query params
    let results = users;

    if (name) {
      results = results.filter((u) =>
        u.name.toLowerCase().includes(name.toLowerCase())
      );
    }

    if (age !== undefined) {
      results = results.filter((u) => u.age === age);
    }

    if (email) {
      results = results.filter((u) =>
        u.email.toLowerCase().includes(email.toLowerCase())
      );
    }

    return {
      success: true,
      count: results.length,
      data: results,
    };
  }
);

/**
 * ROUTE 6: Create User (POST with Body Validation)
 * Body akan otomatis di-validate menggunakan schema
 */
fastify.post(
  "/api/users",
  {
    schema: {
      // Body schema - akan validate request body
      body: userSchema,
      // Response schema
      response: {
        201: userResponseSchema,
        400: errorResponseSchema,
      },
    },
  },
  async (request, reply) => {
    // Body sudah di-validate oleh Fastify
    // Tidak perlu manual validation!
    const { name, email, age } = request.body;

    // Business logic validation
    const emailExists = users.some((u) => u.email === email);
    if (emailExists) {
      return reply.error("Email already exists", 400);
    }

    // Create new user
    const newUser = {
      id: nextId++,
      name,
      email,
      age,
    };

    users.push(newUser);

    // Status 201 untuk Created
    return reply.code(201).send({
      success: true,
      data: newUser,
    });
  }
);

/**
 * ROUTE 7: Update User (PUT - Full Update)
 * Combine params dan body validation
 */
fastify.put(
  "/api/users/:id",
  {
    schema: {
      params: {
        type: "object",
        required: ["id"],
        properties: {
          id: { type: "number", minimum: 1 },
        },
      },
      body: userSchema,
      response: {
        200: userResponseSchema,
        404: errorResponseSchema,
      },
    },
  },
  async (request, reply) => {
    const userId = request.params.id;
    const { name, email, age } = request.body;

    const userIndex = users.findIndex((u) => u.id === userId);

    if (userIndex === -1) {
      return reply.error(`User with id ${userId} not found`, 404);
    }

    // Update user
    users[userIndex] = {
      id: userId,
      name,
      email,
      age,
    };

    return reply.success(users[userIndex]);
  }
);

/**
 * ROUTE 8: Partial Update (PATCH)
 * Schema dengan additionalProperties untuk partial updates
 */
fastify.patch(
  "/api/users/:id",
  {
    schema: {
      params: {
        type: "object",
        required: ["id"],
        properties: {
          id: { type: "number", minimum: 1 },
        },
      },
      body: {
        type: "object",
        // Tidak ada required - semua optional
        properties: {
          name: { type: "string", minLength: 3, maxLength: 50 },
          email: { type: "string", format: "email" },
          age: { type: "number", minimum: 0, maximum: 150 },
        },
        // Minimal 1 property harus ada
        minProperties: 1,
      },
      response: {
        200: userResponseSchema,
        404: errorResponseSchema,
      },
    },
  },
  async (request, reply) => {
    const userId = request.params.id;
    const updates = request.body;

    const userIndex = users.findIndex((u) => u.id === userId);

    if (userIndex === -1) {
      return reply.error(`User with id ${userId} not found`, 404);
    }

    // Merge updates dengan data existing
    users[userIndex] = {
      ...users[userIndex],
      ...updates,
    };

    return reply.success(users[userIndex]);
  }
);

/**
 * ROUTE 9: Delete User
 */
fastify.delete(
  "/api/users/:id",
  {
    schema: {
      params: {
        type: "object",
        required: ["id"],
        properties: {
          id: { type: "number", minimum: 1 },
        },
      },
      response: {
        200: {
          type: "object",
          properties: {
            success: { type: "boolean" },
            message: { type: "string" },
            data: {
              type: "object",
              properties: {
                id: { type: "number" },
                name: { type: "string" },
                email: { type: "string" },
                age: { type: "number" },
              },
            },
          },
        },
        404: errorResponseSchema,
      },
    },
  },
  async (request, reply) => {
    const userId = request.params.id;

    const userIndex = users.findIndex((u) => u.id === userId);

    if (userIndex === -1) {
      return reply.error(`User with id ${userId} not found`, 404);
    }

    // Remove user
    const deletedUser = users.splice(userIndex, 1)[0];

    return {
      success: true,
      message: "User deleted successfully",
      data: deletedUser,
    };
  }
);

// ==========================================
// 8. AUTHENTICATION EXAMPLE (Hook-based)
// ==========================================

/**
 * Authentication Hook
 * Simulasi JWT token validation
 */
const authenticateRequest = async (request, reply) => {
  const token = request.headers.authorization;

  if (!token) {
    // reply.code().send() akan stop execution
    return reply.error("Unauthorized - No token provided", 401);
  }

  // Simulasi token validation
  if (token !== "Bearer valid-token-123") {
    return reply.error("Unauthorized - Invalid token", 401);
  }

  // Attach user info ke request
  request.user = {
    id: 1,
    username: "john_doe",
    role: "admin",
  };

  // Tidak perlu return atau next() - just return void
};

/**
 * Protected route dengan authentication
 */
fastify.get(
  "/api/protected",
  {
    // Route-specific hook
    preHandler: authenticateRequest,
    schema: {
      response: {
        200: {
          type: "object",
          properties: {
            message: { type: "string" },
            user: {
              type: "object",
              properties: {
                id: { type: "number" },
                username: { type: "string" },
                role: { type: "string" },
              },
            },
          },
        },
      },
    },
  },
  async (request, reply) => {
    return {
      message: "This is a protected route",
      user: request.user,
    };
  }
);

// ==========================================
// 9. PLUGIN EXAMPLE
// ==========================================

/**
 * Custom Plugin
 * Plugin di Fastify memiliki encapsulated context
 */
async function statsPlugin(fastify, options) {
  // Stats tracker
  const stats = {
    requestCount: 0,
    errorCount: 0,
  };

  // Decorate fastify dengan stats
  fastify.decorate("getStats", () => stats);

  // Hook untuk count requests
  fastify.addHook("onRequest", async (request, reply) => {
    stats.requestCount++;
  });

  // Hook untuk count errors
  fastify.addHook("onError", async (request, reply, error) => {
    stats.errorCount++;
  });

  // Add stats route
  fastify.get("/stats", async (request, reply) => {
    return {
      ...stats,
      timestamp: new Date().toISOString(),
    };
  });
}

// Register plugin
fastify.register(statsPlugin, {
  prefix: "/api", // Stats akan di /api/stats
});

// ==========================================
// 10. ERROR HANDLING
// ==========================================

/**
 * Route yang sengaja throw error
 */
fastify.get("/api/error", async (request, reply) => {
  throw new Error("This is a deliberate error!");
});

/**
 * Custom Error Handler
 * Override default error handler
 */
fastify.setErrorHandler(async (error, request, reply) => {
  // Log error
  request.log.error({
    error: error.message,
    stack: error.stack,
    requestId: request.id,
  });

  // Validation error (from JSON Schema)
  if (error.validation) {
    return reply.status(400).send({
      success: false,
      error: "Validation Error",
      details: error.validation,
    });
  }

  // Status code error
  const statusCode = error.statusCode || 500;

  // Send error response
  return reply.status(statusCode).send({
    success: false,
    error: error.message || "Internal Server Error",
    // Include stack trace only in development
    ...(process.env.NODE_ENV === "development" && {
      stack: error.stack,
    }),
  });
});

/**
 * Custom 404 Handler
 * Dipanggil ketika route tidak ditemukan
 */
fastify.setNotFoundHandler(async (request, reply) => {
  return reply.status(404).send({
    success: false,
    error: "Route not found",
    path: request.url,
    method: request.method,
  });
});

// ==========================================
// 11. START SERVER
// ==========================================

/**
 * Start function dengan proper error handling
 */
const start = async () => {
  try {
    // Listen on port
    // Fastify listen() adalah async function
    await fastify.listen({
      port: PORT,
      host: "0.0.0.0", // Listen on all network interfaces
    });

    console.log("=".repeat(60));
    console.log("🚀 FASTIFY SERVER RUNNING");
    console.log("=".repeat(60));
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`⏰ Started: ${new Date().toISOString()}`);
    console.log(`🔧 Environment: ${process.env.NODE_ENV || "development"}`);
    console.log("=".repeat(60));
    console.log("\n📚 Features Demonstrated:");
    console.log("   ✅ JSON Schema validation (automatic)");
    console.log("   ✅ Fast serialization with schemas");
    console.log("   ✅ Hooks system (onRequest, preHandler, etc.)");
    console.log("   ✅ Decorators (custom methods)");
    console.log("   ✅ Plugin system");
    console.log("   ✅ Authentication with hooks");
    console.log("   ✅ Error handling");
    console.log("   ✅ Built-in logger (Pino)");
    console.log("\n🧪 Test Commands:");
    console.log("   # Get all users:");
    console.log(`   curl http://localhost:${PORT}/api/users\n`);
    console.log("   # Get user by ID:");
    console.log(`   curl http://localhost:${PORT}/api/users/1\n`);
    console.log("   # Create user (will validate automatically):");
    console.log(`   curl -X POST http://localhost:${PORT}/api/users \\`);
    console.log('     -H "Content-Type: application/json" \\');
    console.log(
      '     -d \'{"name":"Alice","email":"alice@example.com","age":30}\'\n'
    );
    console.log("   # Test validation error (age > 150):");
    console.log(`   curl -X POST http://localhost:${PORT}/api/users \\`);
    console.log('     -H "Content-Type: application/json" \\');
    console.log(
      '     -d \'{"name":"Bob","email":"bob@example.com","age":200}\'\n'
    );
    console.log("   # Protected route (with auth):");
    console.log(
      `   curl -H "Authorization: Bearer valid-token-123" http://localhost:${PORT}/api/protected\n`
    );
    console.log("   # Check stats:");
    console.log(`   curl http://localhost:${PORT}/api/stats\n`);
    console.log("💡 Press Ctrl+C to stop\n");
  } catch (err) {
    // Error saat start server
    fastify.log.error(err);
    process.exit(1);
  }
};

// Graceful shutdown
const closeGracefully = async (signal) => {
  console.log(`\n⚠️  Received signal to terminate: ${signal}`);

  await fastify.close();
  console.log("✅ Server closed gracefully");
  process.exit(0);
};

// Handle termination signals
process.on("SIGINT", closeGracefully);
process.on("SIGTERM", closeGracefully);

// Start the server
start();

/**
 * ==========================================
 * KEY CONCEPTS DEMONSTRATED
 * ==========================================
 *
 * 1. SCHEMA VALIDATION:
 *    ✅ Automatic validation dengan JSON Schema
 *    ✅ Request params, query, body validation
 *    ✅ Response schema untuk fast serialization
 *    ✅ Clear validation error messages
 *
 * 2. HOOKS SYSTEM:
 *    ✅ onRequest - logging, security
 *    ✅ preHandler - authentication
 *    ✅ onResponse - metrics, audit
 *    ✅ onError - error logging
 *
 * 3. DECORATORS:
 *    ✅ Fastify decorators (shared utilities)
 *    ✅ Request decorators (attach data)
 *    ✅ Reply decorators (custom methods)
 *
 * 4. PLUGIN SYSTEM:
 *    ✅ Encapsulated context
 *    ✅ Reusable modules
 *    ✅ Plugin options
 *
 * 5. PERFORMANCE:
 *    ✅ Fast JSON serialization with schemas
 *    ✅ Low overhead
 *    ✅ Async/await native support
 *
 * 6. DEVELOPER EXPERIENCE:
 *    ✅ Built-in logger (Pino)
 *    ✅ Clear error messages
 *    ✅ Type coercion (string -> number)
 *    ✅ Request ID tracking
 *
 * ==========================================
 * FASTIFY vs EXPRESS SUMMARY
 * ==========================================
 *
 * FASTIFY ADVANTAGES:
 * ✅ 2x faster performance
 * ✅ Built-in schema validation
 * ✅ Fast serialization with schemas
 * ✅ Better plugin system
 * ✅ Modern async/await
 * ✅ Built-in logger
 * ✅ TypeScript friendly
 *
 * EXPRESS ADVANTAGES:
 * ✅ Larger ecosystem
 * ✅ More middleware options
 * ✅ Easier learning curve
 * ✅ More tutorials/resources
 *
 * USE FASTIFY WHEN:
 * ✅ Performance is critical
 * ✅ Building API-first apps
 * ✅ Need validation & serialization
 * ✅ Microservices architecture
 *
 * ==========================================
 * NEXT STEPS
 * ==========================================
 *
 * 1. Explore @fastify/* plugins
 * 2. Learn TypeScript with Fastify
 * 3. Implement real JWT authentication
 * 4. Add database integration
 * 5. Learn advanced plugin patterns
 * 6. Study production deployment
 * 7. Performance benchmarking
 */
