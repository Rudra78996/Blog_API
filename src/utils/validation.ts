import { Request, Response, NextFunction } from 'express';

export const validatePostData = (req: Request, res: Response, next: NextFunction) => {
    const { title, content } = req.body;
    
    if (!title || typeof title !== 'string' || title.trim() === '') {
        res.status(400).json({ error: "Title is required and must be a non-empty string." });
        return;
    }
    
    if (!content || typeof content !== 'string' || content.trim() === '') {
        res.status(400).json({ error: "Content is required and must be a non-empty string." });
        return;
    }
    
    // Pass validation to the next middleware/controller
    next();
};
