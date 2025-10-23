"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _express = require("express");

var _tasks = require("../tasks.js");

var router = (0, _express.Router)(); // List all tasks

router.get('/', function (req, res) {
  return res.json((0, _tasks.listTasks)());
}); // Get one task by id

router.get('/:id', function (req, res) {
  var id = Number(req.params.id);
  var task = (0, _tasks.getTask)(id);
  if (!task) return res.status(404).json({
    error: 'Not found'
  });
  res.json(task);
}); // Create a task

router.post('/', function (req, res) {
  var _req$body = req.body,
      title = _req$body.title,
      description = _req$body.description,
      status = _req$body.status;

  if (!title || typeof title !== 'string') {
    return res.status(400).json({
      error: 'title is required'
    });
  }

  var task = (0, _tasks.createTask)({
    title: title,
    description: description,
    status: status
  });
  res.status(201).json(task);
}); // Full update

router.put('/:id', function (req, res) {
  var id = Number(req.params.id);
  var _req$body2 = req.body,
      title = _req$body2.title,
      description = _req$body2.description,
      status = _req$body2.status;
  if (!title) return res.status(400).json({
    error: 'title is required'
  });
  var updated = (0, _tasks.updateTask)(id, {
    title: title,
    description: description,
    status: status
  });
  if (!updated) return res.status(404).json({
    error: 'Not found'
  });
  res.json(updated);
}); // Partial update

router.patch('/:id', function (req, res) {
  var id = Number(req.params.id);
  var updated = (0, _tasks.updateTask)(id, req.body);
  if (!updated) return res.status(404).json({
    error: 'Not found'
  });
  res.json(updated);
}); // Delete

router["delete"]('/:id', function (req, res) {
  var id = Number(req.params.id);
  var ok = (0, _tasks.deleteTask)(id);
  if (!ok) return res.status(404).json({
    error: 'Not found'
  });
  res.status(204).end();
});
var _default = router;
exports["default"] = _default;
//# sourceMappingURL=tasks.routes.dev.js.map
