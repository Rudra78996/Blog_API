import request from 'supertest';
import express from 'express';
import { router as postRoutes } from '../src/routes/posts';
import * as fs from 'fs';
import * as path from 'path';

const app = express();
app.use(express.json());
app.use('/api', postRoutes);

const dataFilePath = path.join(__dirname, '../data/posts.json');
const testData = [
    { id: 1, title: 'First Post', content: 'Test Content 1', author: 'Author 1', createdAt: '2023-01-01T00:00:00.000Z', updatedAt: '2023-01-01T00:00:00.000Z' },
    { id: 2, title: 'Second Post', content: 'Test Content 2', author: 'Author 2', createdAt: '2023-01-02T00:00:00.000Z', updatedAt: '2023-01-02T00:00:00.000Z' },
];

let originalData: string | null = null;

beforeAll(() => {
    if (fs.existsSync(dataFilePath)) {
        originalData = fs.readFileSync(dataFilePath, 'utf8');
    }
});

beforeEach(() => {
    fs.writeFileSync(dataFilePath, JSON.stringify(testData, null, 2));
});

afterAll(() => {
    if (originalData !== null) {
        fs.writeFileSync(dataFilePath, originalData);
    } else if (fs.existsSync(dataFilePath)) {
        fs.unlinkSync(dataFilePath);
    }
});

describe('Blog API Endpoints', () => {

    describe('GET /api/posts', () => {
        it('should return all posts', async () => {
            const res = await request(app).get('/api/posts');
            expect(res.status).toBe(200);
            expect(res.body.success).toBe(true);
            expect(res.body.data).toHaveLength(2);
            expect(res.body.data[0].title).toBe('First Post');
        });

        it('should paginate results', async () => {
            const res = await request(app).get('/api/posts?page=1&limit=1');
            expect(res.status).toBe(200);
            expect(res.body.data).toHaveLength(1);
            expect(res.body.meta.page).toBe(1);
            expect(res.body.meta.total).toBe(2);
            expect(res.body.meta.totalPages).toBe(2);
            expect(res.body.meta.hasNextPage).toBe(true);
            expect(res.body.meta.hasPrevPage).toBe(false);
        });

        it('should filter by author', async () => {
            const res = await request(app).get('/api/posts?author=author 2');
            expect(res.status).toBe(200);
            expect(res.body.data).toHaveLength(1);
            expect(res.body.data[0].author).toBe('Author 2');
        });

        it('should search by title or content', async () => {
            const res = await request(app).get('/api/posts?search=First');
            expect(res.status).toBe(200);
            expect(res.body.data).toHaveLength(1);
            expect(res.body.data[0].title).toBe('First Post');
        });
    });

    describe('GET /api/posts/:id', () => {
        it('should return a post by ID', async () => {
            const res = await request(app).get('/api/posts/1');
            expect(res.status).toBe(200);
            expect(res.body.success).toBe(true);
            expect(res.body.data.id).toBe(1);
        });

        it('should return 404 if post does not exist', async () => {
            const res = await request(app).get('/api/posts/999');
            expect(res.status).toBe(404);
            expect(res.body.success).toBe(false);
        });

        it('should return 400 for invalid ID', async () => {
            const res = await request(app).get('/api/posts/invalid');
            expect(res.status).toBe(400);
            expect(res.body.success).toBe(false);
        });
    });

    describe('POST /api/posts', () => {
        it('should create a new post', async () => {
            const newPost = { title: 'New Post', content: 'New Content', author: 'New Author' };
            const res = await request(app).post('/api/posts').send(newPost);

            expect(res.status).toBe(201);
            expect(res.body.success).toBe(true);
            expect(res.body.data).toHaveProperty('id');
            expect(res.body.data.title).toBe('New Post');
        });

        it('should default author to Anonymous', async () => {
            const res = await request(app).post('/api/posts').send({ title: 'T', content: 'C' });
            expect(res.status).toBe(201);
            expect(res.body.data.author).toBe('Anonymous');
        });

        it('should return 400 if title is missing', async () => {
            const res = await request(app).post('/api/posts').send({ content: 'C' });
            expect(res.status).toBe(400);
            expect(res.body.error).toContain('Title is required');
        });

        it('should return 400 if content is missing', async () => {
            const res = await request(app).post('/api/posts').send({ title: 'T' });
            expect(res.status).toBe(400);
            expect(res.body.error).toContain('Content is required');
        });
    });

    describe('PUT /api/posts/:id', () => {
        it('should update an existing post', async () => {
            const res = await request(app).put('/api/posts/1').send({ title: 'Updated', content: 'Updated Content' });

            expect(res.status).toBe(200);
            expect(res.body.success).toBe(true);
            expect(res.body.data.title).toBe('Updated');
            expect(res.body.data.id).toBe(1);
        });

        it('should return 404 if post does not exist', async () => {
            const res = await request(app).put('/api/posts/999').send({ title: 'T', content: 'C' });
            expect(res.status).toBe(404);
            expect(res.body.success).toBe(false);
        });

        it('should return 400 for invalid ID', async () => {
            const res = await request(app).put('/api/posts/abc').send({ title: 'T', content: 'C' });
            expect(res.status).toBe(400);
        });
    });

    describe('DELETE /api/posts/:id', () => {
        it('should delete a post', async () => {
            const res = await request(app).delete('/api/posts/1');
            expect(res.status).toBe(204);

            const check = await request(app).get('/api/posts/1');
            expect(check.status).toBe(404);
        });

        it('should return 404 if post does not exist', async () => {
            const res = await request(app).delete('/api/posts/999');
            expect(res.status).toBe(404);
            expect(res.body.success).toBe(false);
        });
    });
});
