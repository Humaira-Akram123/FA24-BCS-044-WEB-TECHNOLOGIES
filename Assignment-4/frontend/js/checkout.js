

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
const messageBox = document.getElementById("checkout-message");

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

function showMessage(text, link) {
  messageBox.textContent = text + " ";
  if (link) {
    const a = document.createElement("a");
    a.href = link.href;
    a.textContent = link.label;
    messageBox.appendChild(a);
  }
  messageBox.classList.remove("d-none");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  messageBox.classList.add("d-none");

  // Validate every field (no short-circuit) so all errors show at once.
  const results = fields.map(validateField);
  if (results.includes(false)) {
    fields[results.indexOf(false)].focus();
    return; // block submission
  }

  const body = {
    items: cart.map((i) => ({ productId: i.id, qty: i.qty })),
    customer: Object.fromEntries(fields.map((f) => [f.name, f.value.trim()])),
  };

  const submitBtn = form.querySelector("button[type=submit]");
  submitBtn.disabled = true;
  try {
    const { ok, data } = await api("/api/orders", { method: "POST", body });

    if (!ok) {
      showMessage(errorText(data));
      return;
    }

    // 201 Created
    clearCart();
    document.getElementById("cart-area").hidden = true;
    document.getElementById("success-name").textContent = data.customer.name;
    document.getElementById("success-id").textContent = data.id;
    document.getElementById("success-total").textContent = formatPKR(data.total);
    document.getElementById("order-success").hidden = false;
  } catch {
    showMessage("Could not reach the server. Is it running?");
  } finally {
    submitBtn.disabled = false;
  }
});
