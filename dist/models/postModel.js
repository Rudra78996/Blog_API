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
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const dataFilePath = path.join(__dirname, '../../data/posts.json');
// Read all posts from JSON file
const readData = () => {
    if (!fs.existsSync(dataFilePath))
        return [];
    const data = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(data);
};
// Write posts array to JSON file
const writeData = (posts) => {
    fs.writeFileSync(dataFilePath, JSON.stringify(posts, null, 2), 'utf8');
};
// Get all posts
const getAllPosts = () => {
    return readData();
};
exports.getAllPosts = getAllPosts;
// Find a post by ID
const getPostById = (id) => {
    const posts = readData();
    return posts.find(p => p.id === id);
};
exports.getPostById = getPostById;
// Create a new post
const createPost = (post) => {
    const posts = readData();
    const newId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
    const now = new Date().toISOString();
    const newPost = {
        id: newId,
        title: post.title,
        content: post.content,
        author: post.author || 'Anonymous',
        createdAt: now,
        updatedAt: now
    };
    posts.push(newPost);
    writeData(posts);
    return newPost;
};
exports.createPost = createPost;
// Update an existing post, returns null if not found
const updatePost = (id, data) => {
    const posts = readData();
    const index = posts.findIndex(p => p.id === id);
    if (index === -1)
        return null;
    const updatedPost = Object.assign(Object.assign(Object.assign({}, posts[index]), data), { id: id, createdAt: posts[index].createdAt, updatedAt: new Date().toISOString() });
    posts[index] = updatedPost;
    writeData(posts);
    return updatedPost;
};
exports.updatePost = updatePost;
// Delete a post by ID, returns true if deleted
const deletePost = (id) => {
    const posts = readData();
    const filtered = posts.filter(p => p.id !== id);
    if (filtered.length === posts.length)
        return false;
    writeData(filtered);
    return true;
};
exports.deletePost = deletePost;
