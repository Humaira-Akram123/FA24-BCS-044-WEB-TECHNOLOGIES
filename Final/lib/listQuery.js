// Helpers for the home page query string: ?q=...&category=...&sort=...&page=...
// Kept free of Express/Mongoose so they are easy to test.

const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: 1 },
};

// Make characters like ( [ * . harmless inside a RegExp, so searching "(" cannot crash.
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Only accept plain strings (a query like ?q[$ne]=x arrives as an object).
function cleanString(value) {
  return typeof value === "string" ? value.trim().slice(0, 100) : "";
}

function parseListQuery(query) {
  const q = cleanString(query.q);
  const category = cleanString(query.category);
  const sort =
    typeof query.sort === "string" && Object.prototype.hasOwnProperty.call(SORTS, query.sort)
      ? query.sort
      : "newest";
  return { q, category, sort };
}

function buildFilter({ q, category }) {
  const filter = {};
  if (q) filter.name = { $regex: escapeRegex(q), $options: "i" };
  if (category) filter.category = category;
  return filter;
}

// 0, negative, "abc" -> 1.  Beyond the last page -> last page.
function clampPage(raw, totalPages) {
  const n = Number.parseInt(raw, 10);
  if (!Number.isInteger(n) || n < 1) return 1;
  return Math.min(n, totalPages);
}

// Link to another page that keeps the current q, category and sort.
function pageUrl({ q, category, sort }, page) {
  const sp = new URLSearchParams();
  if (q) sp.set("q", q);
  if (category) sp.set("category", category);
  sp.set("sort", sort);
  sp.set("page", String(page));
  return `/?${sp.toString()}#products`;
}

module.exports = { SORTS, escapeRegex, parseListQuery, buildFilter, clampPage, pageUrl };
