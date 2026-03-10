import express from 'express';
import * as postController from '../controllers/postController';
import { validatePostData } from '../utils/validation';

export const router = express.Router();

// GET routes
router.get('/posts', postController.getAllPosts);
router.get('/posts/:id', postController.getPostById);

// POST and PUT use validation middleware
router.post('/posts', validatePostData, postController.createPost);
router.put('/posts/:id', validatePostData, postController.updatePost);

// DELETE route
router.delete('/posts/:id', postController.deletePost);
