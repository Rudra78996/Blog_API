# Blog API

A simple REST API for a blog platform built with **Node.js**, **Express**, and **TypeScript**.

## Tech Stack

| Layer       | Technology            |
| ----------- | --------------------- |
| Runtime     | Node.js (v18+)        |
| Framework   | Express.js            |
| Language    | TypeScript (strict)   |
| Testing     | Jest + Supertest      |
| Storage     | JSON file (`data/posts.json`) |
| Container   | Docker                |

## Features

- Full CRUD for blog posts (Create, Read, Update, Delete)
- Pagination support with metadata (`?page=1&limit=10`)
- Search posts by title or content (`?search=keyword`)
- Filter posts by author (`?author=name`)
- Input validation with helpful error messages
- Consistent JSON response format across all endpoints
- Automated test suite (16 tests)

## Project Structure

```
blog-api/
├── src/
│   ├── index.ts              # Express app setup & entry point
│   ├── controllers/
│   │   └── postController.ts # Request handlers for each endpoint
│   ├── models/
│   │   └── postModel.ts      # Data access layer (read/write JSON file)
│   ├── routes/
│   │   └── posts.ts          # Route definitions
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces
│   └── utils/
│       └── validation.ts     # Input validation middleware
├── tests/
│   └── post.test.ts          # Integration tests
├── data/
│   └── posts.json            # Data storage file
├── package.json
├── tsconfig.json
└── jest.config.js
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
npm install
```

### Run the Server

```bash
npm run dev
```

The server starts at **http://localhost:3000**.

### Run Tests

```bash
npm test
```

### Build for Production

```bash
npm run build
npm start
```

---

## API Documentation

**Base URL:** `http://localhost:3000/api`

All responses follow a consistent format:

```json
{
  "success": true,
  "data": "...",
  "meta": "..."
}
```

On errors:

```json
{
  "success": false,
  "error": "Error message"
}
```

---

### 1. Get All Posts

`GET /api/posts`

Retrieve all posts with optional pagination, search, and filtering.

**Query Parameters (all optional):**

| Parameter | Type   | Default | Description                      |
| --------- | ------ | ------- | -------------------------------- |
| `page`    | number | 1       | Page number                      |
| `limit`   | number | 10      | Items per page                   |
| `search`  | string | —       | Search in title and content      |
| `author`  | string | —       | Filter by author (case-insensitive) |

**Example:**

```bash
curl http://localhost:3000/api/posts?page=1&limit=5&search=node
```

**Response (200):**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Getting Started with Node.js",
      "content": "Node.js is a JavaScript runtime...",
      "author": "John",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 5,
    "total": 1,
    "totalPages": 1,
    "hasNextPage": false,
    "hasPrevPage": false
  }
}
```

---

### 2. Get Single Post

`GET /api/posts/:id`

**Example:**

```bash
curl http://localhost:3000/api/posts/1
```

**Response (200):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Getting Started with Node.js",
    "content": "Node.js is a JavaScript runtime...",
    "author": "John",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error (404):**

```json
{ "success": false, "error": "Post not found" }
```

---

### 3. Create Post

`POST /api/posts`

**Request Body:**

| Field     | Type   | Required | Notes                          |
| --------- | ------ | -------- | ------------------------------ |
| `title`   | string | Yes      | Max 200 characters             |
| `content` | string | Yes      | Max 10,000 characters          |
| `author`  | string | No       | Defaults to "Anonymous", max 100 |

**Example:**

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "My First Post", "content": "Hello world!", "author": "Jane"}'
```

**Response (201):**

```json
{
  "success": true,
  "data": {
    "id": 4,
    "title": "My First Post",
    "content": "Hello world!",
    "author": "Jane",
    "createdAt": "2024-01-16T09:00:00.000Z",
    "updatedAt": "2024-01-16T09:00:00.000Z"
  }
}
```

**Error (400):**

```json
{ "success": false, "error": "Title is required and must be a non-empty string." }
```

---

### 4. Update Post

`PUT /api/posts/:id`

**Request Body:** Same fields as Create Post (all required for full update).

**Example:**

```bash
curl -X PUT http://localhost:3000/api/posts/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title", "content": "Updated content", "author": "Jane"}'
```

**Response (200):** Returns the updated post with new `updatedAt` timestamp.

**Errors:** `400` (invalid input) · `404` (post not found)

---

### 5. Delete Post

`DELETE /api/posts/:id`

**Example:**

```bash
curl -X DELETE http://localhost:3000/api/posts/1
```

**Response (204):** No content.

**Error (404):**

```json
{ "success": false, "error": "Post not found" }
```

---

## Status Codes

| Code | Meaning           | When                                |
| ---- | ----------------- | ----------------------------------- |
| 200  | OK                | Successful GET or PUT               |
| 201  | Created           | Successful POST                     |
| 204  | No Content        | Successful DELETE                   |
| 400  | Bad Request       | Validation error or invalid ID      |
| 404  | Not Found         | Post does not exist                 |
| 500  | Server Error      | Unexpected server error             |

## Docker Deployment

Build and run with Docker Compose (recommended for VPS):

```bash
docker compose up -d --build
```

The API will be available at `http://your-server-ip:3000`.

To stop:

```bash
docker compose down
```

Or build and run manually:

```bash
docker build -t blog-api .
docker run -d -p 3000:3000 -v blog-data:/app/data --name blog-api blog-api
```

> The `blog-data` volume ensures your posts persist across container restarts.

## Future Improvements

- Add Swagger/OpenAPI documentation
- Add rate limiting and CORS
- Add logging with Morgan
