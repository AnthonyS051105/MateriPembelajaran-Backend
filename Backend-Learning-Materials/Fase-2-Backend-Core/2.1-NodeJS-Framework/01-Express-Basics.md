# Express.js Basics

## 📚 Pengenalan Express.js

Express.js adalah web application framework untuk Node.js yang paling populer dan banyak digunakan. Express.js menyediakan fitur-fitur robust untuk membuat web dan mobile applications dengan mudah dan cepat.

### 🎯 Mengapa Belajar Express.js?

1. **Minimalis dan Fleksibel** - Express tidak memaksakan struktur tertentu, Anda bebas mengatur aplikasi sesuai kebutuhan
2. **Ekosistem Besar** - Ribuan middleware tersedia untuk berbagai kebutuhan
3. **Performa Tinggi** - Built on top of Node.js yang sangat cepat
4. **Mudah Dipelajari** - API yang simple dan dokumentasi lengkap
5. **Industry Standard** - Digunakan oleh banyak perusahaan besar

### 💡 Konsep Fundamental

#### 1. **Server HTTP**

Express.js pada dasarnya adalah wrapper di atas modul HTTP Node.js yang mempermudah pembuatan server.

**Analogi:** Bayangkan Anda ingin membuka restoran. Node.js HTTP adalah bangunan kosong, sedangkan Express.js adalah restoran yang sudah dilengkapi dengan meja, kursi, dapur, dan sistem pemesanan.

#### 2. **Request dan Response**

- **Request (req):** Data yang dikirim client ke server (seperti pesanan pelanggan)
- **Response (res):** Data yang dikirim server ke client (seperti makanan yang disajikan)

#### 3. **Routing**

Routing menentukan bagaimana aplikasi merespons request client ke endpoint tertentu (URL + HTTP method).

**Analogi:** Routing seperti menu restoran - setiap item menu (route) memiliki cara pembuatan berbeda (handler function).

#### 4. **Middleware**

Middleware adalah function yang memiliki akses ke request, response, dan next middleware. Middleware bisa mengubah request/response atau menghentikan request chain.

**Analogi:** Middleware seperti checklist kualitas di restoran - sebelum makanan sampai ke pelanggan, harus melewati quality control, packaging, dll.

---

## 🔧 Syntax dan Konsep Penting

### 1. **Membuat Express Application**

```javascript
const express = require("express");
const app = express();
```

**Penjelasan:**

- `require('express')` - Import Express module
- `express()` - Membuat instance aplikasi Express
- `app` - Object utama yang digunakan untuk konfigurasi server

### 2. **HTTP Methods**

```javascript
app.get(path, handler); // Mengambil data
app.post(path, handler); // Membuat data baru
app.put(path, handler); // Update data (replace)
app.patch(path, handler); // Update data (partial)
app.delete(path, handler); // Hapus data
```

**Kapan Menggunakan:**

- **GET:** Mengambil data (tidak mengubah state server)
- **POST:** Membuat resource baru
- **PUT:** Update keseluruhan resource
- **PATCH:** Update sebagian resource
- **DELETE:** Hapus resource

### 3. **Request Object (req)**

```javascript
req.params; // Parameter dari URL (/user/:id)
req.query; // Query string (?name=john&age=25)
req.body; // Data dari request body (POST/PUT)
req.headers; // HTTP headers
req.method; // HTTP method (GET, POST, dll)
req.url; // URL yang diminta
```

### 4. **Response Object (res)**

```javascript
res.send(); // Kirim response (auto detect type)
res.json(); // Kirim JSON response
res.status(); // Set HTTP status code
res.sendFile(); // Kirim file
res.redirect(); // Redirect ke URL lain
res.render(); // Render template
```

### 5. **Status Codes (HTTP)**

**Kelompok Status:**

- **1xx:** Informational (jarang digunakan)
- **2xx:** Success
  - 200: OK
  - 201: Created (untuk POST yang berhasil)
  - 204: No Content
- **3xx:** Redirection
  - 301: Moved Permanently
  - 302: Found (temporary redirect)
- **4xx:** Client Error
  - 400: Bad Request
  - 401: Unauthorized (belum login)
  - 403: Forbidden (tidak punya akses)
  - 404: Not Found
  - 422: Unprocessable Entity (validation error)
- **5xx:** Server Error
  - 500: Internal Server Error
  - 503: Service Unavailable

### 6. **Middleware Setup**

```javascript
// Built-in middleware
app.use(express.json()); // Parse JSON body
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded body
app.use(express.static("public")); // Serve static files

// Custom middleware
app.use((req, res, next) => {
  // Your logic here
  next(); // Pass ke middleware berikutnya
});
```

### 7. **Error Handling**

```javascript
// Error handling middleware (4 parameters)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});
```

---

## 📖 Struktur Dasar Aplikasi Express

```
project/
├── node_modules/       # Dependencies
├── public/             # Static files (CSS, JS, images)
├── routes/             # Route handlers
├── views/              # Template files
├── app.js              # Main application file
├── package.json        # Project metadata & dependencies
└── .gitignore          # Files to ignore in git
```

---

## 🎓 Best Practices

### 1. **Gunakan Environment Variables**

```javascript
const PORT = process.env.PORT || 3000;
```

### 2. **Error Handling yang Proper**

```javascript
// Async error handling
app.get("/user/:id", async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);
    res.json(user);
  } catch (error) {
    next(error); // Pass ke error handler
  }
});
```

### 3. **Validasi Input**

```javascript
// Selalu validasi input dari user
if (!req.body.email) {
  return res.status(400).json({ error: "Email is required" });
}
```

### 4. **Gunakan Router untuk Organisasi**

```javascript
// routes/users.js
const router = express.Router();
router.get("/", getAllUsers);
router.post("/", createUser);
module.exports = router;

// app.js
const userRoutes = require("./routes/users");
app.use("/api/users", userRoutes);
```

### 5. **Security Headers**

```javascript
// Gunakan helmet untuk security headers
const helmet = require("helmet");
app.use(helmet());
```

---

## 🚀 Lifecycle Request di Express

```
1. Request masuk ke server
         ↓
2. Middleware global dijalankan (app.use)
         ↓
3. Route matching (mencari route yang cocok)
         ↓
4. Route-specific middleware
         ↓
5. Route handler (controller)
         ↓
6. Response dikirim ke client
```

**Catatan Penting:**

- Middleware dijalankan sesuai urutan deklarasi
- Jika middleware tidak memanggil `next()`, request chain berhenti
- Error middleware memiliki 4 parameter: `(err, req, res, next)`

---

## 📝 Tips Debugging

1. **Console.log Request Details**

```javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
```

2. **Gunakan Debugger**

```javascript
// Tambahkan breakpoint
debugger;
```

3. **Check Response Status**

```javascript
res.status(200).json({ message: "Success" });
```

---

## 🔍 Kesimpulan

Express.js adalah framework yang powerful namun simple untuk membangun web applications. Kunci untuk menguasai Express adalah memahami:

1. ✅ Request/Response cycle
2. ✅ Routing dan HTTP methods
3. ✅ Middleware concept
4. ✅ Error handling
5. ✅ Async programming patterns

**Next Step:** Pelajari contoh implementasi lengkap di file `01-express-examples.js` untuk melihat semua konsep ini dalam action!
