"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePost = exports.updatePost = exports.createPost = exports.getPostById = exports.getAllPosts = void 0;
const postModel = __importStar(require("../models/postModel"));
const getAllPosts = (req, res) => {
    try {
        let posts = postModel.getAllPosts();
        const search = req.query.search;
        if (search) {
            posts = posts.filter(post => post.title.toLowerCase().includes(search.toLowerCase()) ||
                post.content.toLowerCase().includes(search.toLowerCase()));
        }
        const author = req.query.author;
        if (author) {
            posts = posts.filter(post => post.author.toLowerCase() === author.toLowerCase());
        }
        const total = posts.length;
        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limit = Math.max(parseInt(req.query.limit) || 10, 1);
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
    }
    catch (error) {
        res.status(500).json({ success: false, error: "Internal server error" });
    }
};
exports.getAllPosts = getAllPosts;
const getPostById = (req, res) => {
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
    }
    catch (error) {
        res.status(500).json({ success: false, error: "Internal server error" });
    }
};
exports.getPostById = getPostById;
const createPost = (req, res) => {
    try {
        const newPost = postModel.createPost(req.body);
        res.status(201).json({ success: true, data: newPost });
    }
    catch (error) {
        res.status(500).json({ success: false, error: "Internal server error" });
    }
};
exports.createPost = createPost;
const updatePost = (req, res) => {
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
    }
    catch (error) {
        res.status(500).json({ success: false, error: "Internal server error" });
    }
};
exports.updatePost = updatePost;
const deletePost = (req, res) => {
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
    }
    catch (error) {
        res.status(500).json({ success: false, error: "Internal server error" });
    }
};
exports.deletePost = deletePost;
