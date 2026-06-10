# Backend Architecture - Visual Guide

## 🔄 How a Request Flows Through Your Backend

```
┌─────────────────────────────────────────────────────────────────┐
│  FRONTEND (React, Vue, etc.)                                    │
│  Makes a request: GET /api/v1/status                            │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     │ HTTP Request
                     ▼
┌─────────────────────────────────────────────────────────────────┐
│  BACKEND (src/index.ts)                                         │
│  App starts listening on port 3000                              │
│  Receives request                                               │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     ▼ Request passes through MIDDLEWARE STACK
┌─────────────────────────────────────────────────────────────────┐
│  MIDDLEWARE 1: helmet()                                         │
│  Adds security headers to response                              │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────────┐
│  MIDDLEWARE 2: cors()                                           │
│  Checks: "Is origin allowed?"                                   │
│  If NO → Block request                                          │
│  If YES → Continue                                              │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────────┐
│  MIDDLEWARE 3: morgan()                                         │
│  Logs: "GET /api/v1/status" at time X                           │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────────┐
│  MIDDLEWARE 4: express.json()                                   │
│  Parses request body if it's JSON                               │
│  For GET request: Does nothing                                  │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────────┐
│  ROUTE HANDLER (src/routes/index.ts)                            │
│  Finds matching route: GET /status                              │
│  Executes handler function                                      │
│  Returns response object                                        │
└────────────────────┬────────────────────────────────────────────┘
                     │
         ┌───────────┴───────────┐
         │                       │
         ▼ Success               ▼ Error
    ┌─────────────┐      ┌──────────────────┐
    │ Send JSON   │      │ ERROR HANDLER    │
    │ response    │      │ Catches error    │
    │ to client   │      │ Logs it          │
    └─────────────┘      │ Sends error JSON │
                         └──────────────────┘
         │                       │
         └───────────┬───────────┘
                     │
                     ▼ HTTP Response (with JSON)
┌─────────────────────────────────────────────────────────────────┐
│  FRONTEND receives JSON and displays it                         │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📂 File Dependency Map

```
src/index.ts (MAIN FILE - starts server)
    │
    ├─→ src/config/index.ts (loads .env settings)
    │
    ├─→ src/middleware/index.ts (security + parsing)
    │   └─→ src/middleware/errorHandler.ts (catches errors)
    │   └─→ src/utils/logger.ts (logs errors)
    │
    ├─→ src/routes/index.ts (API endpoints)
    │   └─→ src/types/index.ts (defines response shape)
    │
    └─→ src/utils/logger.ts (logs messages)
```

---

## 🏗️ The 4 Layers of Your Backend

### Layer 1: Configuration (src/config/)
```
What it does: Loads settings from environment
Example: PORT=3000, NODE_ENV=development

Why: Easy to change settings without code changes
```

### Layer 2: Middleware (src/middleware/)
```
What it does: Process request before route handler

Order matters:
1. helmet() ─────────→ Add security headers
2. cors() ───────────→ Check origin allowed
3. morgan() ────────→ Log request
4. express.json() ──→ Parse JSON body
5. errorHandler() ──→ Catch all errors
```

### Layer 3: Routes (src/routes/)
```
What it does: Handle specific HTTP requests

GET  /api/v1/status ─→ router.get("/status", handler)
POST /api/v1/users ──→ router.post("/users", handler)
GET  /api/v1/users/1 → router.get("/:id", handler)
```

### Layer 4: Utils (src/utils/)
```
What it does: Provide helper functions

logger.info() ────→ Log informational messages
logger.error() ───→ Log errors
logger.debug() ───→ Log debug messages
```

---

## 🔤 TypeScript Syntax Quick Reference

### Declaring Variables with Types

```typescript
const name: string = "John";              // String type
const age: number = 25;                   // Number type
const isActive: boolean = true;           // Boolean type
const scores: number[] = [90, 85, 92];    // Array of numbers
```

### Function Types

```typescript
// Function that takes number and returns number
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function
const multiply = (a: number, b: number): number => a * b;

// Async function
const fetchUser = async (id: number): Promise<User> => {
  const response = await fetch(`/api/users/${id}`);
  return response.json();
};
```

### Object/Interface Types

```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

// This object matches User interface
const user: User = {
  id: 1,
  name: "John",
  email: "john@example.com"
};
```

### Union Types (Multiple Possibilities)

```typescript
// Can be string OR number
let id: string | number = 123;
id = "ABC"; // Also valid

// Can be one of these strings only
type Role = "admin" | "user" | "moderator";
const userRole: Role = "admin"; // ✓ Valid
const badRole: Role = "guest";  // ✗ Error
```

### Generics (Flexible Types)

```typescript
// T = any type
interface ApiResponse<T> {
  success: boolean;
  data: T;
}

// Use with different types
const userResponse: ApiResponse<User> = { ... };
const numberResponse: ApiResponse<number> = { ... };
```

---

## 📊 Common HTTP Methods

| Method | Purpose | Example | Body |
|--------|---------|---------|------|
| **GET** | Fetch data | `GET /users` | No |
| **POST** | Create data | `POST /users` | Yes (JSON) |
| **PUT** | Replace data | `PUT /users/1` | Yes (JSON) |
| **PATCH** | Update part | `PATCH /users/1` | Yes (JSON) |
| **DELETE** | Remove data | `DELETE /users/1` | No |

---

## 🎯 Status Codes Explained

| Code | Meaning | Example |
|------|---------|---------|
| **200** | OK (Success) | `GET /users` returns users list |
| **201** | Created | `POST /users` creates new user |
| **400** | Bad Request | Missing required fields |
| **401** | Unauthorized | Token invalid/missing |
| **404** | Not Found | `GET /users/999` - no user with ID 999 |
| **500** | Server Error | Unhandled exception |

---

## 📝 Example: Complete Route with Types

```typescript
import { Router, Request, Response } from "express";

const router = Router();

// Define data types
interface CreateUserRequest {
  name: string;
  email: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

// POST /api/v1/users - Create new user
router.post("/", (req: Request, res: Response): void => {
  try {
    // Type the incoming data
    const { name, email }: CreateUserRequest = req.body;

    // Validate
    if (!name || !email) {
      res.status(400).json({
        success: false,
        error: "Name and email required"
      });
      return;
    }

    // Create user
    const newUser: User = {
      id: Date.now(),
      name,
      email,
      createdAt: new Date().toISOString()
    };

    // Return response
    res.status(201).json({
      success: true,
      data: newUser,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    // Error handler will catch this
    throw error;
  }
});

export default router;
```

---

## ⚡ Development vs Production

### Development (`npm run dev`)
```
- Code auto-reloads on changes
- Detailed error messages
- No optimization
- Logs everything (DEBUG level)
- Slower but easier to debug
```

### Production (`npm run build && npm start`)
```
- Code compiled to JavaScript (faster)
- Minimal error messages
- Optimized code
- Logs only important stuff (INFO level)
- Faster but harder to debug
```

---

## 🐛 Debugging Tips

### 1. Check if Server is Running
```bash
curl http://localhost:3000/health
# Should return: {"status":"ok","timestamp":"..."}
```

### 2. Read Error Logs
```bash
npm run dev
# Look at console output - errors appear here
```

### 3. Check Types with TypeScript
```bash
npm run type-check
# Shows all type errors without running code
```

### 4. Use Logger Anywhere
```typescript
import { logger } from "@/utils/logger.js";

logger.debug("User data:", { id: 123, name: "John" });
logger.info("User created successfully");
logger.warn("Invalid email format");
logger.error("Database connection failed", { error });
```

### 5. Test Your API Endpoints
```bash
# Install curl or use Postman

# Test GET
curl http://localhost:3000/api/v1/status

# Test POST
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com"}'
```

---

## 🚀 Next Steps

1. **Read the main guide:** `TYPESCRIPT_GUIDE.md`
2. **Start the server:** `npm run dev`
3. **Test an endpoint:** `curl http://localhost:3000/api/v1/status`
4. **Add your own route** in `src/routes/`
5. **Practice writing typed functions**

---

## 📚 File Purposes at a Glance

```
package.json ────────→ Dependencies & commands
tsconfig.json ───────→ TypeScript settings
src/index.ts ────────→ Server entry point
src/config ──────────→ Settings from .env
src/middleware ──────→ Security & processing
src/routes ──────────→ API endpoints
src/types ──────────→ TypeScript interfaces
src/utils ──────────→ Helper functions
.env ───────────────→ Secrets (not in GitHub)
dist/ ──────────────→ Compiled JavaScript (auto-generated)
```

**Good luck! Ask questions if anything is unclear.** 🎉
