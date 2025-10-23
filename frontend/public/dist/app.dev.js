"use strict";

var api = window.API_BASE;
var listEl = document.getElementById('tasks');
var form = document.getElementById('create-form');
var progressBar = document.getElementById('progress-bar');
var progressText = document.getElementById('progress-text');
var filterButtons = document.querySelectorAll('.filter-bar button');
var currentFilter = 'all';
var allTasks = []; // Render tasks with filters and progress bar

var renderTasks = function renderTasks(tasks) {
  listEl.innerHTML = '';
  var filtered = tasks;

  if (currentFilter === 'pending') {
    filtered = tasks.filter(function (t) {
      return t.status !== 'done';
    });
  } else if (currentFilter === 'done') {
    filtered = tasks.filter(function (t) {
      return t.status === 'done';
    });
  }

  filtered.forEach(function (t) {
    var li = document.createElement('li'); // Task info

    var info = document.createElement('div');
    info.className = 'task-info';
    var title = document.createElement('div');
    title.className = 'task-title';
    title.textContent = t.title;

    if (t.status === 'done') {
      title.style.textDecoration = 'line-through';
      title.style.color = '#888';
    }

    var desc = document.createElement('div');
    desc.textContent = t.description || '';
    var status = document.createElement('span');
    status.className = 'task-status';
    status.textContent = t.status === 'done' ? '✅ Done' : '⏳ Pending';
    status.style.color = t.status === 'done' ? '#27ae60' : '#e67e22';
    info.appendChild(title);
    info.appendChild(desc);
    info.appendChild(status); // Actions

    var actions = document.createElement('div');
    actions.className = 'actions';
    var delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'delete';
    delBtn.dataset.id = t.id;
    var doneBtn = document.createElement('button');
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
  }); // Update progress bar (based on all tasks, not just filtered)

  var total = tasks.length;
  var completed = tasks.filter(function (t) {
    return t.status === 'done';
  }).length;
  var percent = total > 0 ? completed / total * 100 : 0;
  progressBar.style.width = "".concat(percent, "%");
  progressText.textContent = "".concat(completed, " / ").concat(total, " tasks done");
}; // Fetch tasks from backend


var fetchTasks = function fetchTasks() {
  var res;
  return regeneratorRuntime.async(function fetchTasks$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.next = 2;
          return regeneratorRuntime.awrap(fetch("".concat(api, "/tasks")));

        case 2:
          res = _context.sent;
          _context.next = 5;
          return regeneratorRuntime.awrap(res.json());

        case 5:
          allTasks = _context.sent;
          renderTasks(allTasks);

        case 7:
        case "end":
          return _context.stop();
      }
    }
  });
}; // Handle form submission


form.addEventListener('submit', function _callee(e) {
  var title, description;
  return regeneratorRuntime.async(function _callee$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          e.preventDefault();
          title = document.getElementById('title').value.trim();
          description = document.getElementById('description').value.trim();

          if (title) {
            _context2.next = 5;
            break;
          }

          return _context2.abrupt("return");

        case 5:
          _context2.next = 7;
          return regeneratorRuntime.awrap(fetch("".concat(api, "/tasks"), {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              title: title,
              description: description
            })
          }));

        case 7:
          form.reset();
          fetchTasks();

        case 9:
        case "end":
          return _context2.stop();
      }
    }
  });
}); // Handle task actions

listEl.addEventListener('click', function _callee2(e) {
  var id;
  return regeneratorRuntime.async(function _callee2$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          id = e.target.dataset.id;

          if (id) {
            _context3.next = 3;
            break;
          }

          return _context3.abrupt("return");

        case 3:
          if (!e.target.classList.contains('delete')) {
            _context3.next = 8;
            break;
          }

          _context3.next = 6;
          return regeneratorRuntime.awrap(fetch("".concat(api, "/tasks/").concat(id), {
            method: 'DELETE'
          }));

        case 6:
          _context3.next = 11;
          break;

        case 8:
          if (!e.target.classList.contains('done')) {
            _context3.next = 11;
            break;
          }

          _context3.next = 11;
          return regeneratorRuntime.awrap(fetch("".concat(api, "/tasks/").concat(id), {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              status: 'done'
            })
          }));

        case 11:
          fetchTasks();

        case 12:
        case "end":
          return _context3.stop();
      }
    }
  });
}); // Handle filter buttons

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterButtons.forEach(function (b) {
      return b.classList.remove('active');
    });
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks(allTasks);
  });
}); // Initial load

fetchTasks();
//# sourceMappingURL=app.dev.js.map
