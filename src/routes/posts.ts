import express from 'express';
export const router = express.Router();
import * as postController from '../controllers/postController';
import { validatePostData } from '../utils/validation';

// Post Routes
router.get('/posts', postController.getAllPosts);
router.get('/posts/:id', postController.getPostById);

// Create and Update use the validation middleware
router.post('/posts', validatePostData, postController.createPost);
router.put('/posts/:id', validatePostData, postController.updatePost);

router.delete('/posts/:id', postController.deletePost);
