let tasks = [];
let nextId = 1;

export const listTasks = () => tasks;

export const getTask = (id) => tasks.find(t => t.id === id);

export const createTask = ({ title, description = '', status = 'pending' }) => {
  const now = new Date().toISOString();
  const task = { id: nextId++, title, description, status, createdAt: now, updatedAt: now };
  tasks.push(task);
  return task;
};

export const updateTask = (id, updates) => {
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return null;
  const now = new Date().toISOString();
  tasks[idx] = { ...tasks[idx], ...updates, updatedAt: now };
  return tasks[idx];
};

export const deleteTask = (id) => {
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return false;
  tasks.splice(idx, 1);
  return true;
};