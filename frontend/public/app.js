const api = window.API_BASE;

const listEl = document.getElementById('tasks');
const form = document.getElementById('create-form');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const filterButtons = document.querySelectorAll('.filter-bar button');

let currentFilter = 'all';
let allTasks = [];

// Render tasks with filters and progress bar
const renderTasks = tasks => {
  listEl.innerHTML = '';

  let filtered = tasks;
  if (currentFilter === 'pending') {
    filtered = tasks.filter(t => t.status !== 'done');
  } else if (currentFilter === 'done') {
    filtered = tasks.filter(t => t.status === 'done');
  }

  filtered.forEach(t => {
    const li = document.createElement('li');

    // Task info
    const info = document.createElement('div');
    info.className = 'task-info';

    const title = document.createElement('div');
    title.className = 'task-title';
    title.textContent = t.title;

    if (t.status === 'done') {
      title.style.textDecoration = 'line-through';
      title.style.color = '#888';
    }

    const desc = document.createElement('div');
    desc.textContent = t.description || '';

    const status = document.createElement('span');
    status.className = 'task-status';
    status.textContent = t.status === 'done' ? '✅ Done' : '⏳ Pending';
    status.style.color = t.status === 'done' ? '#27ae60' : '#e67e22';

    info.appendChild(title);
    info.appendChild(desc);
    info.appendChild(status);

    // Actions
    const actions = document.createElement('div');
    actions.className = 'actions';

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'delete';
    delBtn.dataset.id = t.id;

    const doneBtn = document.createElement('button');
    doneBtn.textContent = 'Mark Done';
    doneBtn.className = 'done';
    doneBtn.dataset.id = t.id;

    actions.appendChild(delBtn);
    if (t.status !== 'done') {
      actions.appendChild(doneBtn);
    }

    li.appendChild(info);
    li.appendChild(actions);
    listEl.appendChild(li);
  });

  // Update progress bar (based on all tasks, not just filtered)
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'done').length;
  const percent = total > 0 ? (completed / total) * 100 : 0;
  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${completed} / ${total} tasks done`;
};

// Fetch tasks from backend
const fetchTasks = async () => {
  const res = await fetch(`${api}/tasks`);
  allTasks = await res.json();
  renderTasks(allTasks);
};

// Handle form submission
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();
  if (!title) return;
  await fetch(`${api}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description })
  });
  form.reset();
  fetchTasks();
});

// Handle task actions
listEl.addEventListener('click', async (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  if (e.target.classList.contains('delete')) {
    await fetch(`${api}/tasks/${id}`, { method: 'DELETE' });
  } else if (e.target.classList.contains('done')) {
    await fetch(`${api}/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'done' })
    });
  }
  fetchTasks();
});

// Handle filter buttons
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks(allTasks);
  });
});

// Initial load
fetchTasks();