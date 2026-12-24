// One place that renders the styled 404 page (status 404).
module.exports = function notFound(res, message = "Page not found") {
  return res.status(404).render("404", { title: message, message });
};
