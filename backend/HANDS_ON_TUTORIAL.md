# Hands-On Tutorial: Build Your First Backend Feature

## 🎯 Goal
Build a **Todo API** with TypeScript and Express. Learn by doing!

---

## Step 1: Understand What We're Building

Our Todo API will have:
```
GET  /api/v1/todos          → Get all todos
GET  /api/v1/todos/:id      → Get one todo
POST /api/v1/todos          → Create a todo
PUT  /api/v1/todos/:id      → Update a todo
DELETE /api/v1/todos/:id    → Delete a todo
```

---

## Step 2: Define Your Types

**Create file: `src/types/todo.ts`**

```typescript
/**
 * Todo type definitions
 */

export interface Todo {
  id: number;
  title: string;
  description?: string;  // Optional field (? means it's not required)
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoRequest {
  title: string;
  description?: string;
}

export interface UpdateTodoRequest {
  title?: string;
  description?: string;
  completed?: boolean;
}
```

**Why?**
- Defines the shape of Todo data
- IDE knows what fields exist (autocomplete works!)
- TypeScript catches mistakes at compile time

---

## Step 3: Create the Routes

**Create file: `src/routes/todos.ts`**

```typescript
import { Router, Request, Response } from "express";
import { logger } from "@/utils/logger.js";
import { Todo, CreateTodoRequest, UpdateTodoRequest } from "@/types/todo.js";

const router = Router();

// 🔴 NOTE: This is mock data (in-memory storage)
// In real app, this would be a database
let todos: Todo[] = [
  {
    id: 1,
    title: "Learn TypeScript",
    description: "Understand types and interfaces",
    completed: false,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    title: "Build API",
    description: "Create REST endpoints",
    completed: false,
    createdAt: "2024-01-15T10:15:00Z",
    updatedAt: "2024-01-15T10:15:00Z"
  }
];

/**
 * GET /api/v1/todos
 * Get all todos with optional filtering
 */
router.get("/", (req: Request, res: Response): void => {
  try {
    // Optional query parameter: ?completed=true
    const { completed } = req.query;
    
    let filtered: Todo[] = todos;

    // Filter by completed status if provided
    if (completed !== undefined) {
      const isCompleted = completed === "true";
      filtered = todos.filter(todo => todo.completed === isCompleted);
    }

    logger.info("Fetched todos", { count: filtered.length });

    res.json({
      success: true,
      data: filtered,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    throw error;
  }
});

/**
 * GET /api/v1/todos/:id
 * Get a single todo by ID
 */
router.get("/:id", (req: Request, res: Response): void => {
  try {
    // Parse ID from URL parameter
    const id: number = parseInt(req.params.id);

    // Validate ID is a number
    if (isNaN(id)) {
      res.status(400).json({
        success: false,
        error: "Invalid todo ID",
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Find todo
    const todo = todos.find(t => t.id === id);

    if (!todo) {
      res.status(404).json({
        success: false,
        error: "Todo not found",
        timestamp: new Date().toISOString()
      });
      return;
    }

    logger.info("Fetched single todo", { id });

    res.json({
      success: true,
      data: todo,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    throw error;
  }
});

/**
 * POST /api/v1/todos
 * Create a new todo
 * Body: { "title": "Buy groceries", "description": "Milk, bread, eggs" }
 */
router.post("/", (req: Request, res: Response): void => {
  try {
    // Get title and description from request body
    const { title, description }: CreateTodoRequest = req.body;

    // Validate required field
    if (!title || typeof title !== "string") {
      res.status(400).json({
        success: false,
        error: "Title is required and must be a string",
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Create new todo
    const newTodo: Todo = {
      id: Math.max(...todos.map(t => t.id), 0) + 1,  // Auto-increment ID
      title,
      description: description || undefined,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Add to list
    todos.push(newTodo);

    logger.info("Created new todo", { id: newTodo.id, title });

    res.status(201).json({
      success: true,
      data: newTodo,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    throw error;
  }
});

/**
 * PUT /api/v1/todos/:id
 * Update an existing todo
 * Body: { "completed": true } or { "title": "New title" }
 */
router.put("/:id", (req: Request, res: Response): void => {
  try {
    // Parse ID
    const id: number = parseInt(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({
        success: false,
        error: "Invalid todo ID",
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Find todo
    const todo = todos.find(t => t.id === id);

    if (!todo) {
      res.status(404).json({
        success: false,
        error: "Todo not found",
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Get update fields from request body
    const { title, description, completed }: UpdateTodoRequest = req.body;

    // Update fields (only if provided)
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (completed !== undefined) todo.completed = completed;

    // Update timestamp
    todo.updatedAt = new Date().toISOString();

    logger.info("Updated todo", { id, changes: { title, completed } });

    res.json({
      success: true,
      data: todo,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    throw error;
  }
});

/**
 * DELETE /api/v1/todos/:id
 * Delete a todo
 */
router.delete("/:id", (req: Request, res: Response): void => {
  try {
    // Parse ID
    const id: number = parseInt(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({
        success: false,
        error: "Invalid todo ID",
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Find todo
    const todoIndex = todos.findIndex(t => t.id === id);

    if (todoIndex === -1) {
      res.status(404).json({
        success: false,
        error: "Todo not found",
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Remove from list
    const deleted = todos.splice(todoIndex, 1)[0];

    logger.info("Deleted todo", { id });

    res.json({
      success: true,
      data: deleted,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    throw error;
  }
});

export default router;
```

**What we learned here:**
- ✅ How to read URL parameters (`:id`)
- ✅ How to read query parameters (`?completed=true`)
- ✅ How to read request body (JSON)
- ✅ How to validate inputs
- ✅ How to return different status codes (200, 201, 400, 404)
- ✅ How to use logger

---

## Step 4: Register Routes in Main App

**Edit: `src/index.ts`**

Find this line:
```typescript
import apiRoutes from "@/routes/index.js";
```

Add below it:
```typescript
import todoRoutes from "@/routes/todos.js";
```

Find this line:
```typescript
app.use(config.apiPrefix, apiRoutes);
```

Add below it:
```typescript
app.use(`${config.apiPrefix}/todos`, todoRoutes);
```

**Your index.ts should now look like:**
```typescript
import express from "express"
import { config, validateConfig } from "@/config/index.js";
import { logger } from "@/utils/logger.js";
import { setupMiddleware } from "@/middleware/index.js";
import apiRoutes from "@/routes/index.js";
import todoRoutes from "@/routes/todos.js";  // ADD THIS

// Validate configuration
validateConfig();

// Create Express app
const app = express();

// Setup middleware
setupMiddleware(app);

// Register API routes
app.use(config.apiPrefix, apiRoutes);
app.use(`${config.apiPrefix}/todos`, todoRoutes);  // ADD THIS

// Start server
const server = app.listen(config.port, () => {
  logger.info("Server started", {
    port: config.port,
    environment: config.nodeEnv,
    apiPrefix: config.apiPrefix,
  });
});

// Graceful shutdown
process.on("SIGTERM", () => {
  logger.info("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  logger.info("SIGINT signal received: closing HTTP server");
  server.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });
});

export default app;
```

---

## Step 5: Test Your API

### Start the server:
```bash
cd backend
npm run dev
```

You should see:
```
{"level":"INFO","message":"Server started","timestamp":"...","data":{"port":3000,"environment":"development","apiPrefix":"/api/v1"}}
```

### Test endpoints (in a new terminal):

**1️⃣ Get all todos:**
```bash
curl http://localhost:3000/api/v1/todos
```

Response:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Learn TypeScript",
      "description": "Understand types and interfaces",
      "completed": false,
      "createdAt": "2024-01-15T10:00:00Z",
      "updatedAt": "2024-01-15T10:00:00Z"
    },
    ...
  ],
  "timestamp": "2024-01-15T11:00:00.000Z"
}
```

**2️⃣ Get single todo:**
```bash
curl http://localhost:3000/api/v1/todos/1
```

**3️⃣ Create a todo:**
```bash
curl -X POST http://localhost:3000/api/v1/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, bread, eggs"
  }'
```

Response:
```json
{
  "success": true,
  "data": {
    "id": 3,
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "completed": false,
    "createdAt": "2024-01-15T11:05:00.000Z",
    "updatedAt": "2024-01-15T11:05:00.000Z"
  },
  "timestamp": "2024-01-15T11:05:00.000Z"
}
```

**4️⃣ Update a todo (mark as complete):**
```bash
curl -X PUT http://localhost:3000/api/v1/todos/1 \
  -H "Content-Type: application/json" \
  -d '{ "completed": true }'
```

**5️⃣ Delete a todo:**
```bash
curl -X DELETE http://localhost:3000/api/v1/todos/3
```

**6️⃣ Filter todos by completion status:**
```bash
curl "http://localhost:3000/api/v1/todos?completed=false"
```

---

## Step 6: Run Type Checking

```bash
npm run type-check
```

If there are no errors, all your types are correct! ✅

---

## Step 7: Test with Prettier & ESLint

```bash
# Check for style issues
npm run lint

# Fix them automatically
npm run lint:fix
```

---

## 🎓 Key Concepts You Used

| Concept | What it means | Used where |
|---------|--------------|-----------|
| **Types** | Declaring data shapes | `Todo`, `CreateTodoRequest` |
| **Interfaces** | Blueprints for objects | `Todo` interface |
| **Optional fields** | Fields that might not exist | `description?` |
| **URL parameters** | Dynamic parts of URL | `/todos/:id` |
| **Query parameters** | URL search params | `?completed=true` |
| **Request body** | Data sent in POST/PUT | `{ title: "..." }` |
| **Status codes** | HTTP response codes | 200, 201, 400, 404 |
| **Validation** | Checking if data is correct | `if (!title)` |
| **Error handling** | Catching and handling errors | `try/catch` blocks |
| **Logging** | Recording what happened | `logger.info()` |

---

## 💡 Common Modifications

### Add a search feature:
```typescript
router.get("/search", (req: Request, res: Response): void => {
  const query = req.query.q as string;
  
  const filtered = todos.filter(todo => 
    todo.title.toLowerCase().includes(query.toLowerCase())
  );
  
  res.json({
    success: true,
    data: filtered,
    timestamp: new Date().toISOString()
  });
});
```

### Add sorting:
```typescript
router.get("/", (req: Request, res: Response): void => {
  const { sort } = req.query;
  
  let sorted = [...todos];
  
  if (sort === "date") {
    sorted.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
  
  res.json({
    success: true,
    data: sorted,
    timestamp: new Date().toISOString()
  });
});
```

---

## 🔍 Debugging Exercise

**What happens if you send this request?**
```bash
curl -X POST http://localhost:3000/api/v1/todos \
  -H "Content-Type: application/json" \
  -d '{ "title": "" }'  # Empty title
```

**What happens if you try to update a todo that doesn't exist?**
```bash
curl -X PUT http://localhost:3000/api/v1/todos/999 \
  -H "Content-Type: application/json" \
  -d '{ "completed": true }'
```

**Why does this fail?**
```bash
curl http://localhost:3000/api/v1/todos/abc  # Not a number
```

---

## ✅ Checklist

- [ ] Created `src/types/todo.ts` with Todo interfaces
- [ ] Created `src/routes/todos.ts` with all 5 endpoints
- [ ] Imported todos routes in `src/index.ts`
- [ ] Registered todos routes with `/api/v1/todos` prefix
- [ ] Tested GET /todos (getting all)
- [ ] Tested GET /todos/:id (getting one)
- [ ] Tested POST /todos (creating)
- [ ] Tested PUT /todos/:id (updating)
- [ ] Tested DELETE /todos/:id (deleting)
- [ ] Ran `npm run type-check` with no errors
- [ ] Ran `npm run lint:fix` for formatting

---

## 🎉 You Did It!

You just built a complete REST API with TypeScript! 

**What you learned:**
- ✅ Defining types and interfaces
- ✅ Creating routes with Express
- ✅ Reading URL/query/body parameters
- ✅ Validating input
- ✅ Returning proper HTTP status codes
- ✅ Handling errors gracefully
- ✅ Logging information
- ✅ Testing your API

**Next challenge:** Replace the in-memory `todos` array with a real database (PostgreSQL, MongoDB, etc.)!

---

## 📚 Resources

- [Express.js Guide](https://expressjs.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [REST API Best Practices](https://restfulapi.net/)
- [HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
