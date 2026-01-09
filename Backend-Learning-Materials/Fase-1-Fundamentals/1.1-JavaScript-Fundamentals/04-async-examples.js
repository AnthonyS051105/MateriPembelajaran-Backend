/**
 * ========================================
 * ASYNCHRONOUS PROGRAMMING - CONTOH LENGKAP
 * ========================================
 * File ini berisi contoh implementasi lengkap dari semua konsep
 * asynchronous programming dalam JavaScript.
 */

console.log("=== 1. SYNCHRONOUS vs ASYNCHRONOUS ===\n");

// 1.1 Synchronous (Blocking) - Kode dijalankan baris per baris
console.log("1.1 Synchronous Execution:");
console.log("Start");
console.log("Middle");
console.log("End");

// 1.2 Asynchronous (Non-blocking) - Operasi lama dijalankan di background
console.log("\n1.2 Asynchronous Execution:");
console.log("Start");

setTimeout(() => {
  console.log("Async operation (after 2 seconds)");
}, 2000);

setTimeout(() => {
  console.log("Another async (after 1 second)");
}, 1000);

console.log("End"); // Ini print dulu sebelum setTimeout selesai

console.log("\n=== 2. CALLBACK FUNCTIONS ===\n");

// 2.1 Callback Dasar
function fetchUserData(userId, callback) {
  console.log(`2.1 Fetching user ${userId}...`);

  // Simulasi async operation (fetch dari database)
  setTimeout(() => {
    const user = {
      id: userId,
      name: "John Doe",
      email: "john@example.com",
    };

    callback(user); // Panggil callback dengan hasil
  }, 1000);
}

fetchUserData(1, (user) => {
  console.log("User received:", user);
});

// 2.2 Callback dengan Error Handling (Error-first callback pattern)
function fetchUserWithError(userId, callback) {
  console.log(`\n2.2 Fetching user ${userId} with error handling...`);

  setTimeout(() => {
    if (userId === 999) {
      // Jika error, parameter pertama adalah error
      callback(new Error("User not found"), null);
    } else {
      // Jika success, parameter pertama null, kedua data
      callback(null, { id: userId, name: "Jane Smith" });
    }
  }, 1500);
}

fetchUserWithError(1, (error, user) => {
  if (error) {
    console.error("Error:", error.message);
    return;
  }
  console.log("User received:", user);
});

// 2.3 Callback Hell (Pyramid of Doom) 🔥
console.log("\n2.3 Callback Hell Example:");

function step1(callback) {
  setTimeout(() => {
    console.log("Step 1 complete");
    callback();
  }, 500);
}

function step2(callback) {
  setTimeout(() => {
    console.log("Step 2 complete");
    callback();
  }, 500);
}

function step3(callback) {
  setTimeout(() => {
    console.log("Step 3 complete");
    callback();
  }, 500);
}

// Nested callbacks - SUSAH DIBACA!
setTimeout(() => {
  step1(() => {
    step2(() => {
      step3(() => {
        console.log("All steps complete (callback hell!)");
      });
    });
  });
}, 3000);

console.log("\n=== 3. PROMISES ===\n");

// 3.1 Membuat Promise
console.log("3.1 Creating Promises:");

const simplePromise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Operation successful!");
  } else {
    reject(new Error("Operation failed!"));
  }
});

// 3.2 Menggunakan Promise dengan .then() dan .catch()
simplePromise
  .then((result) => {
    console.log("Success:", result);
  })
  .catch((error) => {
    console.error("Error:", error.message);
  })
  .finally(() => {
    console.log("Finally block always runs");
  });

// 3.3 Promise yang mengembalikan data setelah delay
function fetchData(id) {
  return new Promise((resolve, reject) => {
    console.log(`\n3.3 Fetching data for ID: ${id}...`);

    setTimeout(() => {
      if (id < 1) {
        reject(new Error("Invalid ID"));
      } else {
        resolve({ id, data: `Data for ID ${id}` });
      }
    }, 1000);
  });
}

setTimeout(() => {
  fetchData(5)
    .then((result) => {
      console.log("Received:", result);
    })
    .catch((error) => {
      console.error("Error:", error.message);
    });
}, 4500);

// 3.4 Promise Chaining
console.log("\n3.4 Promise Chaining:");

function getUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: "John" });
    }, 500);
  });
}

function getPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "Post 1", userId },
        { id: 2, title: "Post 2", userId },
      ]);
    }, 500);
  });
}

function getComments(postId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, text: "Comment 1", postId },
        { id: 2, text: "Comment 2", postId },
      ]);
    }, 500);
  });
}

setTimeout(() => {
  getUser(1)
    .then((user) => {
      console.log("User:", user);
      return getPosts(user.id); // Return promise baru
    })
    .then((posts) => {
      console.log("Posts:", posts);
      return getComments(posts[0].id); // Return promise baru
    })
    .then((comments) => {
      console.log("Comments:", comments);
    })
    .catch((error) => {
      console.error("Error in chain:", error);
    });
}, 5500);

console.log("\n=== 4. ASYNC/AWAIT (Modern Way) ===\n");

// 4.1 Basic Async Function
async function basicAsync() {
  console.log("4.1 Basic async function");
  return "Hello from async!"; // Otomatis dibungkus dalam Promise
}

basicAsync().then((result) => console.log(result));

// 4.2 Async Function dengan await
async function fetchUserAsync(userId) {
  console.log(`\n4.2 Fetching user ${userId} with async/await...`);

  // Simulasi async operation
  const user = await new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: "Alice" });
    }, 1000);
  });

  return user;
}

// Call async function
setTimeout(async () => {
  try {
    const user = await fetchUserAsync(10);
    console.log("User received:", user);
  } catch (error) {
    console.error("Error:", error);
  }
}, 8000);

// 4.3 Async/Await dengan Try-Catch untuk Error Handling
async function fetchDataWithErrorHandling(id) {
  try {
    console.log(`\n4.3 Fetching data ${id} with error handling...`);

    const response = await new Promise((resolve, reject) => {
      setTimeout(() => {
        if (id === 999) {
          reject(new Error("Data not found"));
        } else {
          resolve({ id, data: `Data ${id}` });
        }
      }, 1000);
    });

    console.log("Data received:", response);
    return response;
  } catch (error) {
    console.error("Caught error:", error.message);
    throw error; // Re-throw jika perlu
  } finally {
    console.log("Cleanup in finally block");
  }
}

setTimeout(async () => {
  await fetchDataWithErrorHandling(20);

  try {
    await fetchDataWithErrorHandling(999); // Will throw error
  } catch (error) {
    console.log("Error handled in calling function");
  }
}, 10000);

// 4.4 Sequential vs Parallel Execution
console.log("\n4.4 Sequential vs Parallel Execution:");

// Helper function: simulate API call
function apiCall(name, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`${name} completed`);
      resolve({ name, delay });
    }, delay);
  });
}

// SEQUENTIAL - Satu per satu (LAMBAT)
async function sequentialExecution() {
  console.log("\n4.4a Sequential (slow):");
  console.time("Sequential");

  await apiCall("API 1", 1000); // Wait 1s
  await apiCall("API 2", 1000); // Wait 1s
  await apiCall("API 3", 1000); // Wait 1s
  // Total: 3 seconds

  console.timeEnd("Sequential");
}

// PARALLEL - Bersamaan (CEPAT) ⭐
async function parallelExecution() {
  console.log("\n4.4b Parallel (fast):");
  console.time("Parallel");

  // Start semua bersamaan
  await Promise.all([
    apiCall("API 1", 1000), // 1s
    apiCall("API 2", 1000), // 1s
    apiCall("API 3", 1000), // 1s
  ]);
  // Total: 1 second (yang paling lama)

  console.timeEnd("Parallel");
}

setTimeout(async () => {
  await sequentialExecution();
  await parallelExecution();
}, 13000);

console.log("\n=== 5. PROMISE UTILITY METHODS ===\n");

// 5.1 Promise.all() - Wait semua selesai
console.log("5.1 Promise.all() - Wait all promises:");

function fetchProduct(id, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(`Product ${id} failed`));
      } else {
        resolve({ id, name: `Product ${id}` });
      }
    }, Math.random() * 1000);
  });
}

setTimeout(async () => {
  try {
    console.log("Fetching all products...");

    const products = await Promise.all([
      fetchProduct(1),
      fetchProduct(2),
      fetchProduct(3),
    ]);

    console.log("All products:", products);
  } catch (error) {
    console.error("Promise.all failed:", error.message);
  }
}, 17000);

// 5.2 Promise.allSettled() - Wait semua, tidak peduli success/fail
console.log("\n5.2 Promise.allSettled() - Wait all (ignore failures):");

setTimeout(async () => {
  console.log("Fetching products with allSettled...");

  const results = await Promise.allSettled([
    fetchProduct(1),
    fetchProduct(2, true), // This will fail
    fetchProduct(3),
  ]);

  console.log("Results:");
  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`  Product ${index + 1}: Success -`, result.value);
    } else {
      console.log(`  Product ${index + 1}: Failed -`, result.reason.message);
    }
  });
}, 19000);

// 5.3 Promise.race() - Yang pertama selesai (fulfilled atau rejected)
console.log("\n5.3 Promise.race() - First to finish:");

setTimeout(async () => {
  console.log("Racing promises...");

  const fastest = await Promise.race([
    fetchProduct(1), // Random delay
    fetchProduct(2), // Random delay
    fetchProduct(3), // Random delay
  ]);

  console.log("Fastest:", fastest);
}, 20000);

// 5.4 Promise.any() - Yang pertama berhasil (fulfilled)
console.log("\n5.4 Promise.any() - First to succeed:");

setTimeout(async () => {
  try {
    console.log("Using Promise.any...");

    const firstSuccess = await Promise.any([
      fetchProduct(1, true), // Will fail
      fetchProduct(2), // Will succeed
      fetchProduct(3), // Will succeed
    ]);

    console.log("First success:", firstSuccess);
  } catch (error) {
    console.error("All promises rejected:", error);
  }
}, 21500);

console.log("\n=== 6. REAL-WORLD EXAMPLE: E-COMMERCE API ===\n");

// Simulasi API calls
class ECommerceAPI {
  // Simulate network delay
  static delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // Get user by ID
  static async getUser(userId) {
    console.log(`Fetching user ${userId}...`);
    await this.delay(500);

    if (userId < 1) {
      throw new Error("Invalid user ID");
    }

    return {
      id: userId,
      name: "John Doe",
      email: "john@example.com",
    };
  }

  // Get user's orders
  static async getUserOrders(userId) {
    console.log(`Fetching orders for user ${userId}...`);
    await this.delay(700);

    return [
      { id: 1, userId, total: 150000, status: "delivered" },
      { id: 2, userId, total: 300000, status: "pending" },
    ];
  }

  // Get product details
  static async getProduct(productId) {
    console.log(`Fetching product ${productId}...`);
    await this.delay(400);

    return {
      id: productId,
      name: `Product ${productId}`,
      price: 50000,
    };
  }

  // Get user recommendations
  static async getRecommendations(userId) {
    console.log(`Fetching recommendations for user ${userId}...`);
    await this.delay(600);

    return [
      { id: 101, name: "Recommended Product 1", price: 100000 },
      { id: 102, name: "Recommended Product 2", price: 200000 },
    ];
  }
}

// 6.1 Sequential Approach (SLOW)
async function getUserDashboardSequential(userId) {
  console.log("\n6.1 Sequential approach (slow):");
  console.time("Sequential Dashboard");

  try {
    const user = await ECommerceAPI.getUser(userId);
    console.log("Got user:", user.name);

    const orders = await ECommerceAPI.getUserOrders(userId);
    console.log("Got orders:", orders.length);

    const recommendations = await ECommerceAPI.getRecommendations(userId);
    console.log("Got recommendations:", recommendations.length);

    console.timeEnd("Sequential Dashboard");

    return { user, orders, recommendations };
  } catch (error) {
    console.error("Error:", error.message);
    throw error;
  }
}

// 6.2 Parallel Approach (FAST) ⭐
async function getUserDashboardParallel(userId) {
  console.log("\n6.2 Parallel approach (fast):");
  console.time("Parallel Dashboard");

  try {
    // Get user first (others depend on it)
    const user = await ECommerceAPI.getUser(userId);
    console.log("Got user:", user.name);

    // Get orders and recommendations in parallel (independent)
    const [orders, recommendations] = await Promise.all([
      ECommerceAPI.getUserOrders(userId),
      ECommerceAPI.getRecommendations(userId),
    ]);

    console.log("Got orders:", orders.length);
    console.log("Got recommendations:", recommendations.length);

    console.timeEnd("Parallel Dashboard");

    return { user, orders, recommendations };
  } catch (error) {
    console.error("Error:", error.message);
    throw error;
  }
}

// 6.3 Error Handling with Retry Logic
async function fetchWithRetry(fn, maxRetries = 3, delay = 1000) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      console.log(`Attempt ${attempt} failed:`, error.message);

      if (attempt === maxRetries) {
        throw new Error(`Failed after ${maxRetries} attempts`);
      }

      console.log(`Retrying in ${delay}ms...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

// Run real-world examples
setTimeout(async () => {
  console.log("\n=== RUNNING E-COMMERCE EXAMPLES ===");

  // Sequential
  await getUserDashboardSequential(1);

  // Parallel
  await getUserDashboardParallel(1);

  // Retry logic example
  console.log("\n6.3 Retry logic:");
  try {
    let attemptCount = 0;
    await fetchWithRetry(async () => {
      attemptCount++;
      if (attemptCount < 3) {
        throw new Error("Network error");
      }
      return "Success on attempt 3!";
    });
  } catch (error) {
    console.error("Final error:", error.message);
  }
}, 23000);

console.log("\n=== 7. ADVANCED PATTERNS ===\n");

// 7.1 Async Iterator
async function* asyncGenerator() {
  yield await Promise.resolve(1);
  yield await Promise.resolve(2);
  yield await Promise.resolve(3);
}

setTimeout(async () => {
  console.log("7.1 Async Generator:");
  for await (const value of asyncGenerator()) {
    console.log("Value:", value);
  }
}, 26000);

// 7.2 Debounce with Async (Real-world: search input)
function debounce(fn, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    return new Promise((resolve) => {
      timeoutId = setTimeout(async () => {
        resolve(await fn(...args));
      }, delay);
    });
  };
}

const searchAPI = async (query) => {
  console.log(`Searching for: ${query}`);
  await new Promise((resolve) => setTimeout(resolve, 500));
  return [`Result 1 for ${query}`, `Result 2 for ${query}`];
};

const debouncedSearch = debounce(searchAPI, 1000);

setTimeout(async () => {
  console.log("\n7.2 Debounced Search:");

  // Simulate rapid typing (only last search executes)
  debouncedSearch("a"); // Cancelled
  debouncedSearch("ab"); // Cancelled
  const results = await debouncedSearch("abc"); // Executes
  console.log("Search results:", results);
}, 28000);

// 7.3 Queue with Concurrency Limit
class AsyncQueue {
  constructor(concurrency = 2) {
    this.concurrency = concurrency;
    this.running = 0;
    this.queue = [];
  }

  async add(fn) {
    while (this.running >= this.concurrency) {
      await new Promise((resolve) => this.queue.push(resolve));
    }

    this.running++;

    try {
      return await fn();
    } finally {
      this.running--;
      const resolve = this.queue.shift();
      if (resolve) resolve();
    }
  }
}

setTimeout(async () => {
  console.log("\n7.3 Async Queue with Concurrency:");

  const queue = new AsyncQueue(2); // Max 2 concurrent operations

  const tasks = [1, 2, 3, 4, 5].map((i) =>
    queue.add(async () => {
      console.log(`Task ${i} started`);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log(`Task ${i} finished`);
      return i;
    })
  );

  await Promise.all(tasks);
  console.log("All tasks completed");
}, 30000);

console.log("\n=== SELESAI ===");
console.log("Perhatikan output di atas untuk melihat semua contoh async!");
console.log("Async operations akan muncul setelah beberapa detik.");
console.log("\nLanjutkan ke: Error Handling");
