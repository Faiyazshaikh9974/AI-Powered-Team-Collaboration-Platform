# TypeScript Backend - Complete Guide for Beginners

## 🎯 Table of Contents
1. [What is TypeScript?](#what-is-typescript)
2. [TypeScript vs JavaScript](#typescript-vs-javascript)
3. [How Our Backend Works](#how-our-backend-works)
4. [File Structure Explained](#file-structure-explained)
5. [Type System Basics](#type-system-basics)
6. [The Request-Response Flow](#the-request-response-flow)
7. [Practical Examples](#practical-examples)

---

## What is TypeScript?

**TypeScript** is JavaScript with superpowers. It adds **static typing** - meaning you declare what type of data variables should contain.

### Simple Example

**JavaScript (no types):**
```javascript
function add(a, b) {
  return a + b;
}

add(5, 10);           // ✅ Works: 15
add("hello", "world"); // ✅ Also works: "helloworld"
add(5, "world");      // ✅ Weird but works: "5world"
```

**TypeScript (with types):**
```typescript
function add(a: number, b: number): number {
  return a + b;
}

add(5, 10);           // ✅ Works: 15
add("hello", "world"); // ❌ ERROR: Argument of type 'string' is not assignable to parameter of type 'number'
```

**TypeScript catches bugs BEFORE you run the code!**

---

## TypeScript vs JavaScript

| Feature | JavaScript | TypeScript |
|---------|-----------|-----------|
| **Types** | No type checking | Strict type checking |
| **Error catching** | Runtime (app crashes) | Compile-time (before running) |
| **Development** | Fast to write, slow to debug | Takes time upfront, easy to maintain |
| **IDE Help** | Basic autocomplete | Excellent autocomplete & hints |
| **Learning curve** | Easy | Medium |
| **Production ready** | Risky for large projects | Safe for enterprise apps |

---

## How Our Backend Works

### The Big Picture

```
Request from Frontend
        ↓
   ┌─────────────────────────────────┐
   │   Express Server (src/index.ts) │
   └──────────────┬──────────────────┘
                  ↓
   ┌─────────────────────────────────┐
   │   Middleware (src/middleware/)  │
   │  - Security (Helmet)            │
   │  - CORS checking                │
   │  - Request logging (Morgan)     │
   │  - Body parsing                 │
   └──────────────┬──────────────────┘
                  ↓
   ┌─────────────────────────────────┐
   │   Route Handler (src/routes/)   │
   │  - Processes the request        │
   │  - Returns JSON response        │
   └──────────────┬──────────────────┘
                  ↓
   ┌─────────────────────────────────┐
   │   Error Handler (optional)      │
   │  - Catches any errors           │
   └──────────────┬──────────────────┘
                  ↓
        Response to Frontend
```

---

## File Structure Explained

### Project Layout

```
backend/
├── src/
│   ├── config/          ← Configuration settings
│   ├── middleware/      ← Request processing
│   ├── routes/          ← API endpoints
│   ├── types/           ← TypeScript type definitions
│   ├── utils/           ← Helper functions
│   └── index.ts         ← Server startup
├── dist/                ← Compiled JavaScript (auto-generated)
├── package.json         ← Dependencies
├── tsconfig.json        ← TypeScript settings
├── .env                 ← Secrets (NOT in GitHub)
└── .env.example         ← Template for .env
```

### What Each File Does

#### **1. 📦 package.json**
```json
{
  "dependencies": {
    "express": "^4.22.2",    // Web framework
    "cors": "^2.8.5",        // Cross-origin requests
    "helmet": "^7.1.0",      // Security headers
    "morgan": "^1.10.0",     // Request logging
    "dotenv": "^16.3.1"      // Environment variables
  },
  "scripts": {
    "dev": "tsx watch src/index.ts",  // Development (auto-reload)
    "build": "tsc",                   // Compile TypeScript to JavaScript
    "start": "node dist/index.js"     // Run production code
  }
}
```

**What it means:**
- Lists all packages your app needs
- Defines commands you can run (`npm run dev`, `npm run build`, etc.)

---

#### **2. ⚙️ tsconfig.json**
```json
{
  "compilerOptions": {
    "target": "ES2020",      // Convert to ES2020 JavaScript
    "module": "ES2020",      // Use modern module system
    "outDir": "./dist",      // Put compiled code here
    "rootDir": "./src",      // Source code is here
    "strict": true           // Enforce strict type checking
  }
}
```

**What it means:**
- Tells TypeScript compiler how to convert `.ts` files to `.js`
- `strict: true` = Maximum type checking (catches more errors)

---

#### **3. 🌍 src/config/index.ts**
```typescript
export const config = {
  port: 3000,                              // Which port to listen on
  nodeEnv: "development",                  // Environment type
  corsOrigin: "http://localhost:3001",     // Which frontend URLs are allowed
  apiPrefix: "/api/v1",                    // All routes start with /api/v1
  logLevel: "debug"                        // How detailed should logs be?
};
```

**What it does:**
- Loads environment variables from `.env` file
- Provides settings throughout the app
- Validates that all required settings exist

**Example .env file:**
```
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3001
API_PREFIX=/api/v1
LOG_LEVEL=debug
```

---

#### **4. 📝 src/types/index.ts**
```typescript
// Define data shapes that your API uses

export interface ApiResponse<T = any> {
  success: boolean;           // Did the request succeed?
  data?: T;                   // The actual data
  error?: string;             // Error message if it failed
  timestamp: string;          // When this happened
}

export interface ServerConfig {
  port: number;               // Port number (not a string)
  nodeEnv: "development" | "production" | "test";  // Only these 3 allowed
}
```

**What it does:**
- Defines the structure of data
- `interface` = a blueprint that says "your object must have these properties with these types"
- Ensures all responses follow the same format

**Example response:**
```json
{
  "success": true,
  "data": { "message": "Hello World" },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

#### **5. 📊 src/utils/logger.ts**
```typescript
export class Logger {
  error(message: string, data?: any): void { ... }
  warn(message: string, data?: any): void { ... }
  info(message: string, data?: any): void { ... }
  debug(message: string, data?: any): void { ... }
}

export const logger = new Logger();
```

**What it does:**
- Provides a consistent way to log messages
- Outputs JSON (machine-readable for monitoring tools)
- Has 4 levels: ERROR, WARN, INFO, DEBUG

**Example usage:**
```typescript
logger.info("User logged in", { userId: 123, username: "john" });
// Output: {"level":"INFO", "message":"User logged in", "timestamp":"2024-01-15T10:30:00Z", "data":{"userId":123}}
```

---

#### **6. 🛡️ src/middleware/index.ts**
```typescript
export const setupMiddleware = (app: Application): void => {
  app.use(helmet());           // Add security headers
  app.use(cors(...));          // Check CORS
  app.use(morgan("combined")); // Log all requests
  app.use(express.json());     // Parse JSON bodies
  // ... more middleware
};
```

**What middleware does:**
- Sits between the request and your route handler
- Each middleware processes the request, then passes it to the next middleware
- Order matters!

**Flow:**
```
Request → Helmet (security) → CORS (allow origin?) → Morgan (log) → Body Parser → Your Route Handler
```

**Common middleware in our app:**
| Middleware | What it does |
|-----------|-------------|
| `helmet()` | Adds HTTP headers to prevent attacks |
| `cors()` | Allows requests only from certain origins |
| `morgan()` | Logs all HTTP requests |
| `express.json()` | Parses `Content-Type: application/json` |

---

#### **7. ⚠️ src/middleware/errorHandler.ts**
```typescript
export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  logger.error("Unhandled error", { status: 500, message: err.message });
  res.status(500).json({
    success: false,
    error: err.message,
    timestamp: new Date().toISOString(),
  });
};
```

**What it does:**
- Catches ALL errors that happen in route handlers
- Logs the error
- Returns a proper JSON error response (instead of crashing)
- Must be added LAST in middleware stack

---

#### **8. 🛣️ src/routes/index.ts**
```typescript
const router = Router();

router.get("/status", (_req, res) => {
  res.json({
    success: true,
    data: { status: "healthy" },
    timestamp: new Date().toISOString(),
  });
});

export default router;
```

**What it does:**
- Defines API endpoints
- `router.get()` = handles GET requests
- `router.post()` = handles POST requests
- etc.

**Accessed at:**
```
GET http://localhost:3000/api/v1/status
```

---

#### **9. 🚀 src/index.ts** (MAIN FILE)
```typescript
import express from "express";
import { config, validateConfig } from "@/config/index.js";
import { logger } from "@/utils/logger.js";
import { setupMiddleware } from "@/middleware/index.js";
import apiRoutes from "@/routes/index.js";

// Step 1: Validate configuration
validateConfig();

// Step 2: Create Express app
const app = express();

// Step 3: Setup middleware
setupMiddleware(app);

// Step 4: Register routes
app.use(config.apiPrefix, apiRoutes);

// Step 5: Start listening
const server = app.listen(config.port, () => {
  logger.info("Server started", { port: config.port });
});

// Step 6: Handle graceful shutdown
process.on("SIGTERM", () => {
  server.close(() => {
    logger.info("Server closed");
    process.exit(0);
  });
});
```

**This is where everything connects!**

---

## Type System Basics

### Basic Types

```typescript
// String
const name: string = "John";
const age: string = "25"; // ❌ Should be number!

// Number
const count: number = 42;
const price: number = 19.99;
const invalid: number = "hello"; // ❌ ERROR

// Boolean
const isActive: boolean = true;
const isValid: boolean = 1; // ❌ ERROR (1 is not true/false)

// Any (avoid this!)
let anything: any = 42;
anything = "now a string"; // ✅ Allowed but defeats TypeScript's purpose
```

### Union Types (Multiple Possibilities)

```typescript
// Can be number OR string
let id: number | string;
id = 123;      // ✅ OK
id = "ABC";    // ✅ OK
id = true;     // ❌ ERROR

// Environment can only be these 3 values
type Environment = "development" | "production" | "test";
const env: Environment = "development"; // ✅
const env2: Environment = "staging";    // ❌ ERROR
```

### Interfaces (Object Blueprints)

```typescript
// Define what a User object should look like
interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

// This object matches the User interface
const user: User = {
  id: 1,
  name: "John",
  email: "john@example.com",
  isActive: true,
};

// Missing a field? ERROR!
const badUser: User = {
  id: 1,
  name: "John",
  // ❌ Missing email and isActive
};
```

### Generics (Flexible Types)

```typescript
// T means "any type"
interface Response<T> {
  success: boolean;
  data: T;
}

// Use with different types
const userResponse: Response<User> = {
  success: true,
  data: { id: 1, name: "John", email: "john@example.com", isActive: true },
};

const numberResponse: Response<number> = {
  success: true,
  data: 42,
};

const arrayResponse: Response<string[]> = {
  success: true,
  data: ["apple", "banana", "orange"],
};
```

---

## The Request-Response Flow

### Step-by-Step: What Happens When Someone Calls Your API

```
1. Frontend sends request
   GET http://localhost:3000/api/v1/status

2. Express receives it

3. Middleware processes (in order):
   - Helmet adds security headers
   - CORS checks: "Is origin http://localhost:3001 allowed?" → YES
   - Morgan logs: "GET /api/v1/status"
   - Body parser: "No JSON body for GET request"

4. Route handler executes:
   router.get("/status", (req, res) => {
     res.json({ success: true, data: { status: "healthy" }, ... });
   });

5. Response is sent to frontend:
   {
     "success": true,
     "data": { "status": "healthy" },
     "timestamp": "2024-01-15T10:30:00.000Z"
   }

6. Frontend displays the data
```

### Error Flow

```
1. Frontend sends request
   POST http://localhost:3000/api/v1/users
   Body: { email: "invalid-email" }

2. Route handler tries to process
   
3. Validation fails, throws error:
   throw new Error("Invalid email format");

4. Error handler catches it:
   errorHandler(err, req, res, next)

5. Logs the error:
   logger.error("Unhandled error", { ... })

6. Returns error response:
   {
     "success": false,
     "error": "Invalid email format",
     "timestamp": "2024-01-15T10:30:00.000Z"
   }
```

---

## Practical Examples

### Example 1: Creating Your First Route

**File: src/routes/users.ts**

```typescript
import { Router, Request, Response } from "express";

const router = Router();

// Define what a user looks like
interface User {
  id: number;
  name: string;
  email: string;
}

// GET /api/v1/users - Get all users
router.get("/", (req: Request, res: Response) => {
  const users: User[] = [
    { id: 1, name: "John", email: "john@example.com" },
    { id: 2, name: "Jane", email: "jane@example.com" },
  ];

  res.json({
    success: true,
    data: users,
    timestamp: new Date().toISOString(),
  });
});

// GET /api/v1/users/1 - Get specific user
router.get("/:id", (req: Request, res: Response) => {
  const userId: number = parseInt(req.params.id);
  
  const user: User | undefined = [
    { id: 1, name: "John", email: "john@example.com" },
  ].find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      error: "User not found",
      timestamp: new Date().toISOString(),
    });
  }

  res.json({
    success: true,
    data: user,
    timestamp: new Date().toISOString(),
  });
});

// POST /api/v1/users - Create new user
router.post("/", (req: Request, res: Response) => {
  // Type the incoming data
  const { name, email }: { name: string; email: string } = req.body;

  // Validate
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      error: "Name and email are required",
      timestamp: new Date().toISOString(),
    });
  }

  // Create user (simplified)
  const newUser: User = {
    id: 3,
    name,
    email,
  };

  res.status(201).json({
    success: true,
    data: newUser,
    timestamp: new Date().toISOString(),
  });
});

export default router;
```

**Then register it in src/index.ts:**

```typescript
import express from "express";
import { setupMiddleware } from "@/middleware/index.js";
import usersRoutes from "@/routes/users.js";  // Add this

const app = express();
setupMiddleware(app);

app.use("/api/v1/users", usersRoutes);  // Add this

app.listen(3000);
```

**Now you can:**
```
GET  http://localhost:3000/api/v1/users          → Get all users
GET  http://localhost:3000/api/v1/users/1        → Get user with ID 1
POST http://localhost:3000/api/v1/users          → Create new user
```

---

### Example 2: Error Handling

**Bad (will crash server):**
```typescript
router.get("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = getUser(userId);  // What if this throws an error?
  res.json(user);
});
```

**Good (handles errors gracefully):**
```typescript
router.get("/users/:id", (req: Request, res: Response) => {
  try {
    const userId: number = parseInt(req.params.id);
    
    if (isNaN(userId)) {
      return res.status(400).json({
        success: false,
        error: "ID must be a number",
        timestamp: new Date().toISOString(),
      });
    }

    const user: User = getUser(userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
        timestamp: new Date().toISOString(),
      });
    }

    res.json({
      success: true,
      data: user,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    // Error handler will catch this
    throw new Error("Database error");
  }
});
```

---

### Example 3: Middleware

**Create file: src/middleware/auth.ts**

```typescript
import { Request, Response, NextFunction } from "express";
import { logger } from "@/utils/logger.js";

// Extend Express Request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: { id: number; email: string };
    }
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Get token from header
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    res.status(401).json({
      success: false,
      error: "Missing authorization token",
      timestamp: new Date().toISOString(),
    });
    return;
  }

  // Verify token (simplified)
  try {
    const decoded = { id: 1, email: "user@example.com" }; // Decode token
    req.user = decoded;
    logger.debug("User authenticated", { userId: decoded.id });
    next(); // Continue to route handler
  } catch (error) {
    res.status(401).json({
      success: false,
      error: "Invalid token",
      timestamp: new Date().toISOString(),
    });
  }
};
```

**Use it in routes:**

```typescript
import { authMiddleware } from "@/middleware/auth.js";

// Only authenticated users can access this
router.get("/profile", authMiddleware, (req: Request, res: Response) => {
  res.json({
    success: true,
    data: req.user,  // Now we have the user!
    timestamp: new Date().toISOString(),
  });
});
```

---

## Quick Reference Commands

```bash
# Installation & Setup
npm install              # Install all dependencies
cp .env.example .env     # Create .env from template

# Development
npm run dev              # Start with auto-reload (while coding)
npm run lint:fix         # Fix code style automatically
npm run type-check       # Check for TypeScript errors

# Production
npm run build            # Compile to JavaScript
npm start                # Run compiled code

# Testing
npm test                 # Run tests
npm run test:cov         # Show test coverage
```

---

## Common Beginner Mistakes

### ❌ Mistake 1: Forgetting Types
```typescript
// Bad - TypeScript won't help you
const getUser = (id) => {
  return users.find(u => u.id === id);
};

// Good - TypeScript catches errors
const getUser = (id: number): User | undefined => {
  return users.find(u => u.id === id);
};
```

### ❌ Mistake 2: Using `any`
```typescript
// Bad - defeats TypeScript's purpose
const processData = (data: any) => {
  return data.something.whatever; // No errors shown!
};

// Good - explicit about what you expect
interface DataPacket {
  id: number;
  value: string;
}

const processData = (data: DataPacket) => {
  return data.id; // TypeScript knows this is a number
};
```

### ❌ Mistake 3: Not Handling Errors
```typescript
// Bad - server crashes if API call fails
app.get("/data", async (req, res) => {
  const data = await fetchExternalAPI(); // What if this fails?
  res.json(data);
});

// Good - errors are caught
app.get("/data", async (req, res) => {
  try {
    const data = await fetchExternalAPI();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch data"
    });
  }
});
```

---

## Summary

**What you learned:**
- ✅ TypeScript adds types to JavaScript
- ✅ Types catch errors BEFORE runtime
- ✅ Our backend uses Express + TypeScript
- ✅ Middleware processes requests in order
- ✅ Routes define API endpoints
- ✅ Errors are handled gracefully
- ✅ All responses are JSON

**Next steps:**
1. Run `npm run dev` and test the API
2. Add your own routes to `src/routes/`
3. Practice writing typed functions
4. Read TypeScript docs when confused

**Remember:** TypeScript feels slower at first, but catches bugs early and makes refactoring safer. It's worth the investment! 🚀
