# 🌐 REST API Principles

## 📋 Daftar Isi

- [Apa itu REST API?](#apa-itu-rest-api)
- [REST Constraints](#rest-constraints)
- [Resource Design](#resource-design)
- [HTTP Methods dalam REST](#http-methods-dalam-rest)
- [Status Codes dalam REST](#status-codes-dalam-rest)
- [Request & Response Format](#request--response-format)
- [REST Best Practices](#rest-best-practices)
- [Quick Reference](#quick-reference)

---

## 🎯 Apa itu REST API?

**REST** (**RE**presentational **S**tate **T**ransfer) adalah **architectural style** untuk designing network applications. REST bukan protokol, bukan framework, tapi **prinsip-prinsip design** yang membuat API mudah dipahami, scalable, dan maintainable.

### Analogi: Perpustakaan

Bayangkan perpustakaan:

- **Resources** = Buku (setiap buku punya ID unik)
- **HTTP Methods** = Aksi (pinjam, kembalikan, cari, daftar buku baru)
- **Representations** = Format data (JSON, XML)
- **Stateless** = Setiap request berdiri sendiri (petugas tidak ingat request sebelumnya, semua info ada di request)

```
GET    /books        → Lihat daftar semua buku
GET    /books/123    → Lihat detail buku ID 123
POST   /books        → Daftarkan buku baru
PUT    /books/123    → Update seluruh info buku 123
PATCH  /books/123    → Update sebagian info buku 123
DELETE /books/123    → Hapus buku 123
```

### REST vs Non-REST

#### ❌ Non-REST (Bad Design)

```
POST /getUsers
POST /createUser
POST /updateUser
POST /deleteUser
```

**Masalah:** Semua menggunakan POST, tidak memanfaatkan HTTP methods, tidak jelas aksi apa dari URL.

#### ✅ REST (Good Design)

```
GET    /users       → Get all users
POST   /users       → Create new user
GET    /users/123   → Get user 123
PUT    /users/123   → Update user 123
DELETE /users/123   → Delete user 123
```

**Keuntungan:** Clear, predictable, memanfaatkan HTTP methods dengan benar.

---

## 🎨 REST Constraints

Roy Fielding (penemu REST) mendefinisikan **6 constraints** yang harus dipenuhi untuk disebut RESTful:

### 1. **Client-Server Architecture**

**Prinsip:** Separation of concerns antara client (UI) dan server (data/logic).

**Benefit:**

- Client bisa berganti tanpa ubah server
- Server bisa upgrade tanpa ubah client
- Bisa develop secara independent

```
Client (React App) ←→ REST API ←→ Database
Client (Mobile App) ←→ REST API ←→ Database
```

### 2. **Stateless**

**Prinsip:** Setiap request dari client harus mengandung **semua informasi** yang dibutuhkan server untuk memahaminya. Server **tidak menyimpan state** dari request sebelumnya.

#### ❌ Stateful (Bad)

```javascript
// Request 1
POST /login
{ username: "john", password: "secret" }
// Server: "OK, saya ingat john sudah login"

// Request 2
GET /profile
// Server: "Saya tahu ini john dari request sebelumnya"
```

#### ✅ Stateless (Good)

```javascript
// Request 1
POST /login
{ username: "john", password: "secret" }
// Response: { token: "abc123xyz" }

// Request 2
GET /profile
Authorization: Bearer abc123xyz
// Server: "Saya tidak ingat siapa ini, tapi token valid → john"
```

**Benefit:** Scalability (bisa tambah server tanpa worry tentang session), reliability (server restart tidak ada masalah).

### 3. **Cacheable**

**Prinsip:** Response harus explicitly menyatakan apakah cacheable atau tidak.

```http
HTTP/1.1 200 OK
Cache-Control: max-age=3600, public
ETag: "abc123"
```

**Benefit:** Mengurangi load di server, mempercepat response time.

### 4. **Uniform Interface**

**Prinsip:** Interface yang konsisten across entire API.

**Sub-principles:**

- **Resource identification:** Setiap resource punya URI unik
- **Resource manipulation through representations:** Client interact dengan representations (JSON, XML)
- **Self-descriptive messages:** Setiap message punya enough info untuk process
- **HATEOAS:** Hypermedia as the Engine of Application State

### 5. **Layered System**

**Prinsip:** Client tidak tahu apakah connected langsung ke server atau melalui intermediary (proxy, load balancer, cache).

```
Client → Load Balancer → API Gateway → Microservice A
                                     → Microservice B
```

### 6. **Code on Demand (Optional)**

**Prinsip:** Server bisa kirim executable code (JavaScript) ke client.

**Contoh:** Server return JavaScript yang client execute.

---

## 🏗️ Resource Design

Resource adalah **noun** (kata benda), bukan **verb** (kata kerja).

### Resource Naming Rules

#### ✅ Good (Nouns)

```
/users
/users/123
/users/123/posts
/posts/456/comments
```

#### ❌ Bad (Verbs)

```
/getUsers
/createUser
/deleteUser
```

### Collection vs Singleton

- **Collection:** `/users` (many)
- **Singleton:** `/users/123` (one)

### Nested Resources

```
GET /users/123/posts          → Get all posts by user 123
GET /users/123/posts/456      → Get post 456 by user 123
POST /users/123/posts         → Create post for user 123
```

**Rule:** Jangan terlalu dalam (max 2-3 levels). Jika lebih, gunakan query params:

```
❌ /users/123/posts/456/comments/789/replies
✅ /comments/789/replies
```

### Plural vs Singular

**Best practice:** Gunakan **plural** untuk consistency.

```
✅ /users/123
❌ /user/123
```

### Use Cases

```
/users                    → All users
/users/123                → Specific user
/users/123/posts          → All posts by user 123
/users/123/avatar         → User's avatar (singleton sub-resource)
/posts?userId=123         → Alternative to nested (better for filtering)
```

---

## 🔧 HTTP Methods dalam REST

### GET - Read/Retrieve

**Purpose:** Retrieve data, tidak mengubah data.

**Idempotent:** ✅ Yes (call berkali-kali = result sama)  
**Safe:** ✅ Yes (tidak ada side effects)

```http
GET /users
GET /users/123
GET /users?role=admin&status=active
```

**Response:**

- **200 OK** → Success
- **404 Not Found** → Resource tidak ada
- **400 Bad Request** → Invalid query params

### POST - Create

**Purpose:** Create new resource.

**Idempotent:** ❌ No (call 2x = 2 resources)  
**Safe:** ❌ No

```http
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response:**

- **201 Created** → Success
- **Location: /users/123** → URI dari resource baru
- **400 Bad Request** → Validation error
- **409 Conflict** → Resource sudah ada (e.g., email duplicate)

### PUT - Full Update/Replace

**Purpose:** Replace entire resource.

**Idempotent:** ✅ Yes (call berkali-kali = result sama)  
**Safe:** ❌ No

```http
PUT /users/123
Content-Type: application/json

{
  "name": "John Updated",
  "email": "john.new@example.com",
  "age": 30
}
```

**Important:** Semua fields harus disertakan. Fields yang missing akan dihapus/null.

**Response:**

- **200 OK** → Updated, return updated resource
- **204 No Content** → Updated, no body
- **404 Not Found** → Resource tidak ada

### PATCH - Partial Update

**Purpose:** Update sebagian fields only.

**Idempotent:** ⚠️ Usually yes (depends on implementation)  
**Safe:** ❌ No

```http
PATCH /users/123
Content-Type: application/json

{
  "email": "newemail@example.com"
}
```

**Only** email yang diupdate, fields lain tetap.

**Response:**

- **200 OK** → Updated
- **404 Not Found** → Resource tidak ada

### DELETE - Remove

**Purpose:** Delete resource.

**Idempotent:** ✅ Yes (call 2x = result sama, resource tetap terhapus)  
**Safe:** ❌ No

```http
DELETE /users/123
```

**Response:**

- **204 No Content** → Deleted, no body
- **200 OK** → Deleted, return deleted resource
- **404 Not Found** → Resource sudah tidak ada

### Method Comparison

| Method | Purpose        | Idempotent | Safe | Request Body | Response Body |
| ------ | -------------- | ---------- | ---- | ------------ | ------------- |
| GET    | Read           | ✅         | ✅   | ❌           | ✅            |
| POST   | Create         | ❌         | ❌   | ✅           | ✅            |
| PUT    | Full Update    | ✅         | ❌   | ✅           | Optional      |
| PATCH  | Partial Update | ⚠️         | ❌   | ✅           | Optional      |
| DELETE | Remove         | ✅         | ❌   | ❌           | Optional      |

---

## 📊 Status Codes dalam REST

### 2xx Success

```
200 OK                  → GET/PUT/PATCH success
201 Created             → POST success (new resource)
204 No Content          → DELETE success, atau PUT/PATCH tanpa body
```

### 4xx Client Errors

```
400 Bad Request         → Invalid request (validation error)
401 Unauthorized        → Authentication required
403 Forbidden           → Authenticated tapi tidak punya permission
404 Not Found           → Resource tidak ada
405 Method Not Allowed  → Method tidak supported (e.g., DELETE tidak allowed)
409 Conflict            → Resource conflict (e.g., duplicate)
422 Unprocessable Entity → Validation error (alternative to 400)
429 Too Many Requests   → Rate limit exceeded
```

### 5xx Server Errors

```
500 Internal Server Error → Server error (generic)
503 Service Unavailable   → Server down/maintenance
```

### REST Status Code Usage

```javascript
// GET /users/123
200 OK → User found
404 Not Found → User tidak ada

// POST /users
201 Created → User created
400 Bad Request → Invalid data
409 Conflict → Email already exists

// PUT /users/123
200 OK → Updated with body
204 No Content → Updated without body
404 Not Found → User tidak ada

// PATCH /users/123
200 OK → Updated
404 Not Found → User tidak ada

// DELETE /users/123
204 No Content → Deleted
404 Not Found → Already deleted
```

---

## 📦 Request & Response Format

### Request Structure

```http
POST /api/users HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer eyJhbGc...
Accept: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

### Response Structure

#### Success Response (200 OK)

```json
{
  "status": "success",
  "data": {
    "id": 123,
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Error Response (400 Bad Request)

```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": {
    "email": "Email is required",
    "age": "Age must be a positive number"
  },
  "code": "VALIDATION_ERROR",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

#### Collection Response (200 OK)

```json
{
  "status": "success",
  "data": [
    { "id": 1, "name": "John" },
    { "id": 2, "name": "Jane" }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 42,
    "totalPages": 5
  }
}
```

### JSON Response Keys

**Standard keys:**

- `status`: "success" atau "error"
- `data`: Actual data
- `message`: Human-readable message
- `errors`: Validation errors (object)
- `code`: Error code (string)
- `timestamp`: ISO 8601 timestamp

---

## ✨ REST Best Practices

### 1. Versioning

Gunakan versioning untuk backward compatibility.

```
✅ /v1/users
✅ /api/v1/users
✅ Header: Accept: application/vnd.myapi.v1+json
```

### 2. Filtering, Sorting, Pagination

#### Filtering

```
GET /users?role=admin&status=active
GET /posts?category=tech&published=true
```

#### Sorting

```
GET /users?sort=createdAt:desc
GET /users?sort=-createdAt        (minus = descending)
```

#### Pagination

```
GET /users?page=2&pageSize=10
GET /users?offset=20&limit=10
```

**Response headers:**

```
X-Total-Count: 142
X-Page: 2
X-Page-Size: 10
```

### 3. Searching

```
GET /users?search=john
GET /users?q=john
```

### 4. Field Selection (Sparse Fieldsets)

```
GET /users?fields=id,name,email
GET /users?fields=-password,-ssn   (exclude fields)
```

### 5. Relationships/Associations

```
GET /users/123?include=posts,comments
GET /posts?include=author,comments.author
```

### 6. Authentication

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 7. Rate Limiting

**Response headers:**

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640000000
```

**Response when exceeded:**

```
429 Too Many Requests
Retry-After: 3600
```

### 8. HATEOAS (Hypermedia)

Response includes links to related resources.

```json
{
  "data": {
    "id": 123,
    "name": "John Doe"
  },
  "links": {
    "self": "/users/123",
    "posts": "/users/123/posts",
    "avatar": "/users/123/avatar"
  }
}
```

### 9. Use Nouns, Not Verbs

```
✅ GET /users
❌ GET /getUsers

✅ POST /users
❌ POST /createUser
```

### 10. Error Consistency

Gunakan consistent error format:

```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": {
    "email": "Email must be valid"
  },
  "code": "VALIDATION_ERROR",
  "timestamp": "2024-01-15T10:30:00Z",
  "path": "/api/users",
  "requestId": "abc-123-xyz"
}
```

---

## 📚 Quick Reference

### REST Resource Examples

```
# Users
GET    /users           → List all users
GET    /users/123       → Get user 123
POST   /users           → Create user
PUT    /users/123       → Update user 123 (full)
PATCH  /users/123       → Update user 123 (partial)
DELETE /users/123       → Delete user 123

# Posts
GET    /posts?userId=123  → Posts by user 123
GET    /posts/456         → Post 456
POST   /posts             → Create post
PUT    /posts/456         → Update post
DELETE /posts/456         → Delete post

# Comments
GET    /posts/456/comments       → Comments on post 456
POST   /posts/456/comments       → Add comment to post 456
DELETE /comments/789              → Delete comment 789
```

### Status Code Decision Tree

```
Request berhasil?
├─ Yes → Data direturn?
│  ├─ Yes → 200 OK
│  └─ No → 204 No Content
└─ No → Siapa yang salah?
   ├─ Client → 4xx
   │  ├─ Auth missing → 401
   │  ├─ No permission → 403
   │  ├─ Not found → 404
   │  └─ Invalid data → 400/422
   └─ Server → 5xx
      ├─ Generic error → 500
      └─ Unavailable → 503
```

### REST Checklist

- [ ] Use HTTP methods correctly (GET, POST, PUT, PATCH, DELETE)
- [ ] Use nouns for resources, not verbs
- [ ] Use plural for collections (`/users` not `/user`)
- [ ] Return appropriate status codes
- [ ] Be consistent with JSON response format
- [ ] Implement versioning (`/v1/users`)
- [ ] Support filtering, sorting, pagination
- [ ] Use stateless authentication (JWT tokens)
- [ ] Implement rate limiting
- [ ] Document your API (Swagger/OpenAPI)
- [ ] Use HTTPS in production

---

## 🎓 Kesimpulan

**REST API** bukan hanya tentang menggunakan HTTP, tapi tentang **designing intuitive, predictable, and scalable APIs**. Follow these principles:

1. **Resources** = Nouns (`/users`, `/posts`)
2. **HTTP Methods** = Actions (GET, POST, PUT, PATCH, DELETE)
3. **Status Codes** = Outcomes (200, 404, 500)
4. **Stateless** = Each request is independent
5. **Consistent** = Predictable patterns across API

Dengan mengikuti REST principles, API Anda akan:

- ✅ Mudah dipahami developers lain
- ✅ Scalable dan maintainable
- ✅ Compatible dengan banyak clients (web, mobile, IoT)
- ✅ Follow industry standards

**Next:** Practice! Buka `02-rest-api-examples.js` untuk implement REST API lengkap dengan Node.js! 🚀
