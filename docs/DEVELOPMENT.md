# Development Guide

This document provides comprehensive technical guidance for developing, testing, and deploying the server project.

## Project Structure

```
server/
├── src/
│   ├── api/
│   │   ├── hello/          # Hello resource API endpoints
│   │   └── world/          # World resource API endpoints
│   ├── app.ts              # Express application setup
│   ├── services/           # Business logic services (empty)
│   └── utils/              # Utility functions (empty)
├── tests/                  # Test files mirroring src structure
├── dist/                   # Compiled JavaScript output
├── data/                   # JSON storage data directory
├── index.ts                # Server entry point
├── tsconfig.json           # TypeScript configuration
├── vitest.config.ts        # Test configuration
└── package.json            # Dependencies and scripts
```

## Development Setup

### Prerequisites
- Node.js 18+ (required for ES2024 features and ESM modules)
- npm or yarn package manager

### Initial Setup
```bash
npm install
```

### Environment Configuration
- **PORT**: Server port (default: 3000)
- **No additional environment variables required**

## Available Commands

### Development Mode
```bash
npm run dev
```
**Purpose**: Runs development server with hot reloading
**What it does**: 
- Starts TypeScript compiler in watch mode
- Runs Vitest in watch mode for tests
- Both processes run concurrently using `concurrently` package
- Server automatically restarts when source files change

### Testing
```bash
npm test
```
**Purpose**: Runs all tests once
**What it does**:
- Executes Vitest test runner
- Runs all `.test.ts` files in `tests/` directory
- Tests compiled JavaScript code from `dist/` directory
- Uses supertest for API endpoint testing

### Build
```bash
npm run build
```
**Purpose**: Compiles TypeScript to JavaScript
**What it does**:
- Compiles TypeScript using `tsc` compiler
- Outputs JavaScript to `dist/` directory
- Generates source maps and declaration files
- Uses ES2024 target with ESM modules

### Production Start
```bash
npm start
```
**Purpose**: Starts production server
**What it does**:
- Runs compiled JavaScript from `dist/` directory
- Requires successful build first
- Serves from port 3000 (or PORT environment variable)

## Development Workflow

### 1. Development Mode
```bash
npm run dev
```
- Edit TypeScript files in `src/`
- Tests run automatically in watch mode
- TypeScript compilation happens automatically
- Server restarts on file changes
- **Why tests work in dev mode**: TypeScript compilation runs concurrently, so tests always have latest compiled code to test

### 2. Testing
```bash
npm test
```
- Run tests against compiled JavaScript code
- Tests use supertest to test Express app directly
- No server startup required for testing
- **Important**: Tests run against compiled code in `dist/`, not source code in `src/`

### 3. Building for Production
```bash
npm run build
npm start
```
- Compile TypeScript to JavaScript
- Start production server from compiled code

## Technical Configuration

### TypeScript Configuration
- **Target**: ES2024
- **Module**: NodeNext (ESM)
- **Module Resolution**: NodeNext
- **Output Directory**: `dist/`
- **Path Mapping**: `#src/*` maps to `src/*`
- **Strict Mode**: Enabled
- **Source Maps**: Enabled
- **Declaration Files**: Enabled

### Test Configuration
- **Framework**: Vitest
- **Environment**: Node.js
- **Test Files**: `tests/**/*.test.ts`
- **Timeout**: 10 seconds
- **Path Alias**: `#src` resolves to `dist/src` (compiled code)
- **Globals**: Enabled (describe, it, expect available)

### Build Output
- **Main Entry**: `dist/index.js`
- **Source Maps**: Available for debugging
- **Declaration Files**: TypeScript definitions
- **Module Format**: ES modules (ESM)

## API Development

### Adding New Endpoints
1. Create new router in `src/api/[resource]/index.ts`
2. Import and register in `src/app.ts`
3. Add corresponding tests in `tests/api/[resource]/index.test.ts`

### Data Storage
- Uses `@bartek01001/json-storage` package
- Data stored in `data/` directory
- Each resource gets its own subdirectory
- Automatic file management and CRUD operations

### Error Handling
- All endpoints use try-catch blocks
- HTTP 500 status for server errors
- Error details returned in response body

## Testing Strategy

### Test Structure
- Tests mirror source directory structure
- API tests use supertest for HTTP requests
- No database setup required (uses file storage)
- Tests run against Express app instance
- **Critical**: Tests import from `#src/*` which resolves to `dist/src/*` (compiled JavaScript)

### Test Commands
```bash
npm test              # Run all tests once
npm run dev          # Run tests in watch mode
```

### Test Coverage
- API endpoint testing
- Request/response validation
- Error handling scenarios
- CRUD operation verification

### Important Testing Notes
- **Tests run against compiled code**: All tests import from `#src/*` which resolves to `dist/src/*`
- **Build required before testing**: You must run `npm run build` before `npm test` if code has changed
- **Development mode**: When using `npm run dev`, TypeScript compilation happens automatically, so tests run against latest compiled code
- **Path resolution**: Vitest config maps `#src` to `dist/src` directory

## Production Deployment

### Build Process
1. Run `npm run build` to compile TypeScript
2. Verify `dist/` directory contains compiled JavaScript
3. Ensure all dependencies are installed

### Runtime Requirements
- Node.js 18+ runtime
- Port 3000 (or PORT environment variable)
- Write access to `data/` directory for storage

### Start Command
```bash
npm start
```
- Runs `node dist/index.js`
- Serves compiled JavaScript
- No development dependencies required

## Dependencies

### Production Dependencies
- `express`: Web framework
- `@bartek01001/json-storage`: File-based storage
- `@bartek01001/async-tasks-queue`: Task queue management
- `uuid`: Unique identifier generation

### Development Dependencies
- `typescript`: TypeScript compiler
- `vitest`: Test runner
- `supertest`: HTTP testing
- `@types/express`: Express type definitions
- `@types/node`: Node.js type definitions
- `concurrently`: Run multiple commands simultaneously

## Coding Standards

### TypeScript
- Use ES modules (import/export)
- Strict type checking enabled
- Prefer async/await over Promises
- Use proper type annotations

### API Design
- RESTful endpoint structure
- Consistent error handling
- JSON request/response format
- Proper HTTP status codes

### Testing
- Descriptive test names
- Arrange-Act-Assert pattern
- Test both success and error cases
- Use supertest for API testing
