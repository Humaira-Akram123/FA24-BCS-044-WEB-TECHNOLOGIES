// Shared: talk to the backend with fetch.


// api("/api/orders", { method: "POST", body: {...} })
// Always resolves to { ok, status, data } for HTTP errors; throws only on network failure.
async function api(path, { method = "GET", body } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const res = await fetch(path, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* response had no JSON body */
  }
  return { ok: res.ok, status: res.status, data };
}

// Turn a server error body into one readable sentence.
function errorText(data, fallback = "Something went wrong.") {
  if (data?.details) return Object.values(data.details).join(" ");
  return data?.error || fallback;
}
