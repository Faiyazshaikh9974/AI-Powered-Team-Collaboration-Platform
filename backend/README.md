# Real-time Collaboration Backend

A production-grade Node.js backend server built with TypeScript and Express.

---

## 🎓 NEW TO THIS BACKEND? START HERE!

**If you're new to TypeScript/Express backend development, read this first:**

### Choose Your Learning Path:
- 👨‍💻 **Learn by Doing:** → [HANDS_ON_TUTORIAL.md](./HANDS_ON_TUTORIAL.md) (Build a Todo API!)
- 📖 **Learn Theory First:** → [TYPESCRIPT_GUIDE.md](./TYPESCRIPT_GUIDE.md) (Complete reference)
- 🗺️ **Visual Learner:** → [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) (Diagrams & flowcharts)
- ⚡ **Need It Fast:** → [CHEAT_SHEET.md](./CHEAT_SHEET.md) (Quick syntax reference)
- 🎯 **Confused Where to Start?** → [LEARNING_ROADMAP.md](./LEARNING_ROADMAP.md) (Personalized paths)

**Time to get productive: 30 minutes - 3 hours** (depending on learning style)

---

## Features

- ✅ TypeScript for type safety
- ✅ Express.js framework
- ✅ Production-ready middleware (helmet, cors, morgan)
- ✅ Environment configuration management
- ✅ Structured logging
- ✅ Error handling
- ✅ ESLint + Prettier for code quality
- ✅ Vitest for unit testing
- ✅ Health check endpoints
- ✅ Graceful shutdown handling

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

## Installation

```bash
npm install
```

## Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot reload using `tsx`.

### Build
```bash
npm run build
```
Compiles TypeScript to JavaScript in the `dist` folder.

### Production
```bash
npm run prod
```
Builds and starts the server.

### Start
```bash
npm start
```
Runs the compiled application.

### Linting
```bash
npm run lint          # Check for linting issues
npm run lint:fix      # Fix linting issues automatically
```

### Code Formatting
```bash
npm run format
```
Formats code using Prettier.

### Type Checking
```bash
npm run type-check
```
Runs TypeScript compiler without emitting files.

### Testing
```bash
npm test              # Run tests
npm run test:cov      # Run tests with coverage
```

## Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration management
│   ├── middleware/      # Express middleware
│   ├── routes/          # API routes
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   └── index.ts         # Application entry point
├── dist/                # Compiled JavaScript (generated)
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── .eslintrc.json       # ESLint configuration
├── .prettierrc           # Prettier configuration
└── vitest.config.ts     # Vitest configuration
```

## API Endpoints

### Health Check
- `GET /health` - Basic health status

### API Routes (v1)
- `GET /api/v1/status` - Server status
- `GET /api/v1/info` - Server information

## Configuration

All configuration is managed via environment variables in `.env`:

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | `development` | Environment (development/production/test) |
| `PORT` | `3000` | Server port |
| `LOG_LEVEL` | `debug` | Logging level |
| `API_PREFIX` | `/api/v1` | API route prefix |
| `CORS_ORIGIN` | `http://localhost:3001` | CORS allowed origin |
| `DATABASE_URL` | - | Database connection string |

## Logging

The application uses structured JSON logging. Log entries include:
- Timestamp (ISO 8601)
- Log level (ERROR, WARN, INFO, DEBUG)
- Message
- Optional data context

Example:
```json
{
  "level": "INFO",
  "message": "Server started",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "data": {
    "port": 3000,
    "environment": "development"
  }
}
```

## Error Handling

Global error handler catches all unhandled errors and returns a standardized response:

```json
{
  "success": false,
  "error": "Error message",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## Security

- Uses `helmet` for setting secure HTTP headers
- CORS protection configured
- Request size limits (1MB)
- Environment variable protection

## Development Workflow

1. Create a new branch for your feature
2. Make changes in `src/`
3. Run `npm run lint:fix` to format code
4. Run `npm run type-check` to verify TypeScript
5. Run `npm test` to run tests
6. Run `npm run dev` to test locally
7. Commit and push

## Docker

To add Docker support, create a `Dockerfile` in the backend root:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY dist ./dist

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t realtime-collab-backend .
docker run -p 3000:3000 realtime-collab-backend
```

## License

ISC

## Support

For issues or questions, please refer to the main project documentation.
