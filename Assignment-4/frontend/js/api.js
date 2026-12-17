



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
 
  }
  return { ok: res.ok, status: res.status, data };
}


function errorText(data, fallback = "Something went wrong.") {
  if (data?.details) return Object.values(data.details).join(" ");
  return data?.error || fallback;
}
