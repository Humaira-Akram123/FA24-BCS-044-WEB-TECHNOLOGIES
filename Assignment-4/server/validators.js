// Same rules as the frontend (js/checkout.js), re-checked on the server.
const rules = {
  name: /^[A-Za-z][A-Za-z .'-]{1,49}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  phone: /^(?:\+92|0092|0)[\s-]?3\d{2}[\s-]?\d{7}$/,
  address: /^[\w\s.,#/'()-]{10,150}$/,
};

const messages = {
  name: "Enter your full name (letters only, 2-50 characters).",
  email: "Enter a valid email, e.g. name@example.com.",
  phone: "Enter a valid mobile number, e.g. 0300-1234567 or +92 300 1234567.",
  address: "Enter your full delivery address (10-150 characters).",
};

// Returns { field: message } for every field that is missing or invalid.
function validateFields(obj, fields) {
  const errors = {};
  for (const f of fields) {
    const v = obj?.[f];
    if (typeof v !== "string" || !rules[f].test(v.trim())) errors[f] = messages[f];
  }
  return errors;
}

module.exports = { validateFields };
