/**
 * ==========================================
 * AUTHENTICATION BASICS - COMPREHENSIVE EXAMPLES
 * ==========================================
 *
 * File ini mencakup implementasi lengkap:
 * 1. Basic password hashing dengan bcrypt
 * 2. User registration dan login
 * 3. Role-based authorization (RBAC)
 * 4. Rate limiting
 * 5. Account lockout
 * 6. Input validation & sanitization
 *
 * Setup:
 * npm install express bcrypt
 *
 * Run:
 * node 01-auth-examples.js
 */

const express = require("express");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3100;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==========================================
// DATABASE SIMULATION (In-Memory)
// ==========================================

/**
 * Users database
 * Dalam production, gunakan database real (MongoDB, PostgreSQL, etc.)
 */
const users = [];

/**
 * Failed login attempts tracker
 * Format: { email: { count: number, lockedUntil: timestamp } }
 */
const loginAttempts = {};

/**
 * Rate limiting tracker
 * Format: { ip: { count: number, resetTime: timestamp } }
 */
const rateLimits = {};

// ==========================================
// CONFIGURATION
// ==========================================

const CONFIG = {
  // Password requirements
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_REQUIRE_UPPERCASE: true,
  PASSWORD_REQUIRE_LOWERCASE: true,
  PASSWORD_REQUIRE_NUMBER: true,
  PASSWORD_REQUIRE_SPECIAL: true,

  // Security settings
  BCRYPT_SALT_ROUNDS: 10, // Higher = more secure but slower
  MAX_LOGIN_ATTEMPTS: 5,
  ACCOUNT_LOCKOUT_DURATION: 15 * 60 * 1000, // 15 minutes in ms

  // Rate limiting
  RATE_LIMIT_WINDOW: 60 * 1000, // 1 minute
  RATE_LIMIT_MAX_REQUESTS: 10,

  // Roles and permissions
  ROLES: {
    admin: ["read", "write", "delete", "manage_users"],
    editor: ["read", "write"],
    viewer: ["read"],
  },
};

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Validate email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 * Returns { valid: boolean, errors: string[] }
 */
function validatePassword(password) {
  const errors = [];

  if (password.length < CONFIG.PASSWORD_MIN_LENGTH) {
    errors.push(
      `Password must be at least ${CONFIG.PASSWORD_MIN_LENGTH} characters`
    );
  }

  if (CONFIG.PASSWORD_REQUIRE_UPPERCASE && !/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  }

  if (CONFIG.PASSWORD_REQUIRE_LOWERCASE && !/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  }

  if (CONFIG.PASSWORD_REQUIRE_NUMBER && !/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number");
  }

  if (
    CONFIG.PASSWORD_REQUIRE_SPECIAL &&
    !/[!@#$%^&*(),.?":{}|<>]/.test(password)
  ) {
    errors.push("Password must contain at least one special character");
  }

  // Check common passwords
  const commonPasswords = ["password", "password123", "12345678", "qwerty"];
  if (commonPasswords.includes(password.toLowerCase())) {
    errors.push("Password is too common");
  }

  return {
    valid: errors.length === 0,
    errors: errors,
  };
}

/**
 * Sanitize input to prevent XSS
 */
function sanitizeInput(input) {
  if (typeof input !== "string") return input;

  // Remove potentially dangerous characters
  return input
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

/**
 * Generate unique user ID
 */
function generateUserId() {
  return crypto.randomBytes(16).toString("hex");
}

// ==========================================
// MIDDLEWARE
// ==========================================

/**
 * Rate Limiting Middleware
 * Prevent brute force attacks
 */
function rateLimiter(req, res, next) {
  const ip = req.ip;
  const now = Date.now();

  // Initialize if first request from this IP
  if (!rateLimits[ip]) {
    rateLimits[ip] = {
      count: 0,
      resetTime: now + CONFIG.RATE_LIMIT_WINDOW,
    };
  }

  // Reset counter if window expired
  if (now > rateLimits[ip].resetTime) {
    rateLimits[ip] = {
      count: 0,
      resetTime: now + CONFIG.RATE_LIMIT_WINDOW,
    };
  }

  // Increment counter
  rateLimits[ip].count++;

  // Set rate limit headers
  res.setHeader("X-RateLimit-Limit", CONFIG.RATE_LIMIT_MAX_REQUESTS);
  res.setHeader(
    "X-RateLimit-Remaining",
    Math.max(0, CONFIG.RATE_LIMIT_MAX_REQUESTS - rateLimits[ip].count)
  );
  res.setHeader(
    "X-RateLimit-Reset",
    new Date(rateLimits[ip].resetTime).toISOString()
  );

  // Check if limit exceeded
  if (rateLimits[ip].count > CONFIG.RATE_LIMIT_MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      error: "Too many requests",
      message: "Please try again later",
      retryAfter: Math.ceil((rateLimits[ip].resetTime - now) / 1000),
    });
  }

  next();
}

/**
 * Authentication Middleware
 * Verify that user is authenticated
 *
 * NOTE: Ini simplified version. Di production, gunakan JWT atau session.
 */
function authenticate(req, res, next) {
  // Get auth token from header
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      error: "Unauthorized",
      message: "Authentication required",
    });
  }

  // Parse token (format: "Bearer <token>")
  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({
      success: false,
      error: "Invalid authentication format",
      message: "Expected: Bearer <token>",
    });
  }

  // Find user by token (simplified - in real app, verify JWT)
  const user = users.find((u) => u.authToken === token);

  if (!user) {
    return res.status(401).json({
      success: false,
      error: "Invalid token",
      message: "Authentication failed",
    });
  }

  // Attach user to request
  req.user = {
    id: user.id,
    email: user.email,
    role: user.role,
  };

  next();
}

/**
 * Authorization Middleware Factory
 * Check if user has required permissions
 */
function authorize(...requiredPermissions) {
  return (req, res, next) => {
    // User harus sudah authenticated
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "Authentication required",
      });
    }

    // Get user permissions berdasarkan role
    const userPermissions = CONFIG.ROLES[req.user.role] || [];

    // Check if user has all required permissions
    const hasPermission = requiredPermissions.every((permission) =>
      userPermissions.includes(permission)
    );

    if (!hasPermission) {
      return res.status(403).json({
        success: false,
        error: "Forbidden",
        message: "Insufficient permissions",
        required: requiredPermissions,
        userRole: req.user.role,
        userPermissions: userPermissions,
      });
    }

    next();
  };
}

/**
 * Logging Middleware
 */
function logger(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
}

// Apply global middleware
app.use(logger);
app.use(rateLimiter);

// ==========================================
// AUTHENTICATION FUNCTIONS
// ==========================================

/**
 * Hash password using bcrypt
 *
 * @param {string} password - Plain text password
 * @returns {Promise<string>} - Hashed password
 */
async function hashPassword(password) {
  try {
    // Generate salt and hash password
    // Salt rounds: 10 (recommended, balance between security and performance)
    const hash = await bcrypt.hash(password, CONFIG.BCRYPT_SALT_ROUNDS);
    return hash;
  } catch (error) {
    console.error("Error hashing password:", error);
    throw new Error("Failed to hash password");
  }
}

/**
 * Verify password against hash
 *
 * @param {string} password - Plain text password
 * @param {string} hash - Hashed password from database
 * @returns {Promise<boolean>} - True if password matches
 */
async function verifyPassword(password, hash) {
  try {
    const isValid = await bcrypt.compare(password, hash);
    return isValid;
  } catch (error) {
    console.error("Error verifying password:", error);
    return false;
  }
}

/**
 * Check if account is locked
 */
function isAccountLocked(email) {
  const attempts = loginAttempts[email];

  if (!attempts) return false;

  if (attempts.count >= CONFIG.MAX_LOGIN_ATTEMPTS) {
    if (Date.now() < attempts.lockedUntil) {
      return true;
    } else {
      // Lock expired, reset attempts
      delete loginAttempts[email];
      return false;
    }
  }

  return false;
}

/**
 * Record failed login attempt
 */
function recordFailedAttempt(email) {
  if (!loginAttempts[email]) {
    loginAttempts[email] = {
      count: 0,
      lockedUntil: null,
    };
  }

  loginAttempts[email].count++;

  if (loginAttempts[email].count >= CONFIG.MAX_LOGIN_ATTEMPTS) {
    loginAttempts[email].lockedUntil =
      Date.now() + CONFIG.ACCOUNT_LOCKOUT_DURATION;
  }
}

/**
 * Reset login attempts (on successful login)
 */
function resetLoginAttempts(email) {
  delete loginAttempts[email];
}

/**
 * Generate auth token (simplified)
 * In production, use JWT
 */
function generateAuthToken() {
  return crypto.randomBytes(32).toString("hex");
}

// ==========================================
// ROUTES
// ==========================================

/**
 * HOMEPAGE
 */
app.get("/", (req, res) => {
  res.send(`
    <h1>🔐 Authentication Basics Examples</h1>
    <h3>Available Endpoints:</h3>
    <h4>Public Endpoints:</h4>
    <ul>
      <li>POST /register - Register new user</li>
      <li>POST /login - Login user</li>
    </ul>
    <h4>Protected Endpoints (require authentication):</h4>
    <ul>
      <li>GET /profile - Get user profile</li>
      <li>GET /users - Get all users (viewer+)</li>
      <li>POST /users - Create user (admin only)</li>
      <li>DELETE /users/:id - Delete user (admin only)</li>
    </ul>
    <h3>Test Commands:</h3>
    <pre>
# Register user
curl -X POST http://localhost:3100/register \\
  -H "Content-Type: application/json" \\
  -d '{"email":"john@example.com","password":"SecurePass123!","role":"viewer"}'

# Login
curl -X POST http://localhost:3100/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"john@example.com","password":"SecurePass123!"}'

# Access protected route (use token from login response)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3100/profile
    </pre>
  `);
});

/**
 * REGISTER - Create new user
 */
app.post("/register", async (req, res) => {
  try {
    const { email, password, role = "viewer" } = req.body;

    // ==========================================
    // 1. INPUT VALIDATION
    // ==========================================

    // Validate email
    if (!email || !isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        error: "Invalid email format",
      });
    }

    // Validate password strength
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      return res.status(400).json({
        success: false,
        error: "Password validation failed",
        details: passwordValidation.errors,
      });
    }

    // Validate role
    if (!CONFIG.ROLES[role]) {
      return res.status(400).json({
        success: false,
        error: "Invalid role",
        validRoles: Object.keys(CONFIG.ROLES),
      });
    }

    // ==========================================
    // 2. CHECK DUPLICATE
    // ==========================================

    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: "User already exists",
        message: "Email is already registered",
      });
    }

    // ==========================================
    // 3. HASH PASSWORD
    // ==========================================

    console.log("Hashing password...");
    const hashedPassword = await hashPassword(password);
    console.log("Password hashed successfully");

    // ==========================================
    // 4. CREATE USER
    // ==========================================

    const newUser = {
      id: generateUserId(),
      email: sanitizeInput(email),
      password: hashedPassword, // Store ONLY hashed password
      role: role,
      createdAt: new Date().toISOString(),
      authToken: null, // Will be set on login
    };

    users.push(newUser);

    console.log(`✅ User registered: ${email} (${role})`);

    // ==========================================
    // 5. RETURN RESPONSE (DON'T SEND PASSWORD!)
    // ==========================================

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
        createdAt: newUser.createdAt,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: "Failed to register user",
    });
  }
});

/**
 * LOGIN - Authenticate user
 */
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // ==========================================
    // 1. INPUT VALIDATION
    // ==========================================

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "Email and password are required",
      });
    }

    // ==========================================
    // 2. CHECK ACCOUNT LOCKOUT
    // ==========================================

    if (isAccountLocked(email)) {
      const lockInfo = loginAttempts[email];
      const remainingTime = Math.ceil(
        (lockInfo.lockedUntil - Date.now()) / 1000 / 60
      );

      return res.status(423).json({
        success: false,
        error: "Account locked",
        message: `Too many failed attempts. Try again in ${remainingTime} minutes`,
        lockedUntil: new Date(lockInfo.lockedUntil).toISOString(),
      });
    }

    // ==========================================
    // 3. FIND USER
    // ==========================================

    const user = users.find((u) => u.email === email);

    if (!user) {
      // Don't reveal if user exists or not (security)
      return res.status(401).json({
        success: false,
        error: "Invalid credentials",
        message: "Email or password is incorrect",
      });
    }

    // ==========================================
    // 4. VERIFY PASSWORD
    // ==========================================

    console.log("Verifying password...");
    const isPasswordValid = await verifyPassword(password, user.password);

    if (!isPasswordValid) {
      // Record failed attempt
      recordFailedAttempt(email);

      const attemptsLeft =
        CONFIG.MAX_LOGIN_ATTEMPTS - (loginAttempts[email]?.count || 0);

      console.log(
        `❌ Failed login attempt for: ${email} (${attemptsLeft} attempts left)`
      );

      return res.status(401).json({
        success: false,
        error: "Invalid credentials",
        message: "Email or password is incorrect",
        attemptsLeft: Math.max(0, attemptsLeft),
      });
    }

    // ==========================================
    // 5. SUCCESSFUL LOGIN
    // ==========================================

    // Reset failed attempts
    resetLoginAttempts(email);

    // Generate auth token
    const authToken = generateAuthToken();
    user.authToken = authToken;
    user.lastLogin = new Date().toISOString();

    console.log(`✅ User logged in: ${email} (${user.role})`);

    // ==========================================
    // 6. RETURN RESPONSE
    // ==========================================

    res.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        lastLogin: user.lastLogin,
      },
      authToken: authToken,
      permissions: CONFIG.ROLES[user.role],
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: "Failed to process login",
    });
  }
});

/**
 * GET PROFILE - Get current user profile
 * Protected route - requires authentication
 */
app.get("/profile", authenticate, (req, res) => {
  res.json({
    success: true,
    user: req.user,
    permissions: CONFIG.ROLES[req.user.role],
  });
});

/**
 * GET ALL USERS - List all users
 * Protected route - requires 'read' permission
 */
app.get("/users", authenticate, authorize("read"), (req, res) => {
  // Don't send passwords!
  const safeUsers = users.map((u) => ({
    id: u.id,
    email: u.email,
    role: u.role,
    createdAt: u.createdAt,
    lastLogin: u.lastLogin,
  }));

  res.json({
    success: true,
    count: safeUsers.length,
    users: safeUsers,
  });
});

/**
 * CREATE USER - Admin creates new user
 * Protected route - requires 'manage_users' permission (admin only)
 */
app.post(
  "/users",
  authenticate,
  authorize("manage_users"),
  async (req, res) => {
    try {
      const { email, password, role } = req.body;

      // Validation (reuse from /register)
      if (!email || !isValidEmail(email)) {
        return res.status(400).json({
          success: false,
          error: "Invalid email format",
        });
      }

      const passwordValidation = validatePassword(password);
      if (!passwordValidation.valid) {
        return res.status(400).json({
          success: false,
          error: "Password validation failed",
          details: passwordValidation.errors,
        });
      }

      if (!CONFIG.ROLES[role]) {
        return res.status(400).json({
          success: false,
          error: "Invalid role",
        });
      }

      // Check duplicate
      if (users.some((u) => u.email === email)) {
        return res.status(409).json({
          success: false,
          error: "User already exists",
        });
      }

      // Create user
      const hashedPassword = await hashPassword(password);

      const newUser = {
        id: generateUserId(),
        email: sanitizeInput(email),
        password: hashedPassword,
        role: role,
        createdAt: new Date().toISOString(),
        authToken: null,
      };

      users.push(newUser);

      console.log(
        `✅ Admin ${req.user.email} created user: ${email} (${role})`
      );

      res.status(201).json({
        success: true,
        message: "User created successfully",
        user: {
          id: newUser.id,
          email: newUser.email,
          role: newUser.role,
          createdAt: newUser.createdAt,
        },
      });
    } catch (error) {
      console.error("Create user error:", error);
      res.status(500).json({
        success: false,
        error: "Failed to create user",
      });
    }
  }
);

/**
 * DELETE USER - Admin deletes user
 * Protected route - requires 'manage_users' permission (admin only)
 */
app.delete(
  "/users/:id",
  authenticate,
  authorize("manage_users"),
  (req, res) => {
    const { id } = req.params;

    const userIndex = users.findIndex((u) => u.id === id);

    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    // Prevent deleting self
    if (users[userIndex].id === req.user.id) {
      return res.status(400).json({
        success: false,
        error: "Cannot delete your own account",
      });
    }

    const deletedUser = users.splice(userIndex, 1)[0];

    console.log(
      `✅ Admin ${req.user.email} deleted user: ${deletedUser.email}`
    );

    res.json({
      success: true,
      message: "User deleted successfully",
      user: {
        id: deletedUser.id,
        email: deletedUser.email,
        role: deletedUser.role,
      },
    });
  }
);

// ==========================================
// ERROR HANDLER
// ==========================================

app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error",
  });
});

// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {
  console.log("=".repeat(60));
  console.log("🔐 AUTHENTICATION BASICS SERVER");
  console.log("=".repeat(60));
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`⏰ Started: ${new Date().toISOString()}`);
  console.log("=".repeat(60));
  console.log("\\n✨ Features:");
  console.log("   ✅ Password hashing with bcrypt");
  console.log("   ✅ User registration & login");
  console.log("   ✅ Role-based authorization (RBAC)");
  console.log("   ✅ Rate limiting");
  console.log("   ✅ Account lockout");
  console.log("   ✅ Input validation & sanitization");
  console.log("   ✅ Password strength requirements");
  console.log("\\n🧪 Quick Test:");
  console.log("   1. Register: POST /register");
  console.log("   2. Login: POST /login");
  console.log("   3. Access protected route: GET /profile");
  console.log("\\n💡 Press Ctrl+C to stop\\n");
});

/**
 * ==========================================
 * KEY CONCEPTS DEMONSTRATED
 * ==========================================
 *
 * 1. PASSWORD SECURITY:
 *    ✅ bcrypt hashing with salt
 *    ✅ Password strength validation
 *    ✅ Never store plain passwords
 *    ✅ Secure password comparison
 *
 * 2. AUTHENTICATION:
 *    ✅ User registration
 *    ✅ User login with credentials
 *    ✅ Token-based auth (simplified)
 *    ✅ Authentication middleware
 *
 * 3. AUTHORIZATION:
 *    ✅ Role-based access control (RBAC)
 *    ✅ Permission checking
 *    ✅ Protected routes
 *    ✅ Authorization middleware
 *
 * 4. SECURITY:
 *    ✅ Rate limiting (brute force protection)
 *    ✅ Account lockout
 *    ✅ Input validation & sanitization
 *    ✅ Don't reveal user existence
 *    ✅ Proper error messages
 *
 * 5. BEST PRACTICES:
 *    ✅ Separation of concerns
 *    ✅ Middleware pattern
 *    ✅ Error handling
 *    ✅ Logging
 *    ✅ Configuration management
 *
 * ==========================================
 * PRODUCTION IMPROVEMENTS
 * ==========================================
 *
 * For production, consider:
 * 1. Use JWT instead of simple tokens
 * 2. Store sessions in Redis
 * 3. Use real database (MongoDB/PostgreSQL)
 * 4. Add email verification
 * 5. Implement password reset
 * 6. Add 2FA/MFA
 * 7. Use HTTPS only
 * 8. Add CSRF protection
 * 9. Implement refresh tokens
 * 10. Add audit logging
 * 11. Use helmet.js for security headers
 * 12. Rate limit per user, not just IP
 * 13. Add password history (prevent reuse)
 * 14. Implement account recovery
 * 15. Add OAuth social login
 */
