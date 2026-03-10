"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validatePostData = void 0;
const validatePostData = (req, res, next) => {
    const { title, content, author } = req.body;
    if (!title || typeof title !== 'string' || title.trim() === '') {
        res.status(400).json({ success: false, error: "Title is required and must be a non-empty string." });
        return;
    }
    if (title.length > 200) {
        res.status(400).json({ success: false, error: "Title must not exceed 200 characters." });
        return;
    }
    if (!content || typeof content !== 'string' || content.trim() === '') {
        res.status(400).json({ success: false, error: "Content is required and must be a non-empty string." });
        return;
    }
    if (content.length > 10000) {
        res.status(400).json({ success: false, error: "Content must not exceed 10000 characters." });
        return;
    }
    if (author !== undefined && (typeof author !== 'string' || author.trim() === '')) {
        res.status(400).json({ success: false, error: "Author, if provided, must be a non-empty string." });
        return;
    }
    if (author && author.length > 100) {
        res.status(400).json({ success: false, error: "Author must not exceed 100 characters." });
        return;
    }
    next();
};
exports.validatePostData = validatePostData;
