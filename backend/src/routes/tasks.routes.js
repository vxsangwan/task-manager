import { Router } from 'express';
import { listTasks, getTask, createTask, updateTask, deleteTask } from '../tasks.js';

const router = Router();

// List all tasks
router.get('/', (req, res) => res.json(listTasks()));

// Get one task by id
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = getTask(id);
  if (!task) return res.status(404).json({ error: 'Not found' });
  res.json(task);
});

// Create a task
router.post('/', (req, res) => {
  const { title, description, status } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title is required' });
  }
  const task = createTask({ title, description, status });
  res.status(201).json(task);
});

// Full update
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const { title, description, status } = req.body;
  if (!title) return res.status(400).json({ error: 'title is required' });
  const updated = updateTask(id, { title, description, status });
  if (!updated) return res.status(404).json({ error: 'Not found' });
  res.json(updated);
});

// Partial update
router.patch('/:id', (req, res) => {
  const id = Number(req.params.id);
  const updated = updateTask(id, req.body);
  if (!updated) return res.status(404).json({ error: 'Not found' });
  res.json(updated);
});

// Delete
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const ok = deleteTask(id);
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.status(204).end();
});

export default router;