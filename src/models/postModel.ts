import * as fs from 'fs';
import * as path from 'path';
import { Post } from '../types';

const dataFilePath = path.join(__dirname, '../../data/posts.json');

const readData = (): Post[] => {
    if (!fs.existsSync(dataFilePath)) {
        return [];
    }
    const data = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(data);
};

const writeData = (data: Post[]): void => {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
};

export const getAllPosts = (): Post[] => {
    return readData();
};

export const getPostById = (id: number): Post | undefined => {
    const posts = readData();
    return posts.find((p) => p.id === id);
};

export const createPost = (post: Partial<Post>): Post => {
    const posts = readData();
    const newId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
    const now = new Date().toISOString();
    
    const newPost: Post = {
        id: newId,
        title: post.title as string,
        content: post.content as string,
        author: post.author || "Anonymous",
        createdAt: now,
        updatedAt: now
    };
    
    posts.push(newPost);
    writeData(posts);
    return newPost;
};

export const updatePost = (id: number, updatedData: Partial<Post>): Post | null => {
    const posts = readData();
    const index = posts.findIndex((p) => p.id === id);
    
    if (index === -1) return null;
    
    const now = new Date().toISOString();
    const updatedPost: Post = {
        ...posts[index],
        ...updatedData,
        id: id, // Ensure ID cannot be changed
        createdAt: posts[index].createdAt, // Ensure original creation date is kept
        updatedAt: now
    };
    
    posts[index] = updatedPost;
    writeData(posts);
    return updatedPost;
};

export const deletePost = (id: number): boolean => {
    const posts = readData();
    const initialLength = posts.length;
    const filteredPosts = posts.filter((p) => p.id !== id);
    
    if (filteredPosts.length === initialLength) return false;
    
    writeData(filteredPosts);
    return true;
};
