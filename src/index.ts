import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../../public')));

import { router as postRoutes } from './routes/posts';

// Setup API routes
app.use('/api', postRoutes);

// Basic error handler for invalid JSON
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && (err as any).status === 400 && 'body' in err) {
        res.status(400).json({ error: "Invalid JSON format" });
    } else {
        next();
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
