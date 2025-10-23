"use strict";

var _express = _interopRequireDefault(require("express"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var app = (0, _express["default"])();
var API_BASE = process.env.API_BASE || 'http://localhost:3000';
app.get('/config.js', function (req, res) {
  res.type('application/javascript').send("window.API_BASE=\"".concat(API_BASE, "\";"));
});
app.use(_express["default"]["static"]('public'));
var PORT = process.env.PORT || 8080;
app.listen(PORT, function () {
  return console.log("Frontend running on port ".concat(PORT));
});
//# sourceMappingURL=server.dev.js.map
