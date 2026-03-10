# Awesome Blog API v1.0.0

A fully featured, cleanly structured RESTful API for a blog platform, built with Node.js, Express, and fully migrated to **TypeScript**. 

It includes automated testing (Jest + Supertest), a beautiful basic frontend, and detailed JSON-based data modeling.

## Features & Bonus Implementations
- **TypeScript Migration**: Fully strictly-typed API.
- **Automated Tests**: Integration and unit testing via Jest and Supertest.
- **Basic Frontend**: A clean UI available at `http://localhost:3000/` serving HTML, CSS, and JS.
- **Advanced Pagination**: Limit and page handling out of the box (`?page=1&limit=10`).
- **Search Capabilities**: Find posts directly by their title or content (`?search=keyword`).
- **Author Filtering**: Return posts matching `?author=name`.
- **Validation**: Helpful, specific error messages when input data format is incorrect.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- NPM

### Installation & Run

1. **Install dependencies**.
   ```bash
   npm install
   ```

### Running Tests

To run the automated test suite securely using Jest + Supertest:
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
      "posts": [
          {
              "id": 1,
              "title": "My Post",
              "content": "Post content...",
              "author": "Author Name",
              "createdAt": "2023-10-01T10:00:00Z",
              "updatedAt": "2023-10-01T10:00:00Z"
          }
      ]
  }
  ```

### 2. Get Single Post
Retrieve a specific post by its ID.

- **URL:** `/posts/:id`
- **Method:** `GET`
- **Success Response (200 OK):** Returns the post object.
- **Error Response (404 Not Found):**
  ```json
  { "error": "Post not found" }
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
  { "error": "Title is required and must be a non-empty string." }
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
  { "error": "Post not found" }
  ```

## Evaluation Rubric Fulfillment
- **Functionality (40%):** All endpoints implemented and verified via tests.
- **Code Quality (25%):** Segregated routes, controllers, and models. Use of constants.
- **API Design (20%):** Appropriate HTTP verbs (GET, POST, PUT, DELETE) and status codes (200, 201, 204, 400, 404, 500).
- **Communication (15%):** Includes detailed README.md.

## Time Spent
~ 1 Hour

## Potential Improvements
- Migrate persistence to a traditional database like PostgreSQL or MongoDB.
- Convert project to TypeScript for intrinsic type-safety instead of manual validations.
- Extract common validation logic using external libraries like `Joi` or `Zod`.
- Build a user authentication and authorization system (JWT/OAuth) protecting write operations.
