# NestJS Basics

## 📚 Pengenalan NestJS

NestJS adalah progressive Node.js framework untuk membangun server-side applications yang efisien, reliable, dan scalable. NestJS menggunakan TypeScript dan terinspirasi oleh Angular dalam hal architecture dan design patterns.

### 🎯 Mengapa NestJS?

1. **🏗️ Architecture-First** - Struktur project yang jelas dan maintainable
2. **📘 TypeScript Native** - Full TypeScript support out of the box
3. **🎨 Design Patterns** - Implementasi best practices (SOLID, DI, etc.)
4. **🔌 Modular** - Aplikasi dibagi menjadi modules yang reusable
5. **🧪 Testable** - Built-in testing utilities
6. **📚 Rich Ecosystem** - Banyak built-in modules dan integrations
7. **🏢 Enterprise-Ready** - Perfect untuk large-scale applications

### 💡 Kapan Menggunakan NestJS?

✅ **Gunakan NestJS untuk:**

- Enterprise applications
- Large team projects
- Microservices architecture
- Applications dengan business logic kompleks
- Proyek jangka panjang yang butuh maintainability
- Team yang familiar dengan Angular
- Need strong TypeScript support

❌ **Jangan gunakan NestJS untuk:**

- Simple REST API (overkill)
- Prototypes/MVPs yang butuh speed
- Small projects dengan tim kecil
- Ketika performance adalah priority #1 (gunakan Fastify)

---

## 🏛️ Arsitektur NestJS

### Core Building Blocks:

```
Application
    |
    ├── Modules (Feature Organization)
    |       |
    |       ├── Controllers (HTTP Layer)
    |       ├── Providers/Services (Business Logic)
    |       ├── DTOs (Data Transfer Objects)
    |       ├── Entities (Data Models)
    |       └── Guards, Interceptors, Pipes, Filters
    |
    └── main.ts (Bootstrap)
```

### 1. **Modules**

Modules adalah cara NestJS mengorganisir aplikasi. Setiap module mengenkapsulasi related functionality.

**Analogi:** Module seperti departemen di perusahaan - HR Department, Finance Department, etc. Setiap department memiliki tanggung jawab spesifik.

### 2. **Controllers**

Controllers bertanggung jawab untuk handling HTTP requests dan returning responses.

**Analogi:** Controller seperti receptionist - menerima request dari client, meneruskan ke service, dan mengirim response.

### 3. **Providers (Services)**

Providers berisi business logic. Services adalah jenis provider yang paling umum.

**Analogi:** Service seperti employees yang melakukan actual work - processing data, business logic, database operations.

### 4. **DTOs (Data Transfer Objects)**

DTOs define structure data yang ditransfer antara client dan server.

**Analogi:** DTO seperti form - mendefinisikan field apa saja yang harus diisi.

### 5. **Dependency Injection (DI)**

DI adalah design pattern dimana dependencies di-inject ke dalam class, bukan dibuat manual.

**Analogi:** Seperti restaurant - chef tidak buat pisau sendiri, restaurant provide pisau untuk chef.

---

## 🔧 Konsep Fundamental

### 1. **Decorators**

Decorators adalah special syntax di TypeScript untuk menambahkan metadata ke classes, methods, atau properties.

**Common Decorators:**

```typescript
// Module Decorators
@Module({ ... })          // Define module

// Controller Decorators
@Controller('users')      // Define controller with route prefix
@Get()                    // HTTP GET method
@Post()                   // HTTP POST method
@Put()                    // HTTP PUT method
@Delete()                 // HTTP DELETE method
@Patch()                  // HTTP PATCH method

// Parameter Decorators
@Param('id')             // Route parameter
@Query('name')           // Query parameter
@Body()                  // Request body
@Headers()               // Request headers
@Req()                   // Raw request object
@Res()                   // Raw response object

// Dependency Injection
@Injectable()            // Mark class as provider
```

### 2. **Dependency Injection**

```typescript
// Service
@Injectable()
export class UserService {
  getUsers() {
    return [];
  }
}

// Controller - Service di-inject otomatis
@Controller("users")
export class UserController {
  constructor(private userService: UserService) {}
  //          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  //          DI - NestJS inject UserService otomatis

  @Get()
  getAllUsers() {
    return this.userService.getUsers();
  }
}
```

**Keuntungan DI:**

- ✅ Loose coupling
- ✅ Easy testing (mock dependencies)
- ✅ Reusability
- ✅ Maintainability

### 3. **Module System**

```typescript
@Module({
  imports: [OtherModule], // Import other modules
  controllers: [UserController], // Register controllers
  providers: [UserService], // Register providers
  exports: [UserService], // Export untuk digunakan module lain
})
export class UserModule {}
```

**Cara Kerja:**

- `imports`: Module lain yang dibutuhkan
- `controllers`: HTTP handlers (routes)
- `providers`: Services, helpers, etc.
- `exports`: Providers yang bisa digunakan module lain

---

## 📝 Request Lifecycle

```
1. Incoming Request
       ↓
2. Middleware (Global)
       ↓
3. Guards (Authentication/Authorization)
       ↓
4. Interceptors (Before)
       ↓
5. Pipes (Validation/Transformation)
       ↓
6. Controller Handler
       ↓
7. Service (Business Logic)
       ↓
8. Interceptors (After)
       ↓
9. Exception Filters (If error)
       ↓
10. Response to Client
```

---

## 🛠️ Core Components Detail

### 1. **Guards**

Menentukan apakah request boleh diproses atau tidak.

**Use Cases:**

- Authentication (user sudah login?)
- Authorization (user punya permission?)
- Rate limiting

```typescript
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    return validateRequest(request);
  }
}

// Usage
@UseGuards(AuthGuard)
@Get('protected')
getProtected() {
  return 'Protected data';
}
```

### 2. **Interceptors**

Transform atau extend behavior dari methods.

**Use Cases:**

- Logging
- Transform response
- Cache responses
- Timeout handling

```typescript
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log("Before...");
    const now = Date.now();

    return next
      .handle()
      .pipe(tap(() => console.log(`After... ${Date.now() - now}ms`)));
  }
}
```

### 3. **Pipes**

Transform atau validate data.

**Use Cases:**

- Data validation
- Data transformation
- Default values

```typescript
// Built-in pipes
ValidationPipe    // Validate against DTOs
ParseIntPipe      // Convert string to number
ParseUUIDPipe     // Validate UUID format
DefaultValuePipe  // Set default value

// Usage
@Get(':id')
getUser(@Param('id', ParseIntPipe) id: number) {
  return this.userService.findOne(id);
}
```

### 4. **Exception Filters**

Handle errors dan return proper responses.

```typescript
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const status = exception.getStatus();

    response.status(status).json({
      statusCode: status,
      message: exception.message,
    });
  }
}
```

---

## 🎨 DTOs dan Validation

### Class Validator

NestJS menggunakan `class-validator` untuk validation.

```typescript
import { IsString, IsEmail, IsInt, Min, Max } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  name: string;

  @IsEmail()
  email: string;

  @IsInt()
  @Min(0)
  @Max(150)
  age: number;
}

// Usage in controller
@Post()
createUser(@Body() createUserDto: CreateUserDto) {
  return this.userService.create(createUserDto);
}
```

**Common Validators:**

- `@IsString()`, `@IsNumber()`, `@IsBoolean()`
- `@IsEmail()`, `@IsUrl()`, `@IsUUID()`
- `@MinLength()`, `@MaxLength()`
- `@Min()`, `@Max()`
- `@IsOptional()`, `@IsNotEmpty()`
- `@Matches(regex)` - Pattern matching

---

## 🔌 Common Decorators Reference

### Controller Decorators:

```typescript
@Controller('prefix')     // Base route
@Get('path')             // GET /prefix/path
@Post('path')            // POST /prefix/path
@Put('path')             // PUT /prefix/path
@Delete('path')          // DELETE /prefix/path
@Patch('path')           // PATCH /prefix/path
@All('path')             // All HTTP methods
```

### Parameter Decorators:

```typescript
@Param('id')             // Route params
@Query('name')           // Query string
@Body()                  // Request body
@Headers('key')          // Headers
@Ip()                    // Client IP
@HostParam()             // Subdomain params
@Session()               // Session object
```

### Advanced Decorators:

```typescript
@UseGuards(Guard)        // Apply guard
@UseInterceptors(Int)    // Apply interceptor
@UsePipes(Pipe)          // Apply pipe
@UseFilters(Filter)      // Apply exception filter
@HttpCode(201)           // Set status code
@Header('key', 'val')    // Set header
@Redirect(url)           // Redirect
```

---

## 📦 Project Structure

```
src/
├── app.module.ts           # Root module
├── main.ts                 # Bootstrap file
├── common/                 # Shared resources
│   ├── decorators/
│   ├── filters/
│   ├── guards/
│   ├── interceptors/
│   └── pipes/
├── config/                 # Configuration
│   └── database.config.ts
├── modules/                # Feature modules
│   └── users/
│       ├── users.module.ts
│       ├── users.controller.ts
│       ├── users.service.ts
│       ├── dto/
│       │   ├── create-user.dto.ts
│       │   └── update-user.dto.ts
│       └── entities/
│           └── user.entity.ts
└── shared/                 # Shared modules
    └── database/
        └── database.module.ts
```

---

## 🎓 Best Practices

### 1. **Module Organization**

```typescript
// ✅ Good - Feature-based modules
src/
├── users/
├── posts/
├── auth/
└── comments/

// ❌ Bad - Type-based organization
src/
├── controllers/
├── services/
└── models/
```

### 2. **Dependency Injection**

```typescript
// ✅ Good - Constructor injection
@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}
}

// ❌ Bad - Direct instantiation
@Controller("users")
export class UserController {
  userService = new UserService(); // Don't do this!
}
```

### 3. **DTOs for Validation**

```typescript
// ✅ Good - Use DTOs
@Post()
create(@Body() createUserDto: CreateUserDto) {
  return this.userService.create(createUserDto);
}

// ❌ Bad - No validation
@Post()
create(@Body() body: any) {
  return this.userService.create(body);
}
```

### 4. **Error Handling**

```typescript
// ✅ Good - Throw proper exceptions
if (!user) {
  throw new NotFoundException(`User with ID ${id} not found`);
}

// ❌ Bad - Generic errors
if (!user) {
  throw new Error("User not found");
}
```

---

## 🚀 Getting Started

### Installation:

```bash
# Install NestJS CLI
npm install -g @nestjs/cli

# Create new project
nest new project-name

# Generate module
nest generate module users

# Generate controller
nest generate controller users

# Generate service
nest generate service users

# Generate complete CRUD resource
nest generate resource users
```

### CLI Commands:

```bash
nest generate <schematic> <name>   # Generate component
nest build                          # Build application
nest start                          # Start application
nest start --watch                 # Start with hot-reload
nest start --debug                 # Start with debugger
```

---

## 📊 NestJS vs Others

| Feature            | Express     | Fastify   | NestJS      |
| ------------------ | ----------- | --------- | ----------- |
| **Architecture**   | Minimal     | Minimal   | Opinionated |
| **TypeScript**     | Optional    | Good      | Native      |
| **DI System**      | No          | No        | Yes         |
| **Modularity**     | Manual      | Manual    | Built-in    |
| **Testing**        | Manual      | Manual    | Built-in    |
| **Learning Curve** | Easy        | Medium    | Steep       |
| **Best For**       | Simple APIs | Fast APIs | Enterprise  |
| **Performance**    | Good        | Excellent | Good        |

---

## 🎯 When to Use NestJS?

### ✅ Use NestJS:

- Enterprise applications
- Microservices
- Complex business logic
- Large teams
- Long-term projects
- Need strong architecture
- TypeScript-first approach

### ❌ Don't Use NestJS:

- Simple CRUD APIs
- Quick prototypes
- Small projects
- Performance-critical apps (use Fastify)
- Team unfamiliar with TypeScript/OOP

---

## 📚 Key Concepts Summary

1. **Modules** - Organization units
2. **Controllers** - Handle HTTP requests
3. **Providers/Services** - Business logic
4. **Dependency Injection** - Loose coupling
5. **Decorators** - Metadata for classes/methods
6. **DTOs** - Data validation
7. **Guards** - Authentication/Authorization
8. **Interceptors** - Transform behavior
9. **Pipes** - Data transformation/validation
10. **Filters** - Exception handling

---

**Next Step:** Lihat implementasi lengkap di `04-nestjs-examples.ts`!
