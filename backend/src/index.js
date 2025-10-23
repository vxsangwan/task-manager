import express from 'express';
import cors from 'cors';
import tasksRouter from './routes/tasks.routes.js';

const app = express();

// Enable CORS (allow all during development; tighten later)
app.use(cors({ origin: '*' }));

// Parse JSON bodies
app.use(express.json());

// Routes
app.use('/tasks', tasksRouter);

// Health check (optional)
app.get('/', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));