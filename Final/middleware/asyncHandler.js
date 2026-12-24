// Express 4 doesn't catch errors from async route handlers by itself.
// Wrapping a handler with this sends any failure (e.g. database down) to errorHandler.
module.exports = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
