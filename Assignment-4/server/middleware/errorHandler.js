// Last middleware: turns any thrown error into a JSON response.
module.exports = function errorHandler(err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body is not valid JSON." });
  }
  console.error(err);
  res.status(err.status || 500).json({ error: err.status ? err.message : "Internal server error." });
};
