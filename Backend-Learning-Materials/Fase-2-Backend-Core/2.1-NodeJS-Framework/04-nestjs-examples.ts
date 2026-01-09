/**
 * ==========================================
 * NESTJS FRAMEWORK COMPREHENSIVE EXAMPLES
 * ==========================================
 *
 * File ini berisi contoh lengkap penggunaan NestJS Framework.
 * NestJS menggunakan TypeScript dan arsitektur yang terstruktur.
 *
 * IMPORTANT: File ini adalah contoh educational.
 * Untuk project real, gunakan NestJS CLI: nest new project-name
 *
 * Cara setup:
 * 1. npm init -y
 * 2. npm install @nestjs/common @nestjs/core @nestjs/platform-express reflect-metadata rxjs
 * 3. npm install -D @nestjs/cli typescript @types/node
 * 4. npx ts-node 04-nestjs-examples.ts
 *
 * Atau lebih baik:
 * 1. nest new nestjs-tutorial
 * 2. Copy code snippets ke project tersebut
 */

/**
 * ==========================================
 * PART 1: BASIC NESTJS STRUCTURE
 * ==========================================
 */

// Import decorators dan interfaces dari NestJS
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
  UseInterceptors,
  UsePipes,
  ValidationPipe,
  NotFoundException,
  BadRequestException,
  Injectable,
  Module,
  NestFactory,
  CanActivate,
  ExecutionContext,
  NestInterceptor,
  CallHandler,
} from "@nestjs/common";

import { Observable } from "rxjs";
import { tap, map } from "rxjs/operators";

/**
 * ==========================================
 * PART 2: DTOs (Data Transfer Objects)
 * ==========================================
 */

/**
 * DTO untuk Create User
 * DTOs define structure dan validation rules untuk data
 *
 * Dalam project real, gunakan class-validator:
 * import { IsString, IsEmail, IsInt, Min, Max } from 'class-validator';
 */
class CreateUserDto {
  // @IsString()
  // @MinLength(3)
  // @MaxLength(50)
  name: string;

  // @IsEmail()
  email: string;

  // @IsInt()
  // @Min(0)
  // @Max(150)
  age: number;
}

/**
 * DTO untuk Update User
 * Semua fields optional karena PATCH update partial data
 */
class UpdateUserDto {
  name?: string;
  email?: string;
  age?: number;
}

/**
 * DTO untuk Query Parameters
 */
class GetUsersQueryDto {
  limit?: number;
  offset?: number;
  search?: string;
}

/**
 * ==========================================
 * PART 3: ENTITIES (Data Models)
 * ==========================================
 */

/**
 * User Entity
 * Represent struktur data User
 * Dalam project real dengan database, ini akan jadi database schema
 */
class User {
  id: number;
  name: string;
  email: string;
  age: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}

/**
 * ==========================================
 * PART 4: SERVICES (Business Logic)
 * ==========================================
 */

/**
 * User Service
 *
 * @Injectable() decorator membuat class ini bisa di-inject sebagai dependency
 * Service berisi business logic, database operations, etc.
 */
@Injectable()
export class UserService {
  // Simulasi database dengan array
  private users: User[] = [
    new User({
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      age: 28,
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
    new User({
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      age: 32,
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
  ];

  private nextId = 3;

  /**
   * Get all users dengan optional filtering
   */
  findAll(query?: GetUsersQueryDto): User[] {
    let result = [...this.users];

    // Filter by search term
    if (query?.search) {
      const searchLower = query.search.toLowerCase();
      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(searchLower) ||
          user.email.toLowerCase().includes(searchLower)
      );
    }

    // Apply offset and limit
    const offset = query?.offset || 0;
    const limit = query?.limit || 10;

    return result.slice(offset, offset + limit);
  }

  /**
   * Get user by ID
   * Throw NotFoundException jika user tidak ada
   */
  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);

    if (!user) {
      // NestJS akan handle exception ini dan return proper HTTP response
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  /**
   * Create new user
   */
  create(createUserDto: CreateUserDto): User {
    // Validasi email unique
    const emailExists = this.users.some((u) => u.email === createUserDto.email);
    if (emailExists) {
      throw new BadRequestException("Email already exists");
    }

    // Create new user
    const newUser = new User({
      id: this.nextId++,
      ...createUserDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    this.users.push(newUser);
    return newUser;
  }

  /**
   * Update user (full update)
   */
  update(id: number, updateUserDto: UpdateUserDto): User {
    const userIndex = this.users.findIndex((u) => u.id === id);

    if (userIndex === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Update user
    this.users[userIndex] = new User({
      ...this.users[userIndex],
      ...updateUserDto,
      updatedAt: new Date(),
    });

    return this.users[userIndex];
  }

  /**
   * Delete user
   */
  remove(id: number): User {
    const userIndex = this.users.findIndex((u) => u.id === id);

    if (userIndex === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const deletedUser = this.users[userIndex];
    this.users.splice(userIndex, 1);

    return deletedUser;
  }

  /**
   * Get user count
   */
  count(): number {
    return this.users.length;
  }
}

/**
 * ==========================================
 * PART 5: GUARDS (Authentication/Authorization)
 * ==========================================
 */

/**
 * Simple Authentication Guard
 * Memeriksa apakah request memiliki valid token
 *
 * Guards implement CanActivate interface
 * Return true = allow request
 * Return false = block request (403 Forbidden)
 */
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // Get HTTP request dari execution context
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization;

    console.log("🔐 AuthGuard: Checking authentication...");

    // Validasi token (simplified)
    if (!token || token !== "Bearer valid-token-123") {
      console.log("❌ AuthGuard: Invalid token");
      return false;
    }

    // Attach user info ke request
    request.user = {
      id: 1,
      username: "john_doe",
      role: "admin",
    };

    console.log("✅ AuthGuard: User authenticated");
    return true;
  }
}

/**
 * Role-based Authorization Guard
 * Memeriksa apakah user memiliki role yang dibutuhkan
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private requiredRoles: string[]) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    console.log("🔑 RolesGuard: Checking authorization...");

    if (!user) {
      console.log("❌ RolesGuard: No user found");
      return false;
    }

    const hasRole = this.requiredRoles.includes(user.role);

    if (!hasRole) {
      console.log(`❌ RolesGuard: User doesn't have required role`);
      return false;
    }

    console.log("✅ RolesGuard: User authorized");
    return true;
  }
}

/**
 * ==========================================
 * PART 6: INTERCEPTORS (Transform Behavior)
 * ==========================================
 */

/**
 * Logging Interceptor
 * Log request dan response, mengukur execution time
 *
 * Interceptors implement NestInterceptor interface
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const method = request.method;
    const url = request.url;
    const now = Date.now();

    console.log(`📥 Incoming ${method} ${url}`);

    // next.handle() returns Observable yang represent response
    return next.handle().pipe(
      tap(() => {
        const responseTime = Date.now() - now;
        console.log(`📤 Completed ${method} ${url} - ${responseTime}ms`);
      })
    );
  }
}

/**
 * Transform Interceptor
 * Transform response format
 */
@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => ({
        success: true,
        timestamp: new Date().toISOString(),
        data: data,
      }))
    );
  }
}

/**
 * ==========================================
 * PART 7: CONTROLLERS (HTTP Layer)
 * ==========================================
 */

/**
 * User Controller
 *
 * @Controller() decorator define route prefix
 * Controller berisi route handlers (endpoints)
 *
 * Constructor injection:
 * - NestJS otomatis inject UserService instance
 * - Tidak perlu manual instantiation
 */
@Controller("users")
@UseInterceptors(LoggingInterceptor) // Apply interceptor ke semua routes
export class UserController {
  /**
   * Constructor Injection
   * private readonly userService: UserService
   *
   * - private: property hanya accessible di class ini
   * - readonly: property tidak bisa di-reassign
   * - userService: nama property
   * - UserService: type (class yang di-inject)
   */
  constructor(private readonly userService: UserService) {}

  /**
   * GET /users
   * Get all users dengan optional query parameters
   */
  @Get()
  @HttpCode(HttpStatus.OK) // Explicit status code (default 200)
  findAll(@Query() query: GetUsersQueryDto) {
    const users = this.userService.findAll(query);
    const count = this.userService.count();

    return {
      count: count,
      users: users,
    };
  }

  /**
   * GET /users/:id
   * Get user by ID
   *
   * @Param('id') extract route parameter
   * ParseIntPipe automatically converts string to number
   */
  @Get(":id")
  findOne(@Param("id") id: string) {
    // Convert string to number
    const userId = parseInt(id, 10);

    if (isNaN(userId)) {
      throw new BadRequestException("Invalid ID format");
    }

    return this.userService.findOne(userId);
  }

  /**
   * POST /users
   * Create new user
   *
   * @Body() extract request body
   * @UsePipes(ValidationPipe) validate body against DTO
   */
  @Post()
  @HttpCode(HttpStatus.CREATED) // 201 Created
  @UsePipes(new ValidationPipe({ transform: true }))
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  /**
   * PUT /users/:id
   * Update user (full update)
   */
  @Put(":id")
  update(@Param("id") id: string, @Body() updateUserDto: UpdateUserDto) {
    const userId = parseInt(id, 10);

    if (isNaN(userId)) {
      throw new BadRequestException("Invalid ID format");
    }

    return this.userService.update(userId, updateUserDto);
  }

  /**
   * PATCH /users/:id
   * Partial update user
   */
  @Patch(":id")
  partialUpdate(@Param("id") id: string, @Body() updateUserDto: UpdateUserDto) {
    const userId = parseInt(id, 10);

    if (isNaN(userId)) {
      throw new BadRequestException("Invalid ID format");
    }

    // Validate at least one field is provided
    if (Object.keys(updateUserDto).length === 0) {
      throw new BadRequestException("At least one field must be provided");
    }

    return this.userService.update(userId, updateUserDto);
  }

  /**
   * DELETE /users/:id
   * Delete user
   */
  @Delete(":id")
  @HttpCode(HttpStatus.OK)
  remove(@Param("id") id: string) {
    const userId = parseInt(id, 10);

    if (isNaN(userId)) {
      throw new BadRequestException("Invalid ID format");
    }

    const deletedUser = this.userService.remove(userId);

    return {
      message: "User deleted successfully",
      user: deletedUser,
    };
  }
}

/**
 * Protected Controller
 * Demonstrasi penggunaan Guards
 */
@Controller("protected")
@UseGuards(AuthGuard) // Apply guard ke semua routes di controller ini
export class ProtectedController {
  @Get()
  getProtectedData() {
    return {
      message: "This is protected data",
      secret: "Secret information only for authenticated users",
    };
  }

  @Get("admin")
  @UseGuards(new RolesGuard(["admin"])) // Require admin role
  getAdminData() {
    return {
      message: "This is admin-only data",
      sensitive: "Very sensitive admin information",
    };
  }
}

/**
 * ==========================================
 * PART 8: MODULES (Organization)
 * ==========================================
 */

/**
 * User Module
 *
 * Module mengorganisir related components:
 * - controllers: HTTP handlers
 * - providers: Services, guards, interceptors, etc.
 * - imports: Other modules yang dibutuhkan
 * - exports: Providers yang bisa digunakan module lain
 */
@Module({
  controllers: [UserController, ProtectedController],
  providers: [UserService, AuthGuard, LoggingInterceptor],
  exports: [UserService], // Export untuk digunakan module lain
})
export class UserModule {}

/**
 * App Module (Root Module)
 * Entry point aplikasi
 */
@Module({
  imports: [UserModule], // Import feature modules
  controllers: [],
  providers: [],
})
export class AppModule {}

/**
 * ==========================================
 * PART 9: BOOTSTRAP (Main Entry Point)
 * ==========================================
 */

/**
 * Bootstrap function
 * Create dan start NestJS application
 */
async function bootstrap() {
  // Create NestJS application
  const app = await NestFactory.create(AppModule, {
    logger: ["log", "error", "warn", "debug", "verbose"],
  });

  // Global prefix untuk semua routes
  app.setGlobalPrefix("api");

  // Global pipes (apply ke semua routes)
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // Auto transform payloads to DTO instances
      whitelist: true, // Strip properties tidak ada di DTO
      forbidNonWhitelisted: true, // Throw error jika ada unknown properties
    })
  );

  // Global interceptors
  // app.useGlobalInterceptors(new TransformInterceptor());

  // Enable CORS
  app.enableCors();

  // Start listening
  const PORT = process.env.PORT || 3003;
  await app.listen(PORT);

  console.log("=".repeat(60));
  console.log("🚀 NESTJS SERVER RUNNING");
  console.log("=".repeat(60));
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`⏰ Started: ${new Date().toISOString()}`);
  console.log("=".repeat(60));
  console.log("\n📚 Architecture Demonstrated:");
  console.log("   ✅ Modules - Feature organization");
  console.log("   ✅ Controllers - HTTP layer");
  console.log("   ✅ Services - Business logic");
  console.log("   ✅ DTOs - Data validation");
  console.log("   ✅ Guards - Authentication/Authorization");
  console.log("   ✅ Interceptors - Transform behavior");
  console.log("   ✅ Dependency Injection - Loose coupling");
  console.log("   ✅ Exception Filters - Error handling");
  console.log("\n🧪 Test Commands:");
  console.log("   # Get all users:");
  console.log(`   curl http://localhost:${PORT}/api/users\n`);
  console.log("   # Get user by ID:");
  console.log(`   curl http://localhost:${PORT}/api/users/1\n`);
  console.log("   # Create user:");
  console.log(`   curl -X POST http://localhost:${PORT}/api/users \\`);
  console.log('     -H "Content-Type: application/json" \\');
  console.log(
    '     -d \'{"name":"Alice","email":"alice@example.com","age":30}\'\n'
  );
  console.log("   # Protected endpoint (needs auth):");
  console.log(
    `   curl -H "Authorization: Bearer valid-token-123" http://localhost:${PORT}/api/protected\n`
  );
  console.log("   # Admin endpoint:");
  console.log(
    `   curl -H "Authorization: Bearer valid-token-123" http://localhost:${PORT}/api/protected/admin\n`
  );
  console.log("💡 Press Ctrl+C to stop\n");
}

// Start the application
bootstrap().catch((err) => {
  console.error("Error starting application:", err);
  process.exit(1);
});

/**
 * ==========================================
 * KEY CONCEPTS SUMMARY
 * ==========================================
 *
 * 1. MODULES:
 *    - Feature organization
 *    - Encapsulation
 *    - Dependency management
 *
 * 2. CONTROLLERS:
 *    - Handle HTTP requests
 *    - Route definitions
 *    - Parameter extraction
 *
 * 3. SERVICES (PROVIDERS):
 *    - Business logic
 *    - Data access
 *    - Reusable logic
 *
 * 4. DEPENDENCY INJECTION:
 *    - Constructor injection
 *    - Loose coupling
 *    - Easy testing
 *
 * 5. DTOs:
 *    - Data validation
 *    - Type safety
 *    - API documentation
 *
 * 6. GUARDS:
 *    - Authentication
 *    - Authorization
 *    - Route protection
 *
 * 7. INTERCEPTORS:
 *    - Transform responses
 *    - Logging
 *    - Error handling
 *
 * 8. PIPES:
 *    - Data transformation
 *    - Validation
 *    - Type conversion
 *
 * ==========================================
 * NESTJS ADVANTAGES
 * ==========================================
 *
 * ✅ Strong Architecture - Clear project structure
 * ✅ TypeScript First - Full type safety
 * ✅ Dependency Injection - Testable code
 * ✅ Modular - Reusable components
 * ✅ Decorators - Clean, declarative syntax
 * ✅ Built-in Features - Guards, pipes, interceptors
 * ✅ Microservices Ready - Easy to scale
 * ✅ Testing - Built-in testing utilities
 * ✅ Documentation - Auto-generated with Swagger
 * ✅ Community - Large ecosystem
 *
 * ==========================================
 * WHEN TO USE NESTJS?
 * ==========================================
 *
 * ✅ USE NESTJS FOR:
 * - Enterprise applications
 * - Complex business logic
 * - Large team projects
 * - Microservices architecture
 * - Long-term maintainability
 * - Need strong typing
 * - Team familiar with Angular
 *
 * ❌ DON'T USE NESTJS FOR:
 * - Simple REST APIs (overkill)
 * - Quick prototypes
 * - Small projects
 * - Performance-critical (use Fastify)
 * - Team unfamiliar with TypeScript/OOP
 *
 * ==========================================
 * NEXT STEPS
 * ==========================================
 *
 * 1. Learn NestJS CLI commands
 * 2. Database integration (TypeORM, Prisma)
 * 3. Authentication (Passport, JWT)
 * 4. Testing (Jest, Supertest)
 * 5. Validation (class-validator)
 * 6. Configuration (ConfigModule)
 * 7. Swagger documentation
 * 8. Microservices patterns
 * 9. WebSockets & GraphQL
 * 10. Deployment strategies
 */
