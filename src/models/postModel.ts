import * as fs from 'fs';
import * as path from 'path';
import { Post } from '../types';

const dataFilePath = path.join(__dirname, '../../data/posts.json');

// Read all posts from JSON file
const readData = (): Post[] => {
    if (!fs.existsSync(dataFilePath)) return [];
    const data = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(data);
};

// Write posts array to JSON file
const writeData = (posts: Post[]): void => {
    fs.writeFileSync(dataFilePath, JSON.stringify(posts, null, 2), 'utf8');
};

// Get all posts
export const getAllPosts = (): Post[] => {
    return readData();
};

// Find a post by ID
export const getPostById = (id: number): Post | undefined => {
    const posts = readData();
    return posts.find(p => p.id === id);
};

// Create a new post
export const createPost = (post: Partial<Post>): Post => {
    const posts = readData();
    const newId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
    const now = new Date().toISOString();

    const newPost: Post = {
        id: newId,
        title: post.title as string,
        content: post.content as string,
        author: post.author || 'Anonymous',
        createdAt: now,
        updatedAt: now
    };

    posts.push(newPost);
    writeData(posts);
    return newPost;
};

// Update an existing post, returns null if not found
export const updatePost = (id: number, data: Partial<Post>): Post | null => {
    const posts = readData();
    const index = posts.findIndex(p => p.id === id);
    if (index === -1) return null;

    const updatedPost: Post = {
        ...posts[index],
        ...data,
        id: id,                            // ID cannot be changed
        createdAt: posts[index].createdAt,  // Keep original creation date
        updatedAt: new Date().toISOString()
    };

    posts[index] = updatedPost;
    writeData(posts);
    return updatedPost;
};

// Delete a post by ID, returns true if deleted
export const deletePost = (id: number): boolean => {
    const posts = readData();
    const filtered = posts.filter(p => p.id !== id);

    if (filtered.length === posts.length) return false;

    writeData(filtered);
    return true;
};
