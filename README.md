# Blog API

A simple REST API for a blog platform built with Node.js, Express, and TypeScript.

Includes automated tests (Jest + Supertest), a basic frontend, and JSON file-based storage.

## Features
- Full CRUD for blog posts (Create, Read, Update, Delete)
- TypeScript for type safety
- Automated tests with Jest and Supertest
- Basic frontend UI at `http://localhost:3000/`
- Pagination support (`?page=1&limit=10`)
- Search by title or content (`?search=keyword`)
- Filter by author (`?author=name`)
- Input validation with helpful error messages

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- NPM

### Installation

```bash
npm install
```

### Run the server

```bash
npm run dev
```

The server starts at `http://localhost:3000`.

### Run tests

```bash
npm test
```

## API Documentation

Base URL: `http://localhost:3000/api`

### 1. Get All Posts
Retrieve all posts with optional pagination, search, and filtering.

- **URL:** `/posts`
- **Method:** `GET`
- **Query Parameters (Optional):**
  - `page` (number): Page number (default: 1)
  - `limit` (number): Items per page (default: 10)
  - `search` (string): Search string for title or content
  - `author` (string): Filter by exact author name
- **Success Response (200 OK):**
  ```json
  {
      "success": true,
      "data": [
          {
              "id": 1,
              "title": "My Post",
              "content": "Post content...",
              "author": "Author Name",
              "createdAt": "2023-10-01T10:00:00Z",
              "updatedAt": "2023-10-01T10:00:00Z"
          }
      ],
      "meta": {
          "page": 1,
          "limit": 10,
          "total": 1,
          "totalPages": 1,
          "hasNextPage": false,
          "hasPrevPage": false
      }
  }
  ```

### 2. Get Single Post
Retrieve a specific post by its ID.

- **URL:** `/posts/:id`
- **Method:** `GET`
- **Success Response (200 OK):** Returns the post object.
- **Error Response (404 Not Found):**
  ```json
  { "success": false, "error": "Post not found" }
  ```

### 3. Create Post
Create a new blog post.

- **URL:** `/posts`
- **Method:** `POST`
- **Content-Type:** `application/json`
- **Body:**
  ```json
  {
      "title": "Required String",
      "content": "Required String",
      "author": "Optional String (defaults to Anonymous)"
  }
  ```
- **Success Response (201 Created):** Returns the created post object with generated `id`, `createdAt`, and `updatedAt`.
- **Error Responses (400 Bad Request):**
  ```json
  { "success": false, "error": "Title is required and must be a non-empty string." }
  ```

### 4. Update Post
Update an existing post entirely.

- **URL:** `/posts/:id`
- **Method:** `PUT`
- **Content-Type:** `application/json`
- **Body:**
  ```json
  {
      "title": "Updated Title",
      "content": "Updated Content",
      "author": "Updated Author"
  }
  ```
- **Success Response (200 OK):** Returns the updated post object with modified `updatedAt`.
- **Error Responses:** 
  - `400 Bad Request` (Invalid input)
  - `404 Not Found` (Post does not exist)

### 5. Delete Post
Delete a post by its ID.

- **URL:** `/posts/:id`
- **Method:** `DELETE`
- **Success Response (204 No Content):** Empty body
- **Error Response (404 Not Found):**
  ```json
  { "success": false, "error": "Post not found" }
  ```

## Evaluation Rubric
- **Functionality (40%):** All 5 endpoints implemented and tested.
- **Code Quality (25%):** Clean file structure (routes, controllers, models, utils).
- **API Design (20%):** Correct HTTP methods and status codes (200, 201, 204, 400, 404, 500).
- **Communication (15%):** README with setup instructions and API docs.

## Time Spent
~ 1.5 Hours

## Future Improvements
- Use a real database (PostgreSQL or MongoDB)
- Add user authentication (JWT)
- Use a validation library like Zod
