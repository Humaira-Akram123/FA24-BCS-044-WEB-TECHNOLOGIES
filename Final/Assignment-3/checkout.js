// cart.html — checkout form with regex validation.

const rules = {
  name: {
    re: /^[A-Za-z][A-Za-z .'-]{1,49}$/,
    msg: "Enter your full name (letters only, 2–50 characters).",
  },
  email: {
    re: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    msg: "Enter a valid email, e.g. name@example.com.",
  },
  phone: {
    re: /^(?:\+92|0092|0)[\s-]?3\d{2}[\s-]?\d{7}$/,
    msg: "Enter a valid mobile number, e.g. 0300-1234567 or +92 300 1234567.",
  },
  address: {
    re: /^[\w\s.,#/'()-]{10,150}$/,
    msg: "Enter your full delivery address (10–150 characters).",
  },
};

const form = document.getElementById("checkout-form");

function validateField(input) {
  const rule = rules[input.name];
  const value = input.value.trim();
  const ok = rule.re.test(value);
  input.classList.toggle("is-valid", ok);
  input.classList.toggle("is-invalid", !ok);
  input.parentElement.querySelector(".invalid-feedback").textContent =
    value === "" ? "This field is required." : rule.msg;
  return ok;
}

const fields = [...form.querySelectorAll("input[name], textarea[name]")];

fields.forEach((input) => {
  input.addEventListener("input", () => validateField(input)); // real-time
  input.addEventListener("blur", () => validateField(input));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Validate every field (no short-circuit) so all errors show at once.
  const results = fields.map(validateField);
  if (results.includes(false)) {
    fields[results.indexOf(false)].focus();
    return; // block submission
  }

  const name = form.elements.name.value.trim();
  clearCart();
  document.getElementById("cart-area").hidden = true;
  document.getElementById("success-name").textContent = name;
  document.getElementById("order-success").hidden = false;
});
