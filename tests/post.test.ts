import request from 'supertest';
import express from 'express';
import { router as postRoutes } from '../src/routes/posts';
import * as fs from 'fs';
import * as path from 'path';

// Setup Mock App for testing
const app = express();
app.use(express.json());
app.use('/api', postRoutes);

// Define test data path
const dataFilePath = path.join(__dirname, '../data/posts.json');
const testData = [
  { id: 1, title: 'First Post', content: 'Test Content 1', author: 'Author 1', createdAt: '2023-01-01T00:00:00.000Z', updatedAt: '2023-01-01T00:00:00.000Z' },
  { id: 2, title: 'Second Post', content: 'Test Content 2', author: 'Author 2', createdAt: '2023-01-02T00:00:00.000Z', updatedAt: '2023-01-02T00:00:00.000Z' }
];

beforeEach(() => {
  // Reset test data before each test
  fs.writeFileSync(dataFilePath, JSON.stringify(testData, null, 2));
});

afterAll(() => {
  // Clean up
  if (fs.existsSync(dataFilePath)) {
    fs.unlinkSync(dataFilePath);
  }
});

describe('Blog API Endpoints', () => {
  
  describe('GET /api/posts', () => {
    it('should return all posts', async () => {
      const res = await request(app).get('/api/posts');
      expect(res.status).toBe(200);
      expect(res.body.posts).toHaveLength(2);
      expect(res.body.posts[0].title).toBe('First Post');
    });

    it('should handle pagination', async () => {
      const res = await request(app).get('/api/posts?page=1&limit=1');
      expect(res.status).toBe(200);
      expect(res.body.posts).toHaveLength(1);
      expect(res.body.posts[0].id).toBe(1);
    });

    it('should filter by author', async () => {
      const res = await request(app).get('/api/posts?author=Author 2');
      expect(res.status).toBe(200);
      expect(res.body.posts).toHaveLength(1);
      expect(res.body.posts[0].author).toBe('Author 2');
    });

    it('should search by title', async () => {
      const res = await request(app).get('/api/posts?search=First');
      expect(res.status).toBe(200);
      expect(res.body.posts).toHaveLength(1);
      expect(res.body.posts[0].title).toBe('First Post');
    });
  });

  describe('GET /api/posts/:id', () => {
    it('should return a specific post by ID', async () => {
      const res = await request(app).get('/api/posts/1');
      expect(res.status).toBe(200);
      expect(res.body.id).toBe(1);
    });

    it('should return 404 for non-existent post', async () => {
      const res = await request(app).get('/api/posts/999');
      expect(res.status).toBe(404);
    });

    it('should return 400 for invalid ID format', async () => {
      const res = await request(app).get('/api/posts/invalid');
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/posts', () => {
    it('should create a new post', async () => {
      const newPost = { title: 'New Post', content: 'New Content', author: 'New Author' };
      const res = await request(app).post('/api/posts').send(newPost);
      
      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body.title).toBe(newPost.title);
    });

    it('should return 400 if title is missing', async () => {
      const newPost = { content: 'New Content' };
      const res = await request(app).post('/api/posts').send(newPost);
      
      expect(res.status).toBe(400);
      expect(res.body.error).toContain('Title is required');
    });

    it('should return 400 if content is missing', async () => {
      const newPost = { title: 'New Post' };
      const res = await request(app).post('/api/posts').send(newPost);
      
      expect(res.status).toBe(400);
      expect(res.body.error).toContain('Content is required');
    });
  });

  describe('PUT /api/posts/:id', () => {
    it('should update an existing post', async () => {
      const updatedData = { title: 'Updated Title', content: 'Updated Content' };
      const res = await request(app).put('/api/posts/1').send(updatedData);
      
      expect(res.status).toBe(200);
      expect(res.body.title).toBe(updatedData.title);
      expect(res.body.content).toBe(updatedData.content);
      expect(res.body.id).toBe(1); // ID should remain same
    });

    it('should return 404 for non-existent post', async () => {
      const res = await request(app).put('/api/posts/999').send({ title: 'Test', content: 'Test' });
      expect(res.status).toBe(404);
    });
  });

  describe('DELETE /api/posts/:id', () => {
    it('should delete a post', async () => {
      const res = await request(app).delete('/api/posts/1');
      expect(res.status).toBe(204);
      
      // Verify deletion
      const getRes = await request(app).get('/api/posts/1');
      expect(getRes.status).toBe(404);
    });

    it('should return 404 for non-existent post', async () => {
      const res = await request(app).delete('/api/posts/999');
      expect(res.status).toBe(404);
    });
  });

});
