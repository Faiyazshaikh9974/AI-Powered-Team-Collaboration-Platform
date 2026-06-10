# TypeScript Backend - Cheat Sheet

## 🚀 Quick Start

```bash
npm install          # Install dependencies
npm run dev          # Start development server (auto-reload)
npm run build        # Compile TypeScript → JavaScript
npm start            # Run production build
npm run type-check   # Check for type errors
npm run lint:fix     # Auto-fix code style
```

---

## 📝 TypeScript Basics

```typescript
// Variables
const name: string = "John";
const age: number = 25;
const active: boolean = true;
const scores: number[] = [90, 85];

// Functions
function greet(name: string): string {
  return `Hello ${name}`;
}

const multiply = (a: number, b: number): number => a * b;

// Interfaces (blueprints)
interface User {
  id: number;
  name: string;
  email: string;
}

// Union types (multiple options)
type Status = "active" | "inactive" | "pending";
const userStatus: Status = "active";

// Optional fields
interface Todo {
  id: number;
  title: string;
  description?: string; // Optional
}

// Generics
interface Response<T> {
  success: boolean;
  data: T;
}

const userResponse: Response<User> = {
  success: true,
  data: { id: 1, name: "John", email: "john@email.com" }
};
```

---

## 🛣️ Express Routes

```typescript
import { Router, Request, Response } from "express";

const router = Router();

// GET
router.get("/users", (req: Request, res: Response): void => {
  res.json({ success: true, data: [] });
});

// GET with parameter
router.get("/users/:id", (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  res.json({ success: true, data: { id } });
});

// GET with query
// GET /users?limit=10&sort=name
router.get("/users", (req: Request, res: Response): void => {
  const { limit, sort } = req.query;
  res.json({ success: true, data: [] });
});

// POST
router.post("/users", (req: Request, res: Response): void => {
  const { name, email } = req.body;
  res.status(201).json({ success: true, data: { name, email } });
});

// PUT (full update)
router.put("/users/:id", (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  res.json({ success: true, data: {} });
});

// PATCH (partial update)
router.patch("/users/:id", (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  res.json({ success: true, data: {} });
});

// DELETE
router.delete("/users/:id", (req: Request, res: Response): void => {
  const id = parseInt(req.params.id);
  res.json({ success: true, data: { deleted: true } });
});

export default router;
```

---

## 🔒 Middleware

```typescript
import { Request, Response, NextFunction } from "express";

// Simple middleware
const loggerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.log(`${req.method} ${req.path}`);
  next(); // Continue to next middleware
};

// Authentication middleware
const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const token = req.headers.authorization;
  
  if (!token) {
    res.status(401).json({ success: false, error: "No token" });
    return;
  }
  
  // Verify token (simplified)
  req.user = { id: 1, email: "user@email.com" };
  next();
};

// Use middleware
app.use(loggerMiddleware);
app.use("/protected", authMiddleware);
```

---

## ✅ Input Validation

```typescript
router.post("/users", (req: Request, res: Response): void => {
  const { name, email, age } = req.body;

  // Check required fields
  if (!name || !email) {
    res.status(400).json({
      success: false,
      error: "Name and email required"
    });
    return;
  }

  // Check types
  if (typeof name !== "string") {
    res.status(400).json({
      success: false,
      error: "Name must be string"
    });
    return;
  }

  // Check format
  if (!email.includes("@")) {
    res.status(400).json({
      success: false,
      error: "Invalid email"
    });
    return;
  }

  // Check number range
  if (age && (age < 0 || age > 120)) {
    res.status(400).json({
      success: false,
      error: "Age must be 0-120"
    });
    return;
  }

  res.json({ success: true, data: { name, email, age } });
});
```

---

## 🎯 Status Codes

```typescript
res.status(200).json(...);  // OK
res.status(201).json(...);  // Created
res.status(400).json(...);  // Bad Request
res.status(401).json(...);  // Unauthorized
res.status(403).json(...);  // Forbidden
res.status(404).json(...);  // Not Found
res.status(500).json(...);  // Server Error
```

---

## 📊 Response Format

```typescript
// Success response
{
  success: true,
  data: { /* your data */ },
  timestamp: "2024-01-15T10:00:00.000Z"
}

// Error response
{
  success: false,
  error: "Error message",
  timestamp: "2024-01-15T10:00:00.000Z"
}

// List response
{
  success: true,
  data: [
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" }
  ],
  timestamp: "2024-01-15T10:00:00.000Z"
}
```

---

## 📝 Logging

```typescript
import { logger } from "@/utils/logger.js";

logger.debug("Debug message", { extra: "data" });
logger.info("Info message", { extra: "data" });
logger.warn("Warning message", { extra: "data" });
logger.error("Error message", { extra: "data" });

// Example
logger.info("User created", { userId: 123, email: "john@email.com" });
// Output: {"level":"INFO","message":"User created","timestamp":"...","data":{"userId":123,"email":"john@email.com"}}
```

---

## 🔄 Async/Await

```typescript
// Async function returns Promise
const fetchUser = async (id: number): Promise<User> => {
  try {
    const response = await fetch(`/api/users/${id}`);
    const data: User = await response.json();
    return data;
  } catch (error) {
    throw new Error("Failed to fetch user");
  }
};

// In route
router.get("/users/:id", async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await fetchUser(parseInt(req.params.id));
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: (error as Error).message
    });
  }
});
```

---

## 🔍 Type Casting

```typescript
// Type assertion
const count = req.query.limit as string;
const id = parseInt(req.params.id);

// Type narrowing
if (typeof value === "string") {
  // value is string here
}

if (value instanceof Array) {
  // value is array here
}
```

---

## 📂 File Structure Template

```
src/
├── index.ts                    // Entry point
├── config/
│   └── index.ts               // Settings
├── middleware/
│   ├── index.ts               // Setup all middleware
│   ├── auth.ts                // Auth middleware
│   └── errorHandler.ts        // Error handling
├── routes/
│   ├── index.ts               // Main routes
│   ├── users.ts               // User routes
│   └── todos.ts               // Todo routes
├── types/
│   ├── index.ts               // Global types
│   ├── user.ts                // User types
│   └── todo.ts                // Todo types
└── utils/
    └── logger.ts              // Logger utility
```

---

## 🧪 Testing a Route with curl

```bash
# GET
curl http://localhost:3000/api/v1/users

# GET with parameters
curl "http://localhost:3000/api/v1/users?sort=name&limit=10"

# GET with path parameter
curl http://localhost:3000/api/v1/users/1

# POST
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@email.com"}'

# PUT
curl -X PUT http://localhost:3000/api/v1/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane"}'

# DELETE
curl -X DELETE http://localhost:3000/api/v1/users/1

# With Authorization header
curl http://localhost:3000/api/v1/users \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🐛 Debugging

```typescript
// Use logger
logger.debug("Variable value:", { value });

// Use console (only in dev)
console.log("Debug:", value);

// Use debugger
debugger;  // Execution pauses here in DevTools

// Check types at compile time
npm run type-check

// Check for linting issues
npm run lint

// Watch for errors while developing
npm run dev
```

---

## 🚨 Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `Cannot read property 'x' of undefined` | Object is null/undefined | Check if exists: `if (obj?.x)` |
| `Type 'string' is not assignable to type 'number'` | Type mismatch | Convert: `parseInt(string)` |
| `Cannot find module '@/config'` | Import path wrong | Check `tsconfig.json` paths |
| `Function has no explicit return type` | Missing return type | Add: `: ReturnType` |
| `Port already in use` | Another app on same port | Kill process or change port |
| `CORS error in browser` | CORS not configured | Check `cors()` middleware |

---

## 📋 Checklist Before Deployment

- [ ] `npm run type-check` passes
- [ ] `npm run lint` has no errors
- [ ] `npm run test` passes (if you have tests)
- [ ] `.env` file exists (don't commit it!)
- [ ] `.env.example` is updated
- [ ] All required env vars are in `.env`
- [ ] Error handling is in place
- [ ] Logging is configured
- [ ] CORS is configured correctly
- [ ] Security headers (helmet) are enabled

---

## 🔗 Useful Resources

- [Express Docs](https://expressjs.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [HTTP Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)
- [Status Codes](https://httpwg.org/specs/rfc7231.html#status.codes)
- [REST Best Practices](https://restfulapi.net/)

---

## 💾 Save This for Later!

**Location:** `backend/CHEAT_SHEET.md`

**How to use:**
1. Keep this file open while coding
2. Copy-paste examples and modify
3. Reference before asking questions
4. Share with teammates

---

**Happy coding! 🚀**
