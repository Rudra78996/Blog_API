import { Request, Response } from 'express';
import * as postModel from '../models/postModel';
import { Post } from '../types';

export const getAllPosts = (req: Request, res: Response): void => {
    try {
        let posts: Post[] = postModel.getAllPosts();

        const search = req.query.search as string;
        if (search) {
            posts = posts.filter(post =>
                post.title.toLowerCase().includes(search.toLowerCase()) ||
                post.content.toLowerCase().includes(search.toLowerCase())
            );
        }

        const author = req.query.author as string;
        if (author) {
            posts = posts.filter(post =>
                post.author.toLowerCase() === author.toLowerCase()
            );
        }

        const total = posts.length;
        const page = Math.max(parseInt(req.query.page as string) || 1, 1);
        const limit = Math.max(parseInt(req.query.limit as string) || 10, 1);
        const totalPages = Math.ceil(total / limit) || 1;
        const startIndex = (page - 1) * limit;
        const paginatedPosts = posts.slice(startIndex, startIndex + limit);

        res.status(200).json({
            success: true,
            data: paginatedPosts,
            meta: {
                page,
                limit,
                total,
                totalPages,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: "Internal server error" });
    }
};

export const getPostById = (req: Request, res: Response): void => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ success: false, error: "Invalid ID format" });
            return;
        }

        const post = postModel.getPostById(id);

        if (!post) {
            res.status(404).json({ success: false, error: "Post not found" });
            return;
        }

        res.status(200).json({ success: true, data: post });
    } catch (error) {
        res.status(500).json({ success: false, error: "Internal server error" });
    }
};

export const createPost = (req: Request, res: Response): void => {
    try {
        const newPost = postModel.createPost(req.body);
        res.status(201).json({ success: true, data: newPost });
    } catch (error) {
        res.status(500).json({ success: false, error: "Internal server error" });
    }
};

export const updatePost = (req: Request, res: Response): void => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ success: false, error: "Invalid ID format" });
            return;
        }

        const updatedPost = postModel.updatePost(id, req.body);

        if (!updatedPost) {
            res.status(404).json({ success: false, error: "Post not found" });
            return;
        }

        res.status(200).json({ success: true, data: updatedPost });
    } catch (error) {
        res.status(500).json({ success: false, error: "Internal server error" });
    }
};

export const deletePost = (req: Request, res: Response): void => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            res.status(400).json({ success: false, error: "Invalid ID format" });
            return;
        }

        const deleted = postModel.deletePost(id);

        if (!deleted) {
            res.status(404).json({ success: false, error: "Post not found" });
            return;
        }

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ success: false, error: "Internal server error" });
    }
};
