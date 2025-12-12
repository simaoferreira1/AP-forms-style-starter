// ===== Part 3 - Client-side validation =====

const form = document.getElementById("myForm");

// helper: cria/atualiza uma msg de erro abaixo do campo
function showError(field, message) {
  // tenta encontrar/ criar um <small class="error-msg">
  let msg = field.parentElement.querySelector(".error-msg");

  if (!msg) {
    msg = document.createElement("small");
    msg.className = "error-msg";
    msg.style.display = "block";
    msg.style.marginTop = "6px";
    msg.style.fontSize = "12px";
    msg.style.color = "#ef4444";
    field.parentElement.appendChild(msg);
  }

  msg.textContent = message;
  field.setAttribute("aria-invalid", "true");
}

function clearError(field) {
  const msg = field.parentElement.querySelector(".error-msg");
  if (msg) msg.textContent = "";
  field.removeAttribute("aria-invalid");
}

function getField(idOrName) {
  return document.getElementById(idOrName) || form.elements[idOrName];
}

function isRadioChecked(name) {
  return !!form.querySelector(`input[name="${name}"]:checked`);
}

// regras específicas
function validatePostalCode(value) {
  return /^\d{4}-\d{3}$/.test(value);
}

function validateCardNumber(value) {
  return /^\d{13,19}$/.test(value);
}

function validateEmail(value) {
  // simples, suficiente para cliente
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateForm() {
  let ok = true;

  // ---- Personal Info ----
  const firstName = getField("firstName");
  const lastName = getField("lastName");
  const email = getField("email");

  if (!firstName.value.trim()) {
    showError(firstName, "First name is required.");
    ok = false;
  } else clearError(firstName);

  if (!lastName.value.trim()) {
    showError(lastName, "Last name is required.");
    ok = false;
  } else clearError(lastName);

  const emailVal = email.value.trim();
  if (!emailVal) {
    showError(email, "Email is required.");
    ok = false;
  } else if (!validateEmail(emailVal)) {
    showError(email, "Please enter a valid email (username@domain.xxx).");
    ok = false;
  } else clearError(email);

  // ---- Address ----
  const street = getField("street");
  const city = getField("city");
  const postal = getField("postalCode");

  // IMPORTANT: o teu select de país é id="loc" (por causa do loadloc.js)
  const country = getField("loc");

  if (!street.value.trim()) {
    showError(street, "Street is required.");
    ok = false;
  } else clearError(street);

  if (!city.value.trim()) {
    showError(city, "City is required.");
    ok = false;
  } else clearError(city);

  const postalVal = postal.value.trim();
  if (!postalVal) {
    showError(postal, "Postal code is required.");
    ok = false;
  } else if (!validatePostalCode(postalVal)) {
    showError(postal, "Postal code must be in DDDD-DDD format.");
    ok = false;
  } else clearError(postal);

  if (!country.value) {
    showError(country, "Country is required.");
    ok = false;
  } else clearError(country);

  // ---- Payment ----
  const cardNumber = getField("cardNumber");
  const expiry = getField("expiry");

  if (!isRadioChecked("cardType")) {
    // mete o erro no 1º radio (para aparecer perto do grupo)
    const firstRadio = form.querySelector('input[name="cardType"]');
    showError(firstRadio, "Select a credit card type.");
    ok = false;
  } else {
    const firstRadio = form.querySelector('input[name="cardType"]');
    clearError(firstRadio);
  }

  const cn = cardNumber.value.trim();
  if (!cn) {
    showError(cardNumber, "Card number is required.");
    ok = false;
  } else if (!validateCardNumber(cn)) {
    showError(cardNumber, "Card number must have 13 to 19 digits.");
    ok = false;
  } else clearError(cardNumber);

  if (!expiry.value) {
    showError(expiry, "Expiry date is required.");
    ok = false;
  } else clearError(expiry);

  // ---- Terms ----
  const terms = getField("terms");
  if (!terms.checked) {
    showError(terms, "You must agree to the terms and conditions.");
    ok = false;
  } else clearError(terms);

  return ok;
}

// Submit (bloqueia se inválido)
form.addEventListener("submit", (e) => {
  if (!validateForm()) e.preventDefault();
});

// Live validation (atualiza enquanto escreve/seleciona)
form.addEventListener("input", (e) => {
  const el = e.target;
  if (el.matches("input, select")) validateForm();
});
