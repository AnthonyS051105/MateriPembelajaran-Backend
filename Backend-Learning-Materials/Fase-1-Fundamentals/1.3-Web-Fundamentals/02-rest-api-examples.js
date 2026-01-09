/**
 * ================================================================================
 * 🌐 REST API - COMPLETE IMPLEMENTATION
 * ================================================================================
 *
 * Complete REST API example with CRUD operations following REST principles.
 * This is a production-like API structure with best practices.
 *
 * CARA MENJALANKAN:
 * node 02-rest-api-examples.js
 *
 * Lalu test dengan curl atau Postman
 * ================================================================================
 */

const http = require("http");
const url = require("url");

// ============================================================================
// DATABASE SIMULATION (In-Memory)
// ============================================================================

// Database simulation dengan array of objects
let users = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "admin",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "user",
    createdAt: "2024-01-02T00:00:00Z",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "user",
    createdAt: "2024-01-03T00:00:00Z",
  },
];

let nextUserId = 4; // Auto-increment ID

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Parse JSON body dari request
 */
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(new Error("Invalid JSON"));
      }
    });

    req.on("error", reject);
  });
}

/**
 * Send JSON response
 */
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "X-Powered-By": "Node.js REST API",
  });
  res.end(JSON.stringify(data, null, 2));
}

/**
 * Success response format
 */
function successResponse(data, message = "Success") {
  return {
    status: "success",
    message,
    data,
  };
}

/**
 * Error response format
 */
function errorResponse(message, errors = null, code = "ERROR") {
  const response = {
    status: "error",
    message,
    code,
    timestamp: new Date().toISOString(),
  };

  if (errors) {
    response.errors = errors;
  }

  return response;
}

/**
 * Validate user data
 */
function validateUser(userData, isUpdate = false) {
  const errors = {};

  // Name validation
  if (!isUpdate || userData.name !== undefined) {
    if (!userData.name || userData.name.trim() === "") {
      errors.name = "Name is required";
    } else if (userData.name.length < 3) {
      errors.name = "Name must be at least 3 characters";
    }
  }

  // Email validation
  if (!isUpdate || userData.email !== undefined) {
    if (!userData.email) {
      errors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userData.email)) {
        errors.email = "Email must be valid";
      } else {
        // Check duplicate email
        const existingUser = users.find(
          (u) =>
            u.email === userData.email && (!isUpdate || u.id !== userData.id)
        );
        if (existingUser) {
          errors.email = "Email already exists";
        }
      }
    }
  }

  // Role validation (optional)
  if (userData.role !== undefined) {
    const validRoles = ["user", "admin"];
    if (!validRoles.includes(userData.role)) {
      errors.role = `Role must be one of: ${validRoles.join(", ")}`;
    }
  }

  return errors;
}

/**
 * Filter and paginate results
 */
function filterAndPaginate(items, query) {
  let filtered = [...items];

  // Filter by role
  if (query.role) {
    filtered = filtered.filter((item) => item.role === query.role);
  }

  // Search in name and email
  if (query.search) {
    const searchLower = query.search.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.name.toLowerCase().includes(searchLower) ||
        item.email.toLowerCase().includes(searchLower)
    );
  }

  // Sort
  if (query.sort) {
    const [field, order] = query.sort.split(":");
    const direction = order === "desc" ? -1 : 1;

    filtered.sort((a, b) => {
      if (a[field] < b[field]) return -1 * direction;
      if (a[field] > b[field]) return 1 * direction;
      return 0;
    });
  }

  // Pagination
  const page = parseInt(query.page) || 1;
  const pageSize = parseInt(query.pageSize) || 10;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const paginated = filtered.slice(startIndex, endIndex);

  return {
    items: paginated,
    pagination: {
      page,
      pageSize,
      total: filtered.length,
      totalPages: Math.ceil(filtered.length / pageSize),
    },
  };
}

// ============================================================================
// REST API HANDLERS
// ============================================================================

/**
 * GET /api/users - Get all users (with filtering, sorting, pagination)
 */
function getUsers(req, res) {
  const query = url.parse(req.url, true).query;

  // Apply filtering, sorting, pagination
  const result = filterAndPaginate(users, query);

  // Set pagination headers
  res.setHeader("X-Total-Count", result.pagination.total.toString());
  res.setHeader("X-Page", result.pagination.page.toString());
  res.setHeader("X-Page-Size", result.pagination.pageSize.toString());
  res.setHeader("X-Total-Pages", result.pagination.totalPages.toString());

  sendJSON(res, 200, {
    ...successResponse(result.items, "Users retrieved"),
    pagination: result.pagination,
  });
}

/**
 * GET /api/users/:id - Get single user
 */
function getUser(req, res, userId) {
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return sendJSON(
      res,
      404,
      errorResponse(`User with ID ${userId} not found`, null, "NOT_FOUND")
    );
  }

  sendJSON(res, 200, successResponse(user, "User retrieved"));
}

/**
 * POST /api/users - Create new user
 */
async function createUser(req, res) {
  try {
    const userData = await parseBody(req);

    // Validate
    const validationErrors = validateUser(userData);
    if (Object.keys(validationErrors).length > 0) {
      return sendJSON(
        res,
        400,
        errorResponse("Validation failed", validationErrors, "VALIDATION_ERROR")
      );
    }

    // Create user
    const newUser = {
      id: nextUserId++,
      name: userData.name,
      email: userData.email,
      role: userData.role || "user",
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);

    // Set Location header
    res.setHeader("Location", `/api/users/${newUser.id}`);

    sendJSON(res, 201, successResponse(newUser, "User created"));
  } catch (error) {
    sendJSON(res, 400, errorResponse(error.message, null, "BAD_REQUEST"));
  }
}

/**
 * PUT /api/users/:id - Full update user
 */
async function updateUser(req, res, userId) {
  try {
    const user = users.find((u) => u.id === userId);

    if (!user) {
      return sendJSON(
        res,
        404,
        errorResponse(`User with ID ${userId} not found`, null, "NOT_FOUND")
      );
    }

    const userData = await parseBody(req);

    // PUT requires all fields
    if (!userData.name || !userData.email) {
      return sendJSON(
        res,
        400,
        errorResponse(
          "PUT requires all fields (name, email, role)",
          null,
          "INCOMPLETE_DATA"
        )
      );
    }

    // Validate
    const validationErrors = validateUser({ ...userData, id: userId });
    if (Object.keys(validationErrors).length > 0) {
      return sendJSON(
        res,
        400,
        errorResponse("Validation failed", validationErrors, "VALIDATION_ERROR")
      );
    }

    // Full update (replace all fields)
    user.name = userData.name;
    user.email = userData.email;
    user.role = userData.role || "user";
    user.updatedAt = new Date().toISOString();

    sendJSON(res, 200, successResponse(user, "User updated (full)"));
  } catch (error) {
    sendJSON(res, 400, errorResponse(error.message, null, "BAD_REQUEST"));
  }
}

/**
 * PATCH /api/users/:id - Partial update user
 */
async function patchUser(req, res, userId) {
  try {
    const user = users.find((u) => u.id === userId);

    if (!user) {
      return sendJSON(
        res,
        404,
        errorResponse(`User with ID ${userId} not found`, null, "NOT_FOUND")
      );
    }

    const updates = await parseBody(req);

    // Validate only provided fields
    const validationErrors = validateUser({ ...updates, id: userId }, true);
    if (Object.keys(validationErrors).length > 0) {
      return sendJSON(
        res,
        400,
        errorResponse("Validation failed", validationErrors, "VALIDATION_ERROR")
      );
    }

    // Partial update (only update provided fields)
    if (updates.name !== undefined) user.name = updates.name;
    if (updates.email !== undefined) user.email = updates.email;
    if (updates.role !== undefined) user.role = updates.role;
    user.updatedAt = new Date().toISOString();

    sendJSON(res, 200, successResponse(user, "User updated (partial)"));
  } catch (error) {
    sendJSON(res, 400, errorResponse(error.message, null, "BAD_REQUEST"));
  }
}

/**
 * DELETE /api/users/:id - Delete user
 */
function deleteUser(req, res, userId) {
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return sendJSON(
      res,
      404,
      errorResponse(`User with ID ${userId} not found`, null, "NOT_FOUND")
    );
  }

  // Remove user
  users.splice(userIndex, 1);

  // 204 No Content (no response body)
  res.writeHead(204);
  res.end();
}

// ============================================================================
// ROUTER
// ============================================================================

async function router(req, res) {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Log request
  console.log(`\n➡️  ${method} ${pathname}`);
  if (Object.keys(parsedUrl.query).length > 0) {
    console.log(`   Query:`, parsedUrl.query);
  }

  // Add CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle OPTIONS (CORS preflight)
  if (method === "OPTIONS") {
    res.writeHead(200);
    return res.end();
  }

  // Route: GET /
  if (pathname === "/" && method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    return res.end(`
            <h1>REST API Server</h1>
            <h2>Endpoints:</h2>
            <ul>
                <li><code>GET /api/users</code> - Get all users</li>
                <li><code>GET /api/users?role=admin</code> - Filter by role</li>
                <li><code>GET /api/users?search=john</code> - Search</li>
                <li><code>GET /api/users?sort=name:asc</code> - Sort</li>
                <li><code>GET /api/users?page=1&pageSize=5</code> - Paginate</li>
                <li><code>GET /api/users/:id</code> - Get single user</li>
                <li><code>POST /api/users</code> - Create user</li>
                <li><code>PUT /api/users/:id</code> - Full update</li>
                <li><code>PATCH /api/users/:id</code> - Partial update</li>
                <li><code>DELETE /api/users/:id</code> - Delete user</li>
            </ul>
            <p>See console for curl examples!</p>
        `);
  }

  // Route: /api/users
  if (pathname === "/api/users") {
    switch (method) {
      case "GET":
        return getUsers(req, res);
      case "POST":
        return await createUser(req, res);
      default:
        return sendJSON(res, 405, errorResponse("Method not allowed"));
    }
  }

  // Route: /api/users/:id
  const userMatch = pathname.match(/^\/api\/users\/(\d+)$/);
  if (userMatch) {
    const userId = parseInt(userMatch[1]);

    switch (method) {
      case "GET":
        return getUser(req, res, userId);
      case "PUT":
        return await updateUser(req, res, userId);
      case "PATCH":
        return await patchUser(req, res, userId);
      case "DELETE":
        return deleteUser(req, res, userId);
      default:
        return sendJSON(res, 405, errorResponse("Method not allowed"));
    }
  }

  // 404 Not Found
  sendJSON(res, 404, errorResponse("Route not found", null, "NOT_FOUND"));
}

// ============================================================================
// SERVER
// ============================================================================

const PORT = 3000;

const server = http.createServer(router);

server.listen(PORT, () => {
  console.log(`\n${"=".repeat(70)}`);
  console.log(`🚀 REST API Server running!`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`${"=".repeat(70)}\n`);

  console.log("📚 REST API EXAMPLES:\n");

  console.log("1️⃣  GET all users:");
  console.log(`   curl http://localhost:${PORT}/api/users\n`);

  console.log("2️⃣  GET with filtering:");
  console.log(`   curl "http://localhost:${PORT}/api/users?role=admin"\n`);

  console.log("3️⃣  GET with search:");
  console.log(`   curl "http://localhost:${PORT}/api/users?search=john"\n`);

  console.log("4️⃣  GET with sorting:");
  console.log(`   curl "http://localhost:${PORT}/api/users?sort=name:asc"\n`);

  console.log("5️⃣  GET with pagination:");
  console.log(
    `   curl "http://localhost:${PORT}/api/users?page=1&pageSize=2"\n`
  );

  console.log("6️⃣  GET single user:");
  console.log(`   curl http://localhost:${PORT}/api/users/1\n`);

  console.log("7️⃣  POST create user:");
  console.log(`   curl -X POST http://localhost:${PORT}/api/users \\`);
  console.log(`     -H "Content-Type: application/json" \\`);
  console.log(
    `     -d '{"name":"Alice Wonder","email":"alice@example.com","role":"user"}'\n`
  );

  console.log("8️⃣  PUT full update:");
  console.log(`   curl -X PUT http://localhost:${PORT}/api/users/1 \\`);
  console.log(`     -H "Content-Type: application/json" \\`);
  console.log(
    `     -d '{"name":"John Updated","email":"john.new@example.com","role":"admin"}'\n`
  );

  console.log("9️⃣  PATCH partial update:");
  console.log(`   curl -X PATCH http://localhost:${PORT}/api/users/1 \\`);
  console.log(`     -H "Content-Type: application/json" \\`);
  console.log(`     -d '{"email":"newemail@example.com"}'\n`);

  console.log("🔟 DELETE user:");
  console.log(`   curl -X DELETE http://localhost:${PORT}/api/users/1 -v\n`);

  console.log(`\n💡 Atau buka http://localhost:${PORT} di browser!\n`);
});

// Error handling
server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`❌ Port ${PORT} sudah digunakan!`);
  } else {
    console.error("❌ Server error:", error);
  }
});

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\n\n👋 Shutting down...");
  server.close(() => {
    console.log("✅ Server closed");
    process.exit(0);
  });
});
