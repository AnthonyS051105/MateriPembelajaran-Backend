# 🌐 HTTP Protocol - HyperText Transfer Protocol

> **HTTP adalah fondasi dari World Wide Web - pahami ini, pahami internet!**

---

## 📚 Table of Contents

1. [Apa itu HTTP?](#-apa-itu-http)
2. [Bagaimana Web Bekerja?](#-bagaimana-web-bekerja)
3. [HTTP Request](#-http-request)
4. [HTTP Response](#-http-response)
5. [HTTP Methods](#-http-methods)
6. [HTTP Status Codes](#-http-status-codes)
7. [HTTP Headers](#-http-headers)
8. [HTTPS vs HTTP](#-https-vs-http)
9. [Cookies & Sessions](#-cookies--sessions)
10. [HTTP Versions](#-http-versions)
11. [Best Practices](#-best-practices)

---

## 🎯 Apa itu HTTP?

**HTTP (HyperText Transfer Protocol)** adalah protocol yang digunakan untuk komunikasi antara client (browser) dan server di web.

### Analogi Sederhana:

HTTP seperti **aturan percakapan** antara pelayan restoran dan dapur:

```
Pelayan (Client)      →  "1 nasi goreng, pedas"  →      Dapur (Server)
                      ←  "Siap, tunggu 10 menit"  ←
                      ←  "Pesanan siap!"           ←
Pelayan (Client)      ←  🍛 Nasi Goreng            ←      Dapur (Server)
```

Tanpa aturan jelas, dapur tidak tahu apa yang diminta pelayan!

---

### Karakteristik HTTP:

1. **Stateless** - Setiap request independen (tidak ingat request sebelumnya)
2. **Text-based** - Protocol yang human-readable
3. **Application Layer** - Bekerja di layer tertinggi OSI model
4. **Client-Server** - Client request, server response

---

## 🔄 Bagaimana Web Bekerja?

### Complete Flow:

```
┌─────────────┐                                    ┌─────────────┐
│   Browser   │                                    │   Server    │
│  (Client)   │                                    │             │
└──────┬──────┘                                    └──────┬──────┘
       │                                                  │
       │ 1. Ketik URL: https://api.example.com/users     │
       │                                                  │
       │ 2. DNS Lookup (ubah domain ke IP)               │
       │    api.example.com → 192.168.1.100              │
       │                                                  │
       │ 3. TCP Connection (3-way handshake)             │
       │ ──────────────── SYN ────────────────────────→  │
       │ ←──────────────── SYN-ACK ────────────────────  │
       │ ──────────────── ACK ────────────────────────→  │
       │                                                  │
       │ 4. HTTP Request                                  │
       │ ──────────────────────────────────────────────→ │
       │    GET /users HTTP/1.1                          │
       │    Host: api.example.com                        │
       │                                                  │
       │                         5. Server Process Request│
       │                            - Route to handler    │
       │                            - Query database      │
       │                            - Format response     │
       │                                                  │
       │ 6. HTTP Response                                 │
       │ ←────────────────────────────────────────────── │
       │    HTTP/1.1 200 OK                              │
       │    Content-Type: application/json               │
       │    {"users": [...]}                             │
       │                                                  │
       │ 7. Render Response (tampilkan di browser)       │
       │                                                  │
```

---

### Step-by-Step Detail:

#### 1. **URL Parsing**

```
https://api.example.com:443/users?active=true#section

https://     → Protocol (HTTP Secure)
api.example.com → Domain
:443         → Port (default untuk HTTPS)
/users       → Path (endpoint)
?active=true → Query Parameters
#section     → Fragment (client-side)
```

#### 2. **DNS Resolution**

```
Browser: "Siapa IP address dari api.example.com?"
DNS Server: "192.168.1.100"

# Caching untuk speed
Local Cache → Router Cache → ISP Cache → Root DNS
```

#### 3. **TCP Connection**

```
Three-Way Handshake:
Client → SYN → Server        (Mau konek?)
Client ← SYN-ACK ← Server    (Oke, siap!)
Client → ACK → Server        (Confirmed!)

Sekarang bisa kirim data! ✅
```

#### 4. **TLS Handshake** (untuk HTTPS)

```
- Client & server exchange certificates
- Verify identity
- Establish encryption keys
- All data encrypted from now on
```

#### 5. **HTTP Request Sent**

```
- Browser builds HTTP request
- Sends over TCP connection
- Server receives & parses
```

#### 6. **Server Processing**

```
- Route request to handler
- Execute business logic
- Query database if needed
- Build response
```

#### 7. **HTTP Response Sent**

```
- Server sends response
- Client receives data
- Browser renders page
```

---

## 📤 HTTP Request

### Request Structure:

```http
GET /api/users/123 HTTP/1.1              ← Request Line
Host: api.example.com                    ← Headers
User-Agent: Mozilla/5.0                  │
Accept: application/json                 │
Authorization: Bearer token123           │
                                         ← Blank line
{"name": "John"}                         ← Body (optional)
```

---

### 1. Request Line

**Format:** `METHOD PATH VERSION`

```http
GET /api/users HTTP/1.1
POST /api/login HTTP/1.1
PUT /api/users/123 HTTP/1.1
DELETE /api/users/123 HTTP/1.1
```

---

### 2. Request Headers

Headers memberikan metadata tentang request.

**Common Headers:**

```http
# Host (REQUIRED)
Host: api.example.com

# Content Type
Content-Type: application/json
Content-Type: application/x-www-form-urlencoded
Content-Type: multipart/form-data

# Authentication
Authorization: Bearer eyJhbGc...
Authorization: Basic dXNlcjpwYXNz

# Accept (what client can handle)
Accept: application/json
Accept: text/html, application/xml

# User Agent (client info)
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)

# Referer (previous page)
Referer: https://example.com/page

# Cache Control
Cache-Control: no-cache
Cache-Control: max-age=3600

# Custom Headers
X-API-Key: abc123
X-Request-ID: uuid-here
```

---

### 3. Request Body

Body berisi data yang dikirim (untuk POST, PUT, PATCH).

**JSON:**

```http
POST /api/users HTTP/1.1
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

**Form Data:**

```http
POST /api/login HTTP/1.1
Content-Type: application/x-www-form-urlencoded

username=john&password=secret123
```

**Multipart (File Upload):**

```http
POST /api/upload HTTP/1.1
Content-Type: multipart/form-data; boundary=----WebKitFormBoundary

------WebKitFormBoundary
Content-Disposition: form-data; name="file"; filename="photo.jpg"
Content-Type: image/jpeg

[binary data]
------WebKitFormBoundary--
```

---

## 📥 HTTP Response

### Response Structure:

```http
HTTP/1.1 200 OK                          ← Status Line
Content-Type: application/json           ← Headers
Content-Length: 1234                     │
Cache-Control: max-age=3600              │
Set-Cookie: sessionId=abc123             │
                                         ← Blank line
{"message": "Success", "data": {...}}    ← Body
```

---

### 1. Status Line

**Format:** `VERSION STATUS_CODE STATUS_TEXT`

```http
HTTP/1.1 200 OK
HTTP/1.1 404 Not Found
HTTP/1.1 500 Internal Server Error
```

---

### 2. Response Headers

```http
# Content Info
Content-Type: application/json
Content-Length: 1234
Content-Encoding: gzip

# Caching
Cache-Control: public, max-age=3600
Expires: Wed, 21 Oct 2026 07:28:00 GMT
ETag: "33a64df551425fcc55e4d42a148795d9"

# Security
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
X-Frame-Options: DENY

# CORS
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT
Access-Control-Allow-Headers: Content-Type

# Cookies
Set-Cookie: sessionId=abc123; HttpOnly; Secure
Set-Cookie: userId=123; Max-Age=3600; Path=/

# Location (for redirects)
Location: https://example.com/new-url

# Custom
X-RateLimit-Remaining: 99
X-Response-Time: 123ms
```

---

### 3. Response Body

Data yang dikirim dari server.

**JSON (most common for APIs):**

```json
{
  "status": "success",
  "data": {
    "id": 123,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**HTML:**

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Home</title>
  </head>
  <body>
    <h1>Welcome!</h1>
  </body>
</html>
```

**XML:**

```xml
<?xml version="1.0"?>
<response>
  <status>success</status>
  <data>
    <user>
      <id>123</id>
      <name>John Doe</name>
    </user>
  </data>
</response>
```

---

## 🔧 HTTP Methods

HTTP methods menentukan **action** yang ingin dilakukan.

### 1. **GET** - Retrieve Data

**Purpose:** Ambil data dari server (READ)

```http
GET /api/users HTTP/1.1
GET /api/users/123 HTTP/1.1
GET /api/posts?category=tech&limit=10 HTTP/1.1
```

**Characteristics:**

- ✅ Idempotent (call multiple times = same result)
- ✅ Safe (tidak mengubah data)
- ✅ Cacheable
- ❌ No request body
- ✅ Can have query parameters

**Example Use Cases:**

```javascript
// Get all users
GET /api/users

// Get specific user
GET /api/users/123

// Search users
GET /api/users?search=john&role=admin

// Get user posts
GET /api/users/123/posts
```

---

### 2. **POST** - Create New Resource

**Purpose:** Kirim data untuk create resource baru

```http
POST /api/users HTTP/1.1
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Characteristics:**

- ❌ NOT Idempotent (call twice = 2 resources created)
- ❌ NOT Safe (mengubah server state)
- ❌ NOT Cacheable
- ✅ Can have request body
- ✅ Response usually includes Location header

**Example Use Cases:**

```javascript
// Create user
POST /api/users
Body: { "name": "John", "email": "john@example.com" }

// User login
POST /api/auth/login
Body: { "username": "john", "password": "secret" }

// Create post
POST /api/posts
Body: { "title": "My Post", "content": "..." }

// Upload file
POST /api/upload
Body: FormData with file
```

---

### 3. **PUT** - Update Entire Resource

**Purpose:** Replace entire resource (full update)

```http
PUT /api/users/123 HTTP/1.1
Content-Type: application/json

{
  "name": "John Doe Updated",
  "email": "john.new@example.com",
  "age": 31,
  "address": "123 Main St"
}
```

**Characteristics:**

- ✅ Idempotent (call multiple times = same result)
- ❌ NOT Safe (mengubah data)
- ❌ NOT Cacheable
- ✅ Must include ALL fields
- ✅ Creates resource if not exists (optional behavior)

**Example:**

```javascript
// Update entire user
PUT /api/users/123
Body: {
  "name": "John Updated",
  "email": "new@example.com",
  "age": 31,
  "address": "New Address"
  // ALL fields required!
}
```

---

### 4. **PATCH** - Partial Update

**Purpose:** Update only specific fields

```http
PATCH /api/users/123 HTTP/1.1
Content-Type: application/json

{
  "email": "john.new@example.com"
}
```

**Characteristics:**

- ⚠️ NOT necessarily Idempotent
- ❌ NOT Safe (mengubah data)
- ❌ NOT Cacheable
- ✅ Only changed fields needed

**Example:**

```javascript
// Update only email
PATCH /api/users/123
Body: { "email": "new@example.com" }

// Update only status
PATCH /api/orders/456
Body: { "status": "shipped" }
```

**PUT vs PATCH:**

```javascript
// Current state
{
  "id": 123,
  "name": "John",
  "email": "john@example.com",
  "age": 30
}

// PUT - Must send ALL fields
PUT /api/users/123
{
  "name": "John",
  "email": "new@example.com",  // Changed
  "age": 30
}

// PATCH - Only send changed fields
PATCH /api/users/123
{
  "email": "new@example.com"  // Only this
}
```

---

### 5. **DELETE** - Remove Resource

**Purpose:** Hapus resource

```http
DELETE /api/users/123 HTTP/1.1
```

**Characteristics:**

- ✅ Idempotent (delete twice = same result)
- ❌ NOT Safe (mengubah data)
- ❌ NOT Cacheable
- ✅ Usually no request body

**Example:**

```javascript
// Delete user
DELETE / api / users / 123;

// Delete post
DELETE / api / posts / 456;

// Delete comment
DELETE / api / posts / 456 / comments / 789;
```

---

### 6. **HEAD** - Get Headers Only

**Purpose:** Same as GET, tapi tanpa body (hanya headers)

```http
HEAD /api/users/123 HTTP/1.1
```

**Use Cases:**

- Check if resource exists (without downloading)
- Check Content-Length before download
- Check Last-Modified date

---

### 7. **OPTIONS** - Get Allowed Methods

**Purpose:** Discover apa yang bisa dilakukan pada resource

```http
OPTIONS /api/users HTTP/1.1
```

**Response:**

```http
HTTP/1.1 200 OK
Allow: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
```

**Use Cases:**

- CORS preflight requests
- API discovery

---

### Quick Reference:

| Method  | Purpose         | Idempotent | Safe | Body |
| ------- | --------------- | ---------- | ---- | ---- |
| GET     | Read            | ✅         | ✅   | ❌   |
| POST    | Create          | ❌         | ❌   | ✅   |
| PUT     | Full Update     | ✅         | ❌   | ✅   |
| PATCH   | Partial Update  | ⚠️         | ❌   | ✅   |
| DELETE  | Delete          | ✅         | ❌   | ❌   |
| HEAD    | Headers Only    | ✅         | ✅   | ❌   |
| OPTIONS | Allowed Methods | ✅         | ✅   | ❌   |

---

## 📊 HTTP Status Codes

Status codes memberitahu **hasil** dari request.

### Format: `XYZ`

- **X (first digit)** - Category
- **YZ (last two)** - Specific status

---

### **1xx - Informational** (Rare)

Request received, continuing process.

```
100 Continue           - Client should continue sending data
101 Switching Protocols - Switching to WebSocket
102 Processing         - Server still processing (WebDAV)
```

**Usage:** Rare dalam REST APIs

---

### **2xx - Success** ✅

Request berhasil!

```
200 OK                 - Success (GET, PUT, PATCH)
201 Created            - Resource created (POST)
202 Accepted           - Accepted for processing (async)
204 No Content         - Success but no response body (DELETE)
206 Partial Content    - Partial data (range request)
```

**Examples:**

```javascript
// GET /api/users/123
200 OK
{ "id": 123, "name": "John" }

// POST /api/users
201 Created
Location: /api/users/124
{ "id": 124, "name": "Jane" }

// DELETE /api/users/123
204 No Content
(no body)

// PATCH /api/users/123
200 OK
{ "id": 123, "name": "Updated" }
```

---

### **3xx - Redirection** 🔄

Client must take additional action.

```
301 Moved Permanently      - Resource moved, update bookmarks
302 Found (Temporary)      - Resource temporarily at different URL
303 See Other              - Response at different URL (use GET)
304 Not Modified           - Use cached version
307 Temporary Redirect     - Temporary, keep same method
308 Permanent Redirect     - Permanent, keep same method
```

**Examples:**

```javascript
// Old API version
GET /v1/users/123
→ 301 Moved Permanently
Location: /v2/users/123

// Cached resource
GET /api/users/123
If-None-Match: "abc123"
→ 304 Not Modified
(use cached version)

// After POST, redirect to created resource
POST /api/users
→ 303 See Other
Location: /api/users/124
```

---

### **4xx - Client Error** ❌

Client made a mistake.

```
400 Bad Request            - Invalid syntax or data
401 Unauthorized           - Authentication required
403 Forbidden              - Authenticated but no permission
404 Not Found              - Resource doesn't exist
405 Method Not Allowed     - Method not supported for resource
406 Not Acceptable         - Can't satisfy Accept headers
408 Request Timeout        - Client took too long
409 Conflict               - Request conflicts with current state
410 Gone                   - Resource permanently deleted
411 Length Required        - Content-Length header required
413 Payload Too Large      - Request body too large
415 Unsupported Media Type - Wrong Content-Type
422 Unprocessable Entity   - Semantic errors in request
429 Too Many Requests      - Rate limit exceeded
```

**Examples:**

```javascript
// Missing required field
POST /api/users
Body: { "name": "John" }  // Missing email
→ 400 Bad Request
{ "error": "Email is required" }

// Not logged in
GET /api/profile
→ 401 Unauthorized
{ "error": "Authentication required" }

// Logged in but not admin
DELETE /api/users/123
→ 403 Forbidden
{ "error": "Admin access required" }

// Resource doesn't exist
GET /api/users/999999
→ 404 Not Found
{ "error": "User not found" }

// Validation failed
POST /api/users
Body: { "email": "invalid-email" }
→ 422 Unprocessable Entity
{ "errors": { "email": "Invalid email format" } }

// Too many requests
GET /api/users (101st request in minute)
→ 429 Too Many Requests
{ "error": "Rate limit exceeded. Try again in 60s" }
```

---

### **5xx - Server Error** 🔥

Server failed to fulfill valid request.

```
500 Internal Server Error  - Generic server error
501 Not Implemented        - Server doesn't support functionality
502 Bad Gateway            - Invalid response from upstream
503 Service Unavailable    - Server temporarily unavailable
504 Gateway Timeout        - Upstream server timeout
505 HTTP Version Not Supported
```

**Examples:**

```javascript
// Unhandled exception
GET /api/users/123
→ 500 Internal Server Error
{ "error": "An unexpected error occurred" }

// Database down
GET /api/users
→ 503 Service Unavailable
{ "error": "Database unavailable. Try again later." }

// Microservice timeout
GET /api/orders/123
→ 504 Gateway Timeout
{ "error": "Payment service timeout" }
```

---

### Status Code Decision Tree:

```
Request received
    │
    ├─ Success? ────→ 2xx
    │   ├─ Data returned? ───→ 200 OK
    │   ├─ Created? ─────────→ 201 Created
    │   └─ No content? ──────→ 204 No Content
    │
    ├─ Redirect? ───→ 3xx
    │   ├─ Permanent? ───────→ 301/308
    │   └─ Temporary? ───────→ 302/307
    │
    ├─ Client error? → 4xx
    │   ├─ Bad request? ─────→ 400
    │   ├─ Not authed? ──────→ 401
    │   ├─ Forbidden? ───────→ 403
    │   ├─ Not found? ───────→ 404
    │   ├─ Validation? ──────→ 422
    │   └─ Rate limit? ──────→ 429
    │
    └─ Server error? → 5xx
        ├─ Generic? ─────────→ 500
        ├─ Unavailable? ─────→ 503
        └─ Timeout? ─────────→ 504
```

---

## 📋 HTTP Headers

Headers = metadata about request/response.

### Request Headers:

#### **General Headers:**

```http
Cache-Control: no-cache, no-store, must-revalidate
Connection: keep-alive
Date: Wed, 08 Jan 2026 12:00:00 GMT
```

#### **Request-Specific:**

```http
# What client accepts
Accept: application/json, text/html
Accept-Language: en-US, en;q=0.9
Accept-Encoding: gzip, deflate, br

# Authentication
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Authorization: Basic dXNlcjpwYXNzd29yZA==

# Client info
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Referer: https://example.com/previous-page
From: user@example.com

# Content info (for POST/PUT)
Content-Type: application/json
Content-Length: 1234
Content-Encoding: gzip

# Conditional requests
If-Modified-Since: Wed, 08 Jan 2026 12:00:00 GMT
If-None-Match: "abc123xyz"

# CORS
Origin: https://example.com

# Custom headers
X-API-Key: secret-key-here
X-Request-ID: uuid-12345
X-Client-Version: 2.0.0
```

---

### Response Headers:

```http
# Content info
Content-Type: application/json; charset=utf-8
Content-Length: 2048
Content-Encoding: gzip
Content-Language: en

# Caching
Cache-Control: public, max-age=3600
Expires: Wed, 08 Jan 2026 13:00:00 GMT
ETag: "abc123xyz"
Last-Modified: Wed, 08 Jan 2026 12:00:00 GMT

# Security
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Content-Security-Policy: default-src 'self'

# CORS
Access-Control-Allow-Origin: https://example.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Max-Age: 86400

# Cookies
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Strict
Set-Cookie: userId=123; Max-Age=3600; Path=/; Domain=example.com

# Location (redirects, created resources)
Location: https://api.example.com/users/124

# Server info
Server: nginx/1.18.0
X-Powered-By: Express

# Rate limiting
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1609459200

# Custom
X-Response-Time: 123ms
X-Request-ID: uuid-12345
```

---

## 🔒 HTTPS vs HTTP

### HTTP (Insecure):

```
Client ──[Plain Text]──→ Attacker ──[Can Read]──→ Server
       ←[Plain Text]───           ←[Can Read]───
```

**Problems:**

- ❌ Data visible to anyone (passwords, credit cards!)
- ❌ No verification of server identity
- ❌ Data can be modified in transit

---

### HTTPS (Secure):

```
Client ──[Encrypted]──→ Attacker ──[Cannot Read]──→ Server
       ←[Encrypted]───           ←[Cannot Read]───
```

**Benefits:**

- ✅ Data encrypted (TLS/SSL)
- ✅ Server identity verified (certificate)
- ✅ Data integrity guaranteed

---

### How HTTPS Works:

```
1. Client Hello
   Client → Server: "Let's use HTTPS! Here are my supported ciphers"

2. Server Hello
   Server → Client: "OK! Here's my certificate and chosen cipher"

3. Certificate Verification
   Client: "Let me verify this certificate with CA"
   CA: "Yes, this server is legitimate"

4. Key Exchange
   Client ↔ Server: Exchange keys securely

5. Encrypted Communication
   All data now encrypted with shared keys ✅
```

---

### Certificate Example:

```
Certificate:
    Issued To: example.com
    Issued By: Let's Encrypt Authority
    Valid From: 2026-01-01
    Valid To: 2026-04-01
    Public Key: [key data]
    Signature: [signature data]
```

---

## 🍪 Cookies & Sessions

### Cookies

Small pieces of data stored in browser.

**Set Cookie (Server → Client):**

```http
HTTP/1.1 200 OK
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Strict; Max-Age=3600
Set-Cookie: theme=dark; Path=/; Max-Age=86400
```

**Send Cookie (Client → Server):**

```http
GET /api/profile HTTP/1.1
Cookie: sessionId=abc123; theme=dark
```

---

### Cookie Attributes:

```http
Set-Cookie: name=value; <attributes>

# Security
HttpOnly     - Not accessible via JavaScript (XSS protection)
Secure       - Only sent over HTTPS
SameSite     - CSRF protection
  ├─ Strict  - Never sent cross-site
  ├─ Lax     - Sent on top-level navigation
  └─ None    - Always sent (requires Secure)

# Lifetime
Max-Age=3600  - Expires in 3600 seconds
Expires=<date> - Expires at specific date

# Scope
Domain=example.com - Available to subdomains
Path=/api          - Available to /api/* only
```

---

### Sessions

Server-side data storage linked to client via session ID.

**Flow:**

```
1. Login
   POST /api/login
   → Server creates session
   → Response: Set-Cookie: sessionId=abc123

2. Subsequent Requests
   GET /api/profile
   Cookie: sessionId=abc123
   → Server looks up session
   → Knows who you are

3. Logout
   POST /api/logout
   → Server destroys session
   → Response: Set-Cookie: sessionId=; Max-Age=0
```

---

## 📶 HTTP Versions

### HTTP/1.0 (1996)

- One request per connection
- No persistent connections
- Very slow!

### HTTP/1.1 (1997) - Most Common

- ✅ Persistent connections (keep-alive)
- ✅ Pipelining (multiple requests)
- ✅ Chunked transfer encoding
- ✅ Host header (virtual hosting)

### HTTP/2 (2015) - Modern

- ✅ Binary protocol (faster parsing)
- ✅ Multiplexing (parallel requests on one connection)
- ✅ Header compression
- ✅ Server push
- ✅ Still uses HTTPS

### HTTP/3 (2022) - Cutting Edge

- ✅ QUIC protocol (UDP-based)
- ✅ Better performance on poor networks
- ✅ Faster connection establishment
- ✅ No head-of-line blocking

---

## ✅ Best Practices

### 1. **Use Appropriate Methods**

```javascript
// ✅ GOOD
GET /api/users          // Get list
POST /api/users         // Create
PUT /api/users/123      // Full update
PATCH /api/users/123    // Partial update
DELETE /api/users/123   // Delete

// ❌ BAD
GET /api/deleteUser?id=123    // Use DELETE!
POST /api/updateUser          // Use PUT/PATCH!
```

### 2. **Use Appropriate Status Codes**

```javascript
// ✅ GOOD
Created → 201
Not Found → 404
Validation Error → 422
Server Error → 500

// ❌ BAD
Everything → 200
Error messages in body with 200 OK
```

### 3. **Include Meaningful Headers**

```http
Content-Type: application/json
Cache-Control: public, max-age=3600
X-Request-ID: uuid-for-tracking
```

### 4. **Always Use HTTPS in Production**

```
❌ http://api.example.com
✅ https://api.example.com
```

### 5. **Handle Errors Gracefully**

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is required",
    "field": "email"
  }
}
```

---

## 📚 Quick Reference

### Request:

```http
METHOD /path HTTP/1.1
Header: value
Header: value

body (optional)
```

### Response:

```http
HTTP/1.1 STATUS_CODE STATUS_TEXT
Header: value
Header: value

body
```

### Common Methods:

- **GET** - Read
- **POST** - Create
- **PUT** - Full update
- **PATCH** - Partial update
- **DELETE** - Delete

### Status Code Ranges:

- **2xx** - Success
- **3xx** - Redirect
- **4xx** - Client error
- **5xx** - Server error

---

## 🎯 Practice Exercises

1. **Analyze HTTP Traffic**

   - Open browser DevTools (F12)
   - Go to Network tab
   - Visit a website
   - Inspect requests/responses

2. **Make HTTP Requests**

   ```bash
   # Using curl
   curl -X GET https://api.github.com/users/github
   curl -X POST https://httpbin.org/post -d '{"key":"value"}'
   ```

3. **Build Simple API**
   - Create endpoints
   - Use correct methods
   - Return appropriate status codes

---

**Next:** [02-REST-API-Principles.md](02-REST-API-Principles.md) - Build proper APIs!

**Practice:** [01-http-examples.js](01-http-examples.js) - Hands-on HTTP with Node.js!

---

**Master HTTP, master the web! 🌐**
