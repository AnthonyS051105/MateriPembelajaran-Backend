# 🌐 Fase 1.3: Web Fundamentals

Selamat datang di **Fase 1.3 - Web Fundamentals**! Di fase ini Anda akan mempelajari fundamental dari web development, khususnya protokol HTTP dan prinsip REST API yang menjadi fondasi backend development.

## 📚 Topik yang Dipelajari

### 1. HTTP Protocol

**File:** [01-HTTP-Protocol.md](./01-HTTP-Protocol.md) | [01-http-examples.js](./01-http-examples.js)

Mempelajari protokol HTTP yang menjadi fondasi komunikasi web:

- Apa itu HTTP dan bagaimana cara kerjanya
- Request & Response structure
- HTTP Methods (GET, POST, PUT, PATCH, DELETE)
- HTTP Status Codes (1xx, 2xx, 3xx, 4xx, 5xx)
- HTTP Headers dan kegunaannya
- HTTPS dan security
- Cookies & Sessions
- HTTP versions (1.0, 1.1, 2, 3)

**Praktik:** Membuat HTTP server dengan Node.js built-in `http` module, handle berbagai methods, return proper status codes.

### 2. REST API Principles

**File:** [02-REST-API-Principles.md](./02-REST-API-Principles.md) | [02-rest-api-examples.js](./02-rest-api-examples.js)

Mempelajari prinsip-prinsip REST API design:

- REST architectural constraints
- Resource-based design
- HTTP methods dalam REST
- Status codes untuk REST
- Request & response format
- Filtering, sorting, pagination
- Versioning
- Best practices

**Praktik:** Implementasi complete REST API dengan CRUD operations, validation, error handling, filtering, sorting, dan pagination.

## 🎯 Learning Path

```
1. Pahami HTTP Protocol
   ├─ Baca 01-HTTP-Protocol.md
   ├─ Jalankan 01-http-examples.js
   └─ Eksperimen dengan curl/Postman

2. Pahami REST API
   ├─ Baca 02-REST-API-Principles.md
   ├─ Jalankan 02-rest-api-examples.js
   └─ Test semua endpoints
```

## 🚀 Quick Start

### Prerequisites

- Node.js v18+ terinstall
- Basic understanding of JavaScript
- Terminal/Command Line
- curl atau Postman untuk testing (optional)

### Menjalankan Examples

#### 1. HTTP Protocol Examples

```bash
cd Fase-1-Fundamentals/1.3-Web-Fundamentals
node 01-http-examples.js
```

Server akan berjalan di http://localhost:3000

Test endpoints:

```bash
# Lihat semua users
curl http://localhost:3000/api/users

# Buat user baru
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com"}'
```

#### 2. REST API Examples

```bash
node 02-rest-api-examples.js
```

Test dengan filtering, sorting, pagination:

```bash
# Filter by role
curl "http://localhost:3000/api/users?role=admin"

# Search users
curl "http://localhost:3000/api/users?search=john"
```

Lihat [HOW-TO-RUN.md](./HOW-TO-RUN.md) untuk panduan lengkap!

## ✅ Assessment Checklist

Setelah selesai fase ini, Anda harus bisa:

### HTTP Protocol

- [ ] Menjelaskan HTTP request/response cycle
- [ ] Memahami perbedaan GET, POST, PUT, PATCH, DELETE
- [ ] Memilih status code yang tepat untuk setiap situasi
- [ ] Membuat HTTP server dengan Node.js
- [ ] Handle request body dan query parameters
- [ ] Set response headers dengan benar

### REST API

- [ ] Menjelaskan 6 REST constraints
- [ ] Design resource-based URLs
- [ ] Implement CRUD operations dengan proper HTTP methods
- [ ] Return consistent JSON response format
- [ ] Implement validation dan error handling
- [ ] Implement filtering, sorting, pagination
- [ ] Follow REST best practices

## 📚 Resources

- [MDN: HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [HTTP Status Codes](https://httpstatuses.com/)
- [REST API Tutorial](https://restfulapi.net/)
- [Node.js HTTP Module](https://nodejs.org/api/http.html)

---

**Happy Learning! 🚀**

## File Materi

- `01-HTTP-Protocol.md` - Fundamental HTTP
- `01-http-examples.js` - Contoh HTTP dengan Node.js
- `02-REST-API-Principles.md` - Prinsip REST API
- `02-rest-api-examples.js` - Contoh implementasi REST API
