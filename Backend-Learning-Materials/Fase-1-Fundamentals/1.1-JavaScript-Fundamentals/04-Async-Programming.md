# 📚 Asynchronous Programming dalam JavaScript

## 🎯 Tujuan Pembelajaran

Setelah mempelajari materi ini, Anda akan memahami:

- Konsep synchronous vs asynchronous programming
- Callback functions dan callback hell
- Promises dan promise chaining
- Async/Await syntax (Modern way)
- Error handling dalam async code
- Parallel vs Sequential execution

---

## 📖 Penjelasan Fundamental

### Apa itu Asynchronous Programming?

**Asynchronous Programming** adalah cara menulis kode yang tidak menunggu operasi selesai sebelum melanjutkan ke baris berikutnya. Operasi yang memakan waktu lama dijalankan di background.

**Analogi:** Restoran fast food. Ketika Anda memesan (async operation), Anda diberi nomor antrian dan bisa duduk menunggu. Restoran tidak menunggu pesanan Anda selesai sebelum melayani pelanggan berikutnya. Ini berbeda dengan restoran fine dining yang melayani satu pelanggan sampai selesai baru lanjut ke berikutnya (synchronous).

---

## 🔄 Synchronous vs Asynchronous

### Synchronous (Blocking)

Kode dijalankan baris per baris. Baris berikutnya menunggu baris sebelumnya selesai.

```javascript
console.log("Start");
console.log("Middle");
console.log("End");

// Output:
// Start
// Middle
// End
```

**Masalah:** Jika ada operasi yang lama (fetch data dari server, baca file), seluruh program "hang" menunggu.

### Asynchronous (Non-blocking)

Operasi yang lama dijalankan di background. Kode lain bisa jalan sambil menunggu.

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Async operation");
}, 1000);

console.log("End");

// Output:
// Start
// End
// Async operation (setelah 1 detik)
```

---

## 🔙 Callback Functions

### Apa itu Callback?

**Callback** adalah function yang dikirim sebagai argument ke function lain dan dipanggil setelah operasi selesai.

```javascript
function fetchData(callback) {
  setTimeout(() => {
    const data = { id: 1, name: "John" };
    callback(data);
  }, 1000);
}

fetchData((data) => {
  console.log("Data received:", data);
});
```

### Callback Hell (Pyramid of Doom) 🔥

Masalah ketika callback di-nest terlalu dalam.

```javascript
getData(function (a) {
  getMoreData(a, function (b) {
    getMoreData(b, function (c) {
      getMoreData(c, function (d) {
        getMoreData(d, function (e) {
          // Terlalu dalam! Susah dibaca!
        });
      });
    });
  });
});
```

**Masalah Callback Hell:**

1. Susah dibaca (readability)
2. Susah di-maintain
3. Error handling rumit
4. Tidak bisa menggunakan try-catch

---

## 🎯 Promises

### Apa itu Promise?

**Promise** adalah object yang merepresentasikan hasil akhir (atau kegagalan) dari operasi asynchronous.

**Analogi:** Promise seperti receipt ketika memesan makanan. Receipt adalah "janji" bahwa makanan Anda akan datang. Receipt bisa fulfilled (makanan datang) atau rejected (habis/error).

### Promise States

1. **Pending** - Sedang proses (belum selesai)
2. **Fulfilled** - Berhasil (resolve)
3. **Rejected** - Gagal (reject)

### Membuat Promise

```javascript
const myPromise = new Promise((resolve, reject) => {
  // Async operation
  const success = true;

  if (success) {
    resolve("Operation successful!"); // Fulfilled
  } else {
    reject("Operation failed!"); // Rejected
  }
});
```

### Menggunakan Promise dengan .then() dan .catch()

```javascript
myPromise
  .then((result) => {
    console.log(result); // Jika resolve
  })
  .catch((error) => {
    console.error(error); // Jika reject
  })
  .finally(() => {
    console.log("Cleanup"); // Selalu dijalankan
  });
```

### Promise Chaining

Promise bisa di-chain untuk operasi berurutan.

```javascript
fetchUser()
  .then((user) => {
    console.log("User:", user);
    return fetchPosts(user.id); // Return promise baru
  })
  .then((posts) => {
    console.log("Posts:", posts);
    return fetchComments(posts[0].id);
  })
  .then((comments) => {
    console.log("Comments:", comments);
  })
  .catch((error) => {
    console.error("Error:", error); // Catch semua error
  });
```

---

## ⭐ Async/Await (Modern Way - Recommended)

### Apa itu Async/Await?

**Async/Await** adalah syntactic sugar untuk bekerja dengan Promises. Membuat async code terlihat seperti synchronous code.

### Syntax

#### 1. **async function** - Function yang return Promise

```javascript
async function fetchData() {
  return "Data"; // Otomatis dibungkus dalam Promise
}

// Sama dengan:
function fetchData() {
  return Promise.resolve("Data");
}
```

#### 2. **await** - Menunggu Promise selesai

```javascript
async function getUser() {
  const response = await fetch("api/user"); // Wait sampai selesai
  const data = await response.json(); // Wait lagi
  return data;
}
```

**Penting:** `await` hanya bisa digunakan di dalam `async function`!

### Keuntungan Async/Await

1. ✅ **Lebih readable** - Terlihat seperti synchronous code
2. ✅ **Error handling lebih mudah** - Bisa pakai try-catch
3. ✅ **Debugging lebih mudah** - Stack trace lebih jelas
4. ✅ **Avoid callback hell** - Tidak ada nested callbacks

### Contoh Perbandingan

#### Dengan Promises (Old Way):

```javascript
function getUser() {
  return fetch("api/user")
    .then((response) => response.json())
    .then((user) => {
      return fetch(`api/posts/${user.id}`);
    })
    .then((response) => response.json())
    .catch((error) => console.error(error));
}
```

#### Dengan Async/Await (Modern Way):

```javascript
async function getUser() {
  try {
    const response = await fetch("api/user");
    const user = await response.json();

    const postsResponse = await fetch(`api/posts/${user.id}`);
    const posts = await postsResponse.json();

    return posts;
  } catch (error) {
    console.error(error);
  }
}
```

---

## 🛡️ Error Handling dalam Async Code

### 1. **Try-Catch dengan Async/Await**

```javascript
async function fetchData() {
  try {
    const response = await fetch("api/data");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error:", error.message);
    throw error; // Re-throw jika perlu
  }
}
```

### 2. **Catch dengan Promises**

```javascript
fetchData()
  .then((data) => console.log(data))
  .catch((error) => console.error("Caught:", error));
```

### 3. **Error Handling Best Practices**

```javascript
async function processData() {
  try {
    const data = await fetchData();
    const processed = await process(data);
    return processed;
  } catch (error) {
    // Log error
    console.error("Error in processData:", error);

    // Bisa return default value
    return null;

    // Atau throw custom error
    // throw new Error("Failed to process data");
  } finally {
    // Cleanup code (selalu dijalankan)
    console.log("Cleanup done");
  }
}
```

---

## 🔄 Parallel vs Sequential Execution

### Sequential (Satu per satu)

```javascript
async function sequential() {
  const user = await fetchUser(); // Wait 1s
  const posts = await fetchPosts(); // Wait 1s
  const comments = await fetchComments(); // Wait 1s
  // Total: 3 seconds

  return { user, posts, comments };
}
```

### Parallel (Bersamaan) - ⭐ Lebih cepat!

```javascript
async function parallel() {
  // Start semua bersamaan
  const [user, posts, comments] = await Promise.all([
    fetchUser(), // 1s
    fetchPosts(), // 1s
    fetchComments(), // 1s
  ]);
  // Total: 1 second (yang paling lama)

  return { user, posts, comments };
}
```

### Promise Utility Methods

#### 1. **Promise.all()** - Wait semua selesai

```javascript
const promises = [fetch("api/1"), fetch("api/2"), fetch("api/3")];
const results = await Promise.all(promises);
// Jika salah satu reject, langsung reject semua
```

#### 2. **Promise.allSettled()** - Wait semua selesai (tidak peduli success/fail)

```javascript
const results = await Promise.allSettled(promises);
// [
//   { status: 'fulfilled', value: ... },
//   { status: 'rejected', reason: ... },
// ]
```

#### 3. **Promise.race()** - Yang pertama selesai

```javascript
const fastest = await Promise.race(promises);
// Return hasil yang pertama selesai (fulfilled atau rejected)
```

#### 4. **Promise.any()** - Yang pertama berhasil

```javascript
const firstSuccess = await Promise.any(promises);
// Return yang pertama fulfilled, ignore yang rejected
```

---

## 🎓 Syntax Penting yang Harus Dikuasai

| Syntax                                 | Kegunaan               | Contoh                             |
| -------------------------------------- | ---------------------- | ---------------------------------- |
| `async function name() {}`             | Declare async function | `async function getData() {}`      |
| `await promise`                        | Wait for promise       | `await fetch(url)`                 |
| `new Promise((resolve, reject) => {})` | Create promise         | `new Promise((res, rej) => {...})` |
| `promise.then(fn)`                     | Handle success         | `getData().then(data => {...})`    |
| `promise.catch(fn)`                    | Handle error           | `.catch(err => {...})`             |
| `promise.finally(fn)`                  | Always run             | `.finally(() => {...})`            |
| `Promise.all([...])`                   | Wait all promises      | `await Promise.all([p1, p2])`      |
| `Promise.race([...])`                  | First to finish        | `await Promise.race([p1, p2])`     |
| `try-catch-finally`                    | Error handling         | `try {...} catch(e) {...}`         |

---

## 💡 Best Practices

### 1. **Prefer Async/Await over Promises**

```javascript
// ✅ Good - Modern, readable
async function getUser() {
  const user = await fetchUser();
  return user;
}

// ❌ Avoid (unless chaining many operations)
function getUser() {
  return fetchUser().then((user) => user);
}
```

### 2. **Always Handle Errors**

```javascript
// ✅ Good
async function getData() {
  try {
    const data = await fetch(url);
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
}

// ❌ Bad - No error handling
async function getData() {
  const data = await fetch(url); // Jika error, crash!
  return data;
}
```

### 3. **Use Promise.all() for Independent Operations**

```javascript
// ✅ Good - Parallel (faster)
const [users, posts] = await Promise.all([fetchUsers(), fetchPosts()]);

// ❌ Bad - Sequential (slower)
const users = await fetchUsers();
const posts = await fetchPosts();
```

### 4. **Don't Forget to await**

```javascript
// ✅ Good
const data = await fetchData();
console.log(data);

// ❌ Bad - Missing await
const data = fetchData(); // Returns Promise, not data!
console.log(data); // Promise object, bukan data!
```

### 5. **Avoid Mixing Async/Await with .then()**

```javascript
// ✅ Good - Consistent
async function getData() {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

// ❌ Bad - Mixing styles
async function getData() {
  const response = await fetch(url);
  return response.json().then((data) => data); // Confusing!
}
```

---

## 📝 Contoh Kasus Nyata: API Requests

### Scenario: Fetch User dan Posts-nya

```javascript
async function getUserWithPosts(userId) {
  try {
    // 1. Fetch user
    const userResponse = await fetch(`/api/users/${userId}`);
    if (!userResponse.ok) {
      throw new Error("User not found");
    }
    const user = await userResponse.json();

    // 2. Fetch user's posts
    const postsResponse = await fetch(`/api/users/${userId}/posts`);
    const posts = await postsResponse.json();

    // 3. Combine data
    return {
      ...user,
      posts,
    };
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw error;
  }
}

// Usage
getUserWithPosts(1)
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

---

## ❓ Pertanyaan Umum (FAQ)

**Q: Kapan menggunakan callback vs Promise vs Async/Await?**
A: Gunakan Async/Await untuk semua kode baru. Hindari callback (kecuali untuk event handlers). Promises hanya jika perlu chaining kompleks.

**Q: Apakah async/await lebih lambat dari Promises?**
A: Tidak! Async/await adalah syntactic sugar untuk Promises. Performance-nya sama.

**Q: Bisa pakai await di luar async function?**
A: Tidak di JavaScript biasa. Tapi bisa di top-level module (ES2022) atau di browser console.

**Q: Apa bedanya Promise.all() vs Promise.allSettled()?**
A: Promise.all() reject jika salah satu reject. Promise.allSettled() menunggu semua selesai tanpa peduli success/fail.

---

## 🔗 Lihat Juga

- [Functions dan Scope](../1.1-JavaScript-Fundamentals/02-Functions-and-Scope.md)
- [Error Handling](../1.1-JavaScript-Fundamentals/05-Error-Handling.md)
- [Fetch API dan HTTP Requests](../1.3-Web-Fundamentals/02-HTTP-and-APIs.md)

---

## 📚 Referensi

- [MDN Web Docs - Async Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [JavaScript.info - Async/Await](https://javascript.info/async-await)
- [Promises/A+ Specification](https://promisesaplus.com/)
