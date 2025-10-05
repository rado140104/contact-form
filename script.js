const form = document.querySelector("#contact-form");
const submitButton = document.querySelector(".submit-button");

submitButton.addEventListener("click", (e) => {
  e.preventDefault(); // zabrání odeslání formuláře
  let isValid = true;

  // 1️⃣ Validace textových polí (First + Last Name)
  const textInputs = form.querySelectorAll('input[type="text"]');
  textInputs.forEach((input) => {
    const error = input.nextElementSibling;
    if (input.value.trim() === "") {
      error.style.display = "block";
      input.style.border = "2px solid var(--red)";
      isValid = false;
    } else {
      error.style.display = "none";
      input.style.border = "1px solid #ccc";
    }
  });

  // 2️⃣ Validace emailu
  const emailInput = form.querySelector('input[type="email"]');
  const emailError = emailInput.nextElementSibling;
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
  if (!emailPattern.test(emailInput.value.trim())) {
    emailError.style.display = "block";
    emailInput.style.border = "2px solid var(--red)";
    isValid = false;
  } else {
    emailError.style.display = "none";
    emailInput.style.border = "1px solid #ccc";
  }

  // 3️⃣ Validace radio buttonů (Query Type)
  const radios = form.querySelectorAll('input[type="radio"]');
  const radioError = form.querySelector(".radio-group + .error");
  const isRadioChecked = Array.from(radios).some((r) => r.checked);
  if (!isRadioChecked) {
    radioError.style.display = "block";
    isValid = false;
  } else {
    radioError.style.display = "none";
  }

  // 4️⃣ Validace textarea (Message)
  const message = form.querySelector("textarea");
  const messageError = message.nextElementSibling;
  if (message.value.trim() === "") {
    messageError.style.display = "block";
    message.style.border = "2px solid var(--red)";
    isValid = false;
  } else {
    messageError.style.display = "none";
    message.style.border = "1px solid #ccc";
  }

  // 5️⃣ Validace checkboxu (souhlas)
  const consentCheckbox = form.querySelector("#consent");
  const consentError = form.querySelector(".consent-section + .error");
  if (!consentCheckbox.checked) {
    consentError.style.display = "block";
    consentCheckbox.style.outline = "2px solid var(--red)";
    isValid = false;
  } else {
    consentError.style.display = "none";
    consentCheckbox.style.outline = "none";
  }

  // ✅ Pokud je vše validní
  if (isValid) {
    alert("✅ It has been sent successfully!");
    form.reset();
  }
});
