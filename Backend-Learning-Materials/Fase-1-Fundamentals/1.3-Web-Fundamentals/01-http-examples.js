/**
 * ================================================================================
 * 🌐 HTTP PROTOCOL - NODE.JS EXAMPLES
 * ================================================================================
 *
 * File ini berisi contoh praktis HTTP menggunakan Node.js built-in modules.
 * Tidak perlu install dependencies external!
 *
 * CARA MENJALANKAN:
 * node 01-http-examples.js
 *
 * Lalu buka browser: http://localhost:3000
 * Atau gunakan curl/Postman untuk testing
 * ================================================================================
 */

const http = require("http");
const url = require("url");

// ============================================================================
// SECTION 1: SIMPLE HTTP SERVER
// ============================================================================

console.log("📚 SECTION 1: Creating Simple HTTP Server\n");

/**
 * Membuat HTTP server paling sederhana
 * Server ini akan respond "Hello, World!" untuk semua requests
 */
function createSimpleServer() {
  const server = http.createServer((req, res) => {
    // req  = HTTP Request object
    // res  = HTTP Response object

    console.log(`Request received: ${req.method} ${req.url}`);

    // Set response headers
    res.writeHead(200, {
      "Content-Type": "text/plain",
      "X-Custom-Header": "My Custom Value",
    });

    // Send response body
    res.end("Hello, World!");
  });

  return server;
}

// ============================================================================
// SECTION 2: INSPECTING REQUEST
// ============================================================================

console.log("📚 SECTION 2: Request Object Properties\n");

/**
 * Inspect semua properties dari HTTP Request
 */
function inspectRequest(req) {
  return {
    // Request line
    method: req.method, // GET, POST, PUT, DELETE, etc.
    url: req.url, // /path?query=string
    httpVersion: req.httpVersion, // 1.1, 2.0, etc.

    // Headers
    headers: req.headers, // Object dengan semua headers
    host: req.headers.host, // example.com
    userAgent: req.headers["user-agent"],
    contentType: req.headers["content-type"],

    // Parsed URL
    parsedUrl: url.parse(req.url, true),
    pathname: url.parse(req.url).pathname,
    query: url.parse(req.url, true).query,
  };
}

// ============================================================================
// SECTION 3: HTTP METHODS HANDLER
// ============================================================================

console.log("📚 SECTION 3: Handling Different HTTP Methods\n");

/**
 * Router sederhana yang handle berbagai HTTP methods
 */
function handleMethods(req, res) {
  const method = req.method;
  const path = url.parse(req.url).pathname;

  console.log(`\n➡️  ${method} ${path}`);

  // Handle berdasarkan method
  switch (method) {
    case "GET":
      handleGET(req, res);
      break;

    case "POST":
      handlePOST(req, res);
      break;

    case "PUT":
      handlePUT(req, res);
      break;

    case "PATCH":
      handlePATCH(req, res);
      break;

    case "DELETE":
      handleDELETE(req, res);
      break;

    case "OPTIONS":
      handleOPTIONS(req, res);
      break;

    default:
      // Method not supported
      res.writeHead(405, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          error: "Method not allowed",
          allowedMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        })
      );
  }
}

// ============================================================================
// GET Handler
// ============================================================================

function handleGET(req, res) {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  // Route: /
  if (pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
            <h1>HTTP Examples Server</h1>
            <h2>Available Endpoints:</h2>
            <ul>
                <li>GET / - This page</li>
                <li>GET /api/users - Get all users</li>
                <li>GET /api/users?search=john - Search users</li>
                <li>POST /api/users - Create user</li>
                <li>PUT /api/users/:id - Update user</li>
                <li>PATCH /api/users/:id - Partial update</li>
                <li>DELETE /api/users/:id - Delete user</li>
            </ul>
            <p>Use curl, Postman, or browser DevTools to test!</p>
        `);
    return;
  }

  // Route: /api/users
  if (pathname === "/api/users") {
    // Simulate database
    const users = [
      { id: 1, name: "John Doe", email: "john@example.com" },
      { id: 2, name: "Jane Smith", email: "jane@example.com" },
      { id: 3, name: "Bob Johnson", email: "bob@example.com" },
    ];

    // Filter by query params
    let filteredUsers = users;
    if (query.search) {
      const searchLower = query.search.toLowerCase();
      filteredUsers = users.filter(
        (u) =>
          u.name.toLowerCase().includes(searchLower) ||
          u.email.toLowerCase().includes(searchLower)
      );
    }

    res.writeHead(200, {
      "Content-Type": "application/json",
      "X-Total-Count": filteredUsers.length.toString(),
    });
    res.end(
      JSON.stringify(
        {
          status: "success",
          data: filteredUsers,
          count: filteredUsers.length,
        },
        null,
        2
      )
    );
    return;
  }

  // Route: /api/users/:id
  const userMatch = pathname.match(/^\/api\/users\/(\d+)$/);
  if (userMatch) {
    const userId = parseInt(userMatch[1]);
    const user = { id: userId, name: "John Doe", email: "john@example.com" };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify(
        {
          status: "success",
          data: user,
        },
        null,
        2
      )
    );
    return;
  }

  // 404 Not Found
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify(
      {
        status: "error",
        message: "Route not found",
        path: pathname,
      },
      null,
      2
    )
  );
}

// ============================================================================
// POST Handler
// ============================================================================

function handlePOST(req, res) {
  const pathname = url.parse(req.url).pathname;

  // Route: /api/users
  if (pathname === "/api/users") {
    // Read request body
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const userData = JSON.parse(body);

        // Validate
        if (!userData.name || !userData.email) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify(
              {
                status: "error",
                message: "Validation failed",
                errors: {
                  name: !userData.name ? "Name is required" : null,
                  email: !userData.email ? "Email is required" : null,
                },
              },
              null,
              2
            )
          );
          return;
        }

        // Simulate creating user
        const newUser = {
          id: Math.floor(Math.random() * 1000),
          ...userData,
          createdAt: new Date().toISOString(),
        };

        // 201 Created
        res.writeHead(201, {
          "Content-Type": "application/json",
          Location: `/api/users/${newUser.id}`,
        });
        res.end(
          JSON.stringify(
            {
              status: "success",
              message: "User created",
              data: newUser,
            },
            null,
            2
          )
        );
      } catch (error) {
        // 400 Bad Request
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify(
            {
              status: "error",
              message: "Invalid JSON",
              error: error.message,
            },
            null,
            2
          )
        );
      }
    });
    return;
  }

  // Route not found
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify(
      {
        status: "error",
        message: "Route not found",
      },
      null,
      2
    )
  );
}

// ============================================================================
// PUT Handler (Full Update)
// ============================================================================

function handlePUT(req, res) {
  const pathname = url.parse(req.url).pathname;
  const userMatch = pathname.match(/^\/api\/users\/(\d+)$/);

  if (userMatch) {
    const userId = parseInt(userMatch[1]);

    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const userData = JSON.parse(body);

        // PUT requires ALL fields
        if (!userData.name || !userData.email) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify(
              {
                status: "error",
                message: "PUT requires all fields (name, email)",
              },
              null,
              2
            )
          );
          return;
        }

        const updatedUser = {
          id: userId,
          ...userData,
          updatedAt: new Date().toISOString(),
        };

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify(
            {
              status: "success",
              message: "User updated (full)",
              data: updatedUser,
            },
            null,
            2
          )
        );
      } catch (error) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify(
            {
              status: "error",
              message: "Invalid JSON",
            },
            null,
            2
          )
        );
      }
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ status: "error", message: "Not found" }));
}

// ============================================================================
// PATCH Handler (Partial Update)
// ============================================================================

function handlePATCH(req, res) {
  const pathname = url.parse(req.url).pathname;
  const userMatch = pathname.match(/^\/api\/users\/(\d+)$/);

  if (userMatch) {
    const userId = parseInt(userMatch[1]);

    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const updates = JSON.parse(body);

        // PATCH allows partial updates
        const currentUser = {
          id: userId,
          name: "John Doe",
          email: "john@example.com",
        };

        const updatedUser = {
          ...currentUser,
          ...updates,
          updatedAt: new Date().toISOString(),
        };

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify(
            {
              status: "success",
              message: "User updated (partial)",
              data: updatedUser,
            },
            null,
            2
          )
        );
      } catch (error) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify(
            {
              status: "error",
              message: "Invalid JSON",
            },
            null,
            2
          )
        );
      }
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ status: "error", message: "Not found" }));
}

// ============================================================================
// DELETE Handler
// ============================================================================

function handleDELETE(req, res) {
  const pathname = url.parse(req.url).pathname;
  const userMatch = pathname.match(/^\/api\/users\/(\d+)$/);

  if (userMatch) {
    const userId = parseInt(userMatch[1]);

    // 204 No Content (no response body)
    res.writeHead(204, { "Content-Type": "application/json" });
    res.end();

    console.log(`✅ User ${userId} deleted`);
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ status: "error", message: "Not found" }));
}

// ============================================================================
// OPTIONS Handler (CORS Preflight)
// ============================================================================

function handleOPTIONS(req, res) {
  res.writeHead(200, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400", // 24 hours
  });
  res.end();
}

// ============================================================================
// SECTION 4: STATUS CODES DEMO
// ============================================================================

console.log("📚 SECTION 4: HTTP Status Codes\n");

function handleStatusCodes(req, res) {
  const pathname = url.parse(req.url).pathname;

  // Demo different status codes
  if (pathname === "/success") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "200 OK - Success!" }));
  } else if (pathname === "/created") {
    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "201 Created" }));
  } else if (pathname === "/redirect") {
    res.writeHead(302, { Location: "/success" });
    res.end();
  } else if (pathname === "/bad-request") {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "400 Bad Request" }));
  } else if (pathname === "/unauthorized") {
    res.writeHead(401, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "401 Unauthorized" }));
  } else if (pathname === "/forbidden") {
    res.writeHead(403, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "403 Forbidden" }));
  } else if (pathname === "/not-found") {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "404 Not Found" }));
  } else if (pathname === "/server-error") {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "500 Internal Server Error" }));
  }
}

// ============================================================================
// MAIN SERVER
// ============================================================================

const PORT = 3000;

const server = http.createServer((req, res) => {
  // Log request
  console.log(`\n${"=".repeat(60)}`);
  console.log(`📨 ${req.method} ${req.url}`);
  console.log(`User-Agent: ${req.headers["user-agent"]}`);
  console.log(`${"=".repeat(60)}`);

  // Add CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle request
  handleMethods(req, res);
});

server.listen(PORT, () => {
  console.log(`\n${"=".repeat(60)}`);
  console.log(`🚀 HTTP Server running!`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`${"=".repeat(60)}\n`);

  console.log("🧪 Test Commands:\n");
  console.log(`# Get all users`);
  console.log(`curl http://localhost:${PORT}/api/users\n`);

  console.log(`# Search users`);
  console.log(`curl "http://localhost:${PORT}/api/users?search=john"\n`);

  console.log(`# Create user`);
  console.log(`curl -X POST http://localhost:${PORT}/api/users \\`);
  console.log(`  -H "Content-Type: application/json" \\`);
  console.log(`  -d '{"name":"Alice","email":"alice@example.com"}'\n`);

  console.log(`# Update user (full)`);
  console.log(`curl -X PUT http://localhost:${PORT}/api/users/1 \\`);
  console.log(`  -H "Content-Type: application/json" \\`);
  console.log(
    `  -d '{"name":"Alice Updated","email":"alice.new@example.com"}'\n`
  );

  console.log(`# Update user (partial)`);
  console.log(`curl -X PATCH http://localhost:${PORT}/api/users/1 \\`);
  console.log(`  -H "Content-Type: application/json" \\`);
  console.log(`  -d '{"email":"newemail@example.com"}'\n`);

  console.log(`# Delete user`);
  console.log(`curl -X DELETE http://localhost:${PORT}/api/users/1\n`);

  console.log(`\n💡 Atau buka http://localhost:${PORT} di browser!\n`);
});

// Handle server errors
server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`❌ Port ${PORT} sudah digunakan!`);
    console.error(`   Coba port lain atau stop server yang running.`);
  } else {
    console.error("❌ Server error:", error);
  }
});

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\n\n👋 Shutting down server...");
  server.close(() => {
    console.log("✅ Server closed");
    process.exit(0);
  });
});
