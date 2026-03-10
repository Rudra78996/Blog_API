import express from 'express';
import path from 'path';
import { router as postRoutes } from './routes/posts';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Health check
app.get('/', (_req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
});

// Routes
app.use('/api', postRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
