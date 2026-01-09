# Fastify Framework

## 📚 Pengenalan Fastify

Fastify adalah web framework untuk Node.js yang fokus pada **performance** dan **developer experience**. Fastify dirancang untuk menjadi salah satu framework tercepat dengan overhead minimal dan plugin architecture yang powerful.

### 🎯 Mengapa Fastify?

1. **⚡ Sangat Cepat** - Salah satu framework Node.js tercepat
2. **🔌 Plugin-Based Architecture** - Enkapsulasi dan reusability yang baik
3. **📝 JSON Schema Validation** - Built-in validation dengan JSON Schema
4. **🛡️ TypeScript Support** - First-class TypeScript support
5. **🔍 Developer Experience** - Error messages yang jelas dan debugging mudah
6. **📊 Low Overhead** - Minimal overhead, optimal untuk production

### 📊 Perbandingan Performance

```
Requests/second (higher is better):
Fastify:    76,000+ req/sec
Express:    38,000+ req/sec
Koa:        50,000+ req/sec
Hapi:       29,000+ req/sec
```

_Note: Angka dapat bervariasi tergantung hardware dan test scenario_

---

## 🔄 Perbedaan dengan Express.js

| Aspek                 | Express             | Fastify                      |
| --------------------- | ------------------- | ---------------------------- |
| **Performance**       | Good                | Excellent (2x faster)        |
| **JSON Parsing**      | Manual (middleware) | Built-in & optimized         |
| **Schema Validation** | Manual/Library      | Built-in (JSON Schema)       |
| **Serialization**     | JSON.stringify      | fast-json-stringify (faster) |
| **Async/Await**       | Supported           | Native support               |
| **Plugin System**     | Simple              | Advanced (encapsulated)      |
| **TypeScript**        | Community types     | First-class support          |
| **Learning Curve**    | Easy                | Moderate                     |
| **Ecosystem**         | Huge                | Growing                      |

---

## 💡 Konsep Fundamental Fastify

### 1. **Fastify Instance**

Setiap Fastify instance adalah isolated context dengan plugins dan routes sendiri.

**Analogi:** Fastify instance seperti container terpisah - perubahan di satu container tidak affect container lain.

### 2. **Plugin System**

Plugin adalah cara Fastify untuk mengorganisir code. Setiap plugin berjalan dalam encapsulated context.

**Keuntungan:**

- Reusability
- Isolation
- Testability
- Clear dependencies

### 3. **Schema-based Validation**

Fastify menggunakan JSON Schema untuk validation dan serialization.

**Benefits:**

- ✅ Automatic validation
- ✅ Automatic serialization (faster response)
- ✅ Auto-generated documentation
- ✅ Type safety (dengan TypeScript)

### 4. **Hooks System**

Lifecycle hooks untuk menjalankan code di berbagai stage request/response.

**Hook Types:**

- `onRequest` - Sebelum routing
- `preParsing` - Sebelum parse body
- `preValidation` - Sebelum validation
- `preHandler` - Sebelum handler
- `preSerialization` - Sebelum serialization
- `onSend` - Sebelum send response
- `onResponse` - Setelah response sent
- `onError` - Saat terjadi error

---

## 🔧 Syntax dan Konsep Penting

### 1. **Membuat Fastify Instance**

```javascript
const fastify = require("fastify")({
  logger: true, // Enable logging
  ignoreTrailingSlash: true, // /users sama dengan /users/
  caseSensitive: false, // Route case-insensitive
});
```

**Options Penting:**

- `logger`: Boolean atau object untuk konfigurasi Pino logger
- `bodyLimit`: Max request body size (default: 1MB)
- `trustProxy`: Trust proxy headers
- `requestIdHeader`: Custom request ID header

### 2. **Routes Definition**

```javascript
fastify.route({
  method: "GET",
  url: "/users/:id",
  schema: {
    params: {
      /* validation */
    },
    querystring: {
      /* validation */
    },
    body: {
      /* validation */
    },
    response: {
      200: {
        /* response schema */
      },
    },
  },
  handler: async (request, reply) => {
    return { success: true };
  },
});

// Shorthand
fastify.get("/users", async (request, reply) => {
  return { users: [] };
});
```

### 3. **Schema Validation**

```javascript
const userSchema = {
  type: "object",
  required: ["name", "email"],
  properties: {
    name: { type: "string", minLength: 3 },
    email: { type: "string", format: "email" },
    age: { type: "number", minimum: 0, maximum: 150 },
  },
};

fastify.post(
  "/users",
  {
    schema: {
      body: userSchema,
      response: {
        201: {
          type: "object",
          properties: {
            id: { type: "number" },
            name: { type: "string" },
            email: { type: "string" },
          },
        },
      },
    },
  },
  handler
);
```

**JSON Schema Types:**

- `string`, `number`, `integer`, `boolean`, `object`, `array`, `null`

**Validation Keywords:**

- `minLength`, `maxLength`, `pattern` (regex)
- `minimum`, `maximum`, `multipleOf`
- `minItems`, `maxItems`, `uniqueItems`
- `required`, `enum`, `format`

### 4. **Request & Reply Objects**

```javascript
// Request Object
request.params; // Route parameters
request.query; // Query string
request.body; // Request body (parsed)
request.headers; // HTTP headers
request.raw; // Raw Node.js request
request.id; // Unique request ID
request.log; // Logger instance
request.server; // Fastify instance

// Reply Object
reply.code(200); // Set status code
reply.header("key", "val"); // Set header
reply.send(payload); // Send response
reply.redirect(url); // Redirect
reply.type("text/html"); // Set content-type
return payload; // Auto send (preferred)
```

### 5. **Plugins**

```javascript
// Plugin definition
async function myPlugin(fastify, options) {
  // Decorators
  fastify.decorate("utility", () => {
    return "utility function";
  });

  // Routes
  fastify.get("/plugin-route", async (request, reply) => {
    return { message: "From plugin" };
  });

  // Hooks
  fastify.addHook("onRequest", async (request, reply) => {
    // Do something
  });
}

// Register plugin
fastify.register(myPlugin, {
  prefix: "/api",
  // other options
});
```

### 6. **Decorators**

Menambahkan properties/methods ke Fastify instance, request, atau reply:

```javascript
// Decorate Fastify instance
fastify.decorate("db", databaseConnection);

// Decorate Request
fastify.decorateRequest("user", null);

// Decorate Reply
fastify.decorateReply("sendSuccess", function (data) {
  this.send({ success: true, data });
});

// Usage
fastify.get("/data", async (request, reply) => {
  const data = await fastify.db.query("SELECT * FROM users");
  reply.sendSuccess(data);
});
```

### 7. **Hooks**

```javascript
// Global hook
fastify.addHook("onRequest", async (request, reply) => {
  console.log("Request received");
});

// Route-specific hook
fastify.get(
  "/users",
  {
    onRequest: async (request, reply) => {
      // Runs before this route handler
    },
  },
  handler
);

// Multiple hooks
fastify.addHook("preHandler", [
  async (request, reply) => {
    /* hook 1 */
  },
  async (request, reply) => {
    /* hook 2 */
  },
]);
```

### 8. **Error Handling**

```javascript
// Custom error handler
fastify.setErrorHandler(async (error, request, reply) => {
  request.log.error(error);

  // Validation error
  if (error.validation) {
    return reply.status(400).send({
      error: "Validation failed",
      details: error.validation,
    });
  }

  // Default error
  reply.status(error.statusCode || 500).send({
    error: error.message || "Internal Server Error",
  });
});

// Not found handler
fastify.setNotFoundHandler(async (request, reply) => {
  return reply.status(404).send({
    error: "Route not found",
    path: request.url,
  });
});
```

---

## 🎨 Plugin Architecture

### Plugin Encapsulation

```javascript
// Parent context
fastify.register(async (instance, opts) => {
  // This runs in isolated context

  instance.decorate("utility", () => "value");
  // utility TIDAK accessible di parent

  instance.get("/route", handler);
  // route registered dengan prefix jika ada
});

// Break encapsulation (use carefully!)
fastify.register(
  fp(async (instance, opts) => {
    instance.decorate("globalUtility", () => "value");
    // globalUtility accessible di parent dan siblings
  })
);
```

### Plugin Best Practices

1. **One Plugin, One Responsibility**

```javascript
// ❌ Bad - too many responsibilities
async function plugin(fastify) {
  // database + routes + utilities
}

// ✅ Good - single responsibility
async function databasePlugin(fastify) {
  // only database setup
}

async function routesPlugin(fastify) {
  // only routes
}
```

2. **Use fastify-plugin for Utilities**

```javascript
const fp = require("fastify-plugin");

module.exports = fp(
  async function (fastify, opts) {
    fastify.decorate("utility", utilityFunction);
  },
  {
    name: "utility-plugin",
    dependencies: [],
  }
);
```

---

## 🚀 Performance Tips

### 1. **Use JSON Schema**

Schema validation dan serialization membuat Fastify jauh lebih cepat.

```javascript
// ✅ With schema (fast serialization)
fastify.get(
  "/users",
  {
    schema: {
      response: {
        200: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "number" },
              name: { type: "string" },
            },
          },
        },
      },
    },
  },
  handler
);
```

### 2. **Precompute When Possible**

```javascript
// ❌ Bad - regex created every request
fastify.get("/users", (request, reply) => {
  const regex = /^[a-z]+$/;
  // use regex
});

// ✅ Good - regex created once
const regex = /^[a-z]+$/;
fastify.get("/users", (request, reply) => {
  // use regex
});
```

### 3. **Use Async/Await**

```javascript
// ✅ Preferred - cleaner and performs better
fastify.get("/data", async (request, reply) => {
  const data = await fetchData();
  return data; // Auto send
});
```

### 4. **Avoid Unnecessary Middleware**

```javascript
// ❌ Too much overhead
fastify.addHook("onRequest", middleware1);
fastify.addHook("onRequest", middleware2);
fastify.addHook("onRequest", middleware3);

// ✅ Combine when possible
fastify.addHook("onRequest", async (request, reply) => {
  // Do all necessary work here
});
```

---

## 📦 Useful Fastify Plugins

### Official Plugins:

1. **@fastify/cors** - CORS support

```javascript
await fastify.register(require("@fastify/cors"), {
  origin: true,
});
```

2. **@fastify/helmet** - Security headers

```javascript
await fastify.register(require("@fastify/helmet"));
```

3. **@fastify/jwt** - JWT authentication

```javascript
await fastify.register(require("@fastify/jwt"), {
  secret: "your-secret-key",
});
```

4. **@fastify/rate-limit** - Rate limiting

```javascript
await fastify.register(require("@fastify/rate-limit"), {
  max: 100,
  timeWindow: "1 minute",
});
```

5. **@fastify/multipart** - File uploads

```javascript
await fastify.register(require("@fastify/multipart"));
```

6. **@fastify/swagger** - API documentation

```javascript
await fastify.register(require("@fastify/swagger"), {
  exposeRoute: true,
});
```

---

## 🎓 Best Practices

### 1. **Always Use Schema**

```javascript
// ✅ Good - dengan schema
fastify.post(
  "/users",
  {
    schema: {
      body: userSchema,
      response: {
        201: responseSchema,
      },
    },
  },
  handler
);
```

### 2. **Use Plugins for Organization**

```javascript
// app.js
await fastify.register(require("./routes/users"), { prefix: "/users" });
await fastify.register(require("./routes/posts"), { prefix: "/posts" });
await fastify.register(require("./plugins/database"));
```

### 3. **Handle Errors Properly**

```javascript
fastify.setErrorHandler((error, request, reply) => {
  fastify.log.error(error);
  reply.status(error.statusCode || 500).send({
    error: error.message,
  });
});
```

### 4. **Use Decorators for Shared Logic**

```javascript
fastify.decorate("authenticate", async function (request, reply) {
  try {
    await request.jwtVerify();
  } catch (err) {
    reply.send(err);
  }
});

// Usage
fastify.get(
  "/protected",
  {
    preHandler: fastify.authenticate,
  },
  handler
);
```

### 5. **Leverage TypeScript**

```typescript
import Fastify, { FastifyRequest, FastifyReply } from "fastify";

interface UserRequest {
  Params: {
    id: string;
  };
  Body: {
    name: string;
    email: string;
  };
}

fastify.get<UserRequest>("/users/:id", async (request, reply) => {
  // request.params.id is typed!
  // request.body is typed!
});
```

---

## ⚠️ Common Mistakes

### 1. **Not Awaiting register()**

```javascript
// ❌ Wrong
fastify.register(plugin);
fastify.listen(3000); // Plugin might not be loaded!

// ✅ Correct
await fastify.register(plugin);
await fastify.listen(3000);
```

### 2. **Modifying reply after return**

```javascript
// ❌ Wrong
fastify.get("/test", async (request, reply) => {
  reply.code(200);
  return { data: "value" };
  reply.header("X-Custom", "value"); // Never executed!
});

// ✅ Correct
fastify.get("/test", async (request, reply) => {
  reply.code(200).header("X-Custom", "value");
  return { data: "value" };
});
```

### 3. **Using express middleware directly**

```javascript
// ❌ Won't work
fastify.use(expressMiddleware);

// ✅ Use @fastify/express or convert to Fastify hook
await fastify.register(require("@fastify/express"));
fastify.use(expressMiddleware);
```

---

## 📊 Request Lifecycle

```
Incoming Request
      ↓
onRequest hooks
      ↓
preParsing hooks
      ↓
Parsing (body, querystring, params)
      ↓
preValidation hooks
      ↓
Validation (against schema)
      ↓
preHandler hooks
      ↓
Route Handler
      ↓
preSerialization hooks
      ↓
Serialization (with schema)
      ↓
onSend hooks
      ↓
Response Sent
      ↓
onResponse hooks
```

---

## 🔍 Debugging Tips

### 1. **Enable Logger**

```javascript
const fastify = require("fastify")({
  logger: {
    level: "info",
    prettyPrint: true,
  },
});

// In code
fastify.log.info("Server started");
fastify.log.error(error, "Error occurred");
```

### 2. **Request ID Tracking**

```javascript
fastify.addHook("onRequest", async (request, reply) => {
  request.log.info({ requestId: request.id }, "Request received");
});
```

### 3. **Schema Validation Errors**

```javascript
fastify.setErrorHandler((error, request, reply) => {
  if (error.validation) {
    request.log.error({ validation: error.validation });
    return reply.status(400).send({
      error: "Validation failed",
      details: error.validation,
    });
  }
});
```

---

## 📝 Summary

### Key Takeaways:

1. ✅ **Fastify is fast** - 2x faster than Express
2. ✅ **Schema-based** - JSON Schema for validation & serialization
3. ✅ **Plugin architecture** - Encapsulated, reusable modules
4. ✅ **Async/await native** - Modern JavaScript patterns
5. ✅ **TypeScript friendly** - First-class TypeScript support
6. ✅ **Low overhead** - Optimal for production
7. ✅ **Great DX** - Clear errors, good logging

### When to Use Fastify:

✅ **Use Fastify when:**

- Performance is critical
- Building API-first applications
- Want built-in validation
- Need good TypeScript support
- Building microservices

❌ **Stick with Express when:**

- Need huge middleware ecosystem
- Team already experienced with Express
- Simple applications where performance isn't critical
- Need specific Express-only middleware

---

**Next Step:** Lihat implementasi lengkap di `03-fastify-examples.js`!
