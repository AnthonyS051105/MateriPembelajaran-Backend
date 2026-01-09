# 🚀 How to Run - Web Fundamentals

Panduan lengkap untuk menjalankan dan testing code examples di Fase 1.3 Web Fundamentals.

## 📋 Prerequisites

### 1. Install Node.js

```bash
# Check if Node.js terinstall
node --version  # Should be v18 or higher

# Jika belum terinstall, download dari:
# https://nodejs.org/
```

### 2. Install curl (Optional, untuk testing)

```bash
# Linux/Mac (biasanya sudah terinstall)
curl --version

# Windows: Download dari https://curl.se/windows/
# Atau gunakan Postman sebagai alternatif
```

### 3. Navigate ke folder

```bash
cd Backend-Learning-Materials/Fase-1-Fundamentals/1.3-Web-Fundamentals
```

## 📚 Running Examples

### Example 1: HTTP Protocol (`01-http-examples.js`)

#### Menjalankan Server

```bash
node 01-http-examples.js
```

Output yang akan terlihat:

```
📚 SECTION 1: Creating Simple HTTP Server
📚 SECTION 2: Request Object Properties
📚 SECTION 3: Handling Different HTTP Methods
📚 SECTION 4: HTTP Status Codes

============================================================
🚀 HTTP Server running!
📍 URL: http://localhost:3000
============================================================
```

Server sekarang berjalan! Buka terminal baru untuk testing.

#### Testing dengan Browser

Buka browser dan akses:

```
http://localhost:3000
```

Anda akan melihat halaman dengan daftar endpoints.

#### Testing dengan curl

**1. GET Request - Ambil semua users**

```bash
curl http://localhost:3000/api/users
```

Expected output:

```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    ...
  ],
  "count": 3
}
```

**2. GET with Query Params - Search users**

```bash
curl "http://localhost:3000/api/users?search=john"
```

**3. POST Request - Create user**

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Wonder","email":"alice@example.com"}'
```

Expected: `201 Created` with new user data

**4. PUT Request - Full update**

```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"John Updated","email":"john.new@example.com"}'
```

**5. PATCH Request - Partial update**

```bash
curl -X PATCH http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"email":"newemail@example.com"}'
```

**6. DELETE Request**

```bash
curl -X DELETE http://localhost:3000/api/users/1 -v
```

Expected: `204 No Content` (no body)

#### Stop Server

Press `Ctrl + C` di terminal untuk stop server.

---

### Example 2: REST API (`02-rest-api-examples.js`)

#### Menjalankan Server

```bash
node 02-rest-api-examples.js
```

Output:

```
======================================================================
🚀 REST API Server running!
📍 URL: http://localhost:3000
======================================================================
```

#### Testing CRUD Operations

**1. GET all users**

```bash
curl http://localhost:3000/api/users
```

**2. GET single user**

```bash
curl http://localhost:3000/api/users/1
```

**3. CREATE new user**

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Wonder",
    "email": "alice@example.com",
    "role": "user"
  }'
```

Expected: `201 Created` with `Location` header

**4. UPDATE user (full)**

```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated",
    "email": "john.updated@example.com",
    "role": "admin"
  }'
```

**5. UPDATE user (partial)**

```bash
curl -X PATCH http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"email":"partial.update@example.com"}'
```

**6. DELETE user**

```bash
curl -X DELETE http://localhost:3000/api/users/1 -v
```

#### Testing Filtering

**Filter by role:**

```bash
curl "http://localhost:3000/api/users?role=admin"
```

**Search in name/email:**

```bash
curl "http://localhost:3000/api/users?search=john"
```

#### Testing Sorting

**Sort ascending:**

```bash
curl "http://localhost:3000/api/users?sort=name:asc"
```

**Sort descending:**

```bash
curl "http://localhost:3000/api/users?sort=createdAt:desc"
```

#### Testing Pagination

**Page 1 with 2 items:**

```bash
curl "http://localhost:3000/api/users?page=1&pageSize=2"
```

Check response headers:

```bash
curl -v "http://localhost:3000/api/users?page=1&pageSize=2"
```

Headers:

```
X-Total-Count: 3
X-Page: 1
X-Page-Size: 2
X-Total-Pages: 2
```

#### Kombinasi Filters

**Filter + Sort + Pagination:**

```bash
curl "http://localhost:3000/api/users?role=user&sort=name:asc&page=1&pageSize=5"
```

---

## 🧪 Testing dengan Postman

### Setup Postman Collection

1. **Import Collection**

   - Buka Postman
   - Click "Import"
   - Paste URL atau file JSON (jika punya)

2. **Create Requests Manually**

#### GET All Users

```
Method: GET
URL: http://localhost:3000/api/users
Headers: (none required)
```

#### POST Create User

```
Method: POST
URL: http://localhost:3000/api/users
Headers:
  Content-Type: application/json
Body (raw JSON):
{
  "name": "Alice Wonder",
  "email": "alice@example.com",
  "role": "user"
}
```

#### PUT Update User

```
Method: PUT
URL: http://localhost:3000/api/users/1
Headers:
  Content-Type: application/json
Body (raw JSON):
{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "role": "admin"
}
```

#### PATCH Partial Update

```
Method: PATCH
URL: http://localhost:3000/api/users/1
Headers:
  Content-Type: application/json
Body (raw JSON):
{
  "email": "new.email@example.com"
}
```

#### DELETE User

```
Method: DELETE
URL: http://localhost:3000/api/users/1
Headers: (none required)
Body: (none)
```

---

## 🔧 Troubleshooting

### Error: Port Already in Use

**Problem:**

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution 1:** Kill process menggunakan port 3000

```bash
# Linux/Mac
lsof -ti:3000 | xargs kill

# Windows (Command Prompt)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Solution 2:** Ubah port di code

```javascript
const PORT = 3001; // Ubah dari 3000 ke 3001
```

### Error: Cannot Parse JSON

**Problem:**

```
{
  "status": "error",
  "message": "Invalid JSON"
}
```

**Solution:** Pastikan:

1. Header `Content-Type: application/json` ada
2. Body adalah valid JSON
3. Quotes menggunakan double quotes (`"`)

**Correct:**

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com"}'
```

**Wrong:**

```bash
# Missing Content-Type header
curl -X POST http://localhost:3000/api/users \
  -d '{"name":"Alice","email":"alice@example.com"}'
```

### Error: 404 Not Found

**Problem:**

```
{
  "status": "error",
  "message": "Route not found"
}
```

**Solution:**

1. Check URL spelling
2. Check HTTP method
3. Pastikan server running

### Error: ECONNREFUSED

**Problem:**

```
curl: (7) Failed to connect to localhost port 3000: Connection refused
```

**Solution:** Server belum running! Jalankan:

```bash
node 01-http-examples.js
# atau
node 02-rest-api-examples.js
```

---

## 📊 Expected Behavior

### Successful Responses

#### GET (200 OK)

```json
{
  "status": "success",
  "message": "Users retrieved",
  "data": [ ... ]
}
```

#### POST (201 Created)

```json
{
  "status": "success",
  "message": "User created",
  "data": {
    "id": 4,
    "name": "Alice",
    "email": "alice@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### DELETE (204 No Content)

```
(no body, just status code 204)
```

### Error Responses

#### 400 Bad Request (Validation Error)

```json
{
  "status": "error",
  "message": "Validation failed",
  "code": "VALIDATION_ERROR",
  "errors": {
    "email": "Email is required",
    "name": "Name must be at least 3 characters"
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

#### 404 Not Found

```json
{
  "status": "error",
  "message": "User with ID 999 not found",
  "code": "NOT_FOUND",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## 💡 Tips

1. **Gunakan `-v` flag** di curl untuk lihat full HTTP conversation:

   ```bash
   curl -v http://localhost:3000/api/users
   ```

2. **Format JSON output** dengan `jq`:

   ```bash
   curl http://localhost:3000/api/users | jq
   ```

3. **Save curl output** ke file:

   ```bash
   curl http://localhost:3000/api/users > users.json
   ```

4. **Test multiple requests** dengan script:

   ```bash
   #!/bin/bash
   curl http://localhost:3000/api/users
   curl http://localhost:3000/api/users/1
   curl http://localhost:3000/api/users/2
   ```

5. **Watch server logs** untuk debug:
   - Server akan print setiap request
   - Check method, pathname, query params

---

## 📚 Next Steps

Setelah berhasil menjalankan semua examples:

1. **Modify Code**

   - Tambah endpoint baru
   - Ubah response format
   - Tambah validation rules

2. **Build Your Own**

   - Buat REST API untuk "Books"
   - Buat REST API untuk "Products"
   - Tambah fitur authentication

3. **Learn More**
   - Express.js (framework lebih powerful)
   - Database integration (MongoDB, PostgreSQL)
   - Authentication & Authorization

---

**Happy Coding! 🚀**

_Jika masih ada issue, check code comments atau baca error messages dengan teliti!_
