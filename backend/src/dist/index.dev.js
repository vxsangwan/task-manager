"use strict";

var _express = _interopRequireDefault(require("express"));

var _cors = _interopRequireDefault(require("cors"));

var _tasksRoutes = _interopRequireDefault(require("./routes/tasks.routes.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var app = (0, _express["default"])(); // Enable CORS (allow all during development; tighten later)

app.use((0, _cors["default"])({
  origin: '*'
})); // Parse JSON bodies

app.use(_express["default"].json()); // Routes

app.use('/tasks', _tasksRoutes["default"]); // Health check (optional)

app.get('/', function (req, res) {
  return res.json({
    status: 'ok'
  });
});
var PORT = process.env.PORT || 3000;
app.listen(PORT, function () {
  return console.log("API running on port ".concat(PORT));
});
//# sourceMappingURL=index.dev.js.map
