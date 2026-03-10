import { Request, Response } from 'express';
import * as postModel from '../models/postModel';
import { Post } from '../types';

export const getAllPosts = (req: Request, res: Response) => {
    try {
        let posts: Post[] = postModel.getAllPosts();
        
        // Optional Bonus: Pagination
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        
        // Optional Bonus: Search
        const search = req.query.search as string;
        if (search) {
            posts = posts.filter(post => 
                post.title.toLowerCase().includes(search.toLowerCase()) ||
                post.content.toLowerCase().includes(search.toLowerCase())
            );
        }
        
        // Optional Bonus: Filter by author
        const author = req.query.author as string;
        if (author) {
            posts = posts.filter(post => 
                post.author.toLowerCase() === author.toLowerCase()
            );
        }

        // Apply pagination after filtering
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        const paginatedPosts = posts.slice(startIndex, endIndex);

        res.status(200).json({ posts: paginatedPosts });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

export const getPostById = (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) {
             res.status(400).json({ error: "Invalid ID format" });
             return;
        }
        
        const post = postModel.getPostById(id);
        
        if (!post) {
             res.status(404).json({ error: "Post not found" });
             return;
        }
        
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

export const createPost = (req: Request, res: Response) => {
    try {
        // Validation is already handled by middleware before reaching here
        const newPost = postModel.createPost(req.body);
        res.status(201).json(newPost);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

export const updatePost = (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) {
             res.status(400).json({ error: "Invalid ID format" });
             return;
        }
        
        const updatedPost = postModel.updatePost(id, req.body);
        
        if (!updatedPost) {
             res.status(404).json({ error: "Post not found" });
             return;
        }
        
        res.status(200).json(updatedPost);
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

export const deletePost = (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) {
             res.status(400).json({ error: "Invalid ID format" });
             return;
        }
        
        const success = postModel.deletePost(id);
        
        if (!success) {
             res.status(404).json({ error: "Post not found" });
             return;
        }
        
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};
