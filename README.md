# Server

A Node.js backend server built with Express.js and TypeScript, providing REST API endpoints with JSON file-based storage.

## Overview

This server provides a REST API with two main resource endpoints:
- **`/hello`** - CRUD operations for hello records
- **`/world`** - CRUD operations for world records

Each endpoint supports full CRUD operations (Create, Read, Update, Delete) with JSON file storage.

## Technical Stack

- **Runtime**: Node.js with ES2024 features
- **Framework**: Express.js 5.1.0
- **Language**: TypeScript 5.8.3 with ESM modules
- **Storage**: Custom JSON file storage (@bartek01001/json-storage)
- **Testing**: Vitest with supertest for API testing
- **Build**: TypeScript compilation to `dist/` directory

## Quickstart

### Prerequisites
- Node.js 18+ (for ES2024 support)
- npm or yarn package manager

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Runs the server in development mode with TypeScript compilation and test watching.

### Build
```bash
npm run build
```
Compiles TypeScript to JavaScript in the `dist/` directory.

### Testing
```bash
npm test
```
Runs all tests once.

### Production
```bash
npm start
```
Starts the production server from compiled code.

## API Endpoints

- `GET /` - Server health check
- `GET /hello` - List hello records
- `GET /hello/:id` - Get specific hello record
- `POST /hello` - Create new hello record
- `PUT /hello/:id` - Update hello record
- `DELETE /hello/:id` - Delete hello record
- `GET /world` - List world records
- `GET /world/:id` - Get specific world record
- `POST /world` - Create new world record
- `PUT /world/:id` - Update world record
- `DELETE /world/:id` - Delete world record

## Development

For detailed development setup, testing workflows, and deployment instructions, see [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).
