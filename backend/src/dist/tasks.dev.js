"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.deleteTask = exports.updateTask = exports.createTask = exports.getTask = exports.listTasks = void 0;

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(source, true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(source).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

var tasks = [];
var nextId = 1;

var listTasks = function listTasks() {
  return tasks;
};

exports.listTasks = listTasks;

var getTask = function getTask(id) {
  return tasks.find(function (t) {
    return t.id === id;
  });
};

exports.getTask = getTask;

var createTask = function createTask(_ref) {
  var title = _ref.title,
      _ref$description = _ref.description,
      description = _ref$description === void 0 ? '' : _ref$description,
      _ref$status = _ref.status,
      status = _ref$status === void 0 ? 'pending' : _ref$status;
  var now = new Date().toISOString();
  var task = {
    id: nextId++,
    title: title,
    description: description,
    status: status,
    createdAt: now,
    updatedAt: now
  };
  tasks.push(task);
  return task;
};

exports.createTask = createTask;

var updateTask = function updateTask(id, updates) {
  var idx = tasks.findIndex(function (t) {
    return t.id === id;
  });
  if (idx === -1) return null;
  var now = new Date().toISOString();
  tasks[idx] = _objectSpread({}, tasks[idx], {}, updates, {
    updatedAt: now
  });
  return tasks[idx];
};

exports.updateTask = updateTask;

var deleteTask = function deleteTask(id) {
  var idx = tasks.findIndex(function (t) {
    return t.id === id;
  });
  if (idx === -1) return false;
  tasks.splice(idx, 1);
  return true;
};

exports.deleteTask = deleteTask;
//# sourceMappingURL=tasks.dev.js.map
