const passwordOutput = document.getElementById("passwordOutput");
const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");
const generateButton = document.getElementById("generateButton");
const copyButton = document.getElementById("copyButton");
const copyLabel = document.getElementById("copyLabel");
const toggleVisibility = document.getElementById("toggleVisibility");
const strengthLabel = document.getElementById("strengthLabel");
const strengthHint = document.getElementById("strengthHint");
const meterSegments = [...document.querySelectorAll(".meter-segment")];
const validationMessage = document.getElementById("validationMessage");
const toast = document.getElementById("toast");

const characterSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?"
};

let currentPassword = "";
let isVisible = true;
let toastTimer;

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

function secureRandomIndex(max) {
  // Rejection sampling avoids modulo bias. Web Crypto supplies secure random bytes.
  const range = 256;
  const limit = Math.floor(range / max) * max;
  const byte = new Uint8Array(1);
  let value;
  do {
    window.crypto.getRandomValues(byte);
    value = byte[0];
  } while (value >= limit);
  return value % max;
}

function secureShuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = secureRandomIndex(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function selectedSets() {
  return Object.entries(characterSets)
    .filter(([key]) => document.getElementById(key).checked)
    .map(([, characters]) => characters);
}

function generatePassword() {
  validationMessage.textContent = "";
  const sets = selectedSets();
  const length = Number(lengthSlider.value);

  if (sets.length === 0) {
    validationMessage.textContent = "Select at least one character type.";
    return;
  }
  if (length < sets.length) {
    validationMessage.textContent = "Increase the length to include every selected character type.";
    return;
  }
  if (!window.crypto || !window.crypto.getRandomValues) {
    validationMessage.textContent = "Secure random generation is not supported in this browser.";
    return;
  }

  const allCharacters = sets.join("");
  const passwordCharacters = [];

  // Include at least one character from each selected category.
  for (const set of sets) {
    passwordCharacters.push(set[secureRandomIndex(set.length)]);
  }

  while (passwordCharacters.length < length) {
    passwordCharacters.push(allCharacters[secureRandomIndex(allCharacters.length)]);
  }

  currentPassword = secureShuffle(passwordCharacters).join("");
  isVisible = true;
  passwordOutput.type = "text";
  passwordOutput.value = currentPassword;
  toggleVisibility.setAttribute("aria-label", "Hide password");
  copyButton.disabled = false;
  updateStrength(currentPassword);
}

function estimateStrength(password) {
  let score = 0;
  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  // This is a simple educational estimate, not a password-cracking test.
  if (password.length < 8) return { level: "Weak", bars: 1, hint: "Try a longer password with more character types." };
  if (score <= 2) return { level: "Fair", bars: 2, hint: "Add length and a mix of character types." };
  if (score <= 3) return { level: "Good", bars: 3, hint: "Good start. A longer unique password is even better." };
  return { level: "Strong", bars: 4, hint: "Nice! Keep it unique and do not reuse it on other accounts." };
}

function updateStrength(password) {
  const result = estimateStrength(password);
  strengthLabel.textContent = result.level;
  strengthLabel.className = result.level === "Weak" || result.level === "Fair" ? "strength-muted" : "";
  strengthLabel.style.color = result.level === "Strong" ? "#15966c" : result.level === "Good" ? "#9270d9" : "#d18a38";
  meterSegments.forEach((segment, index) => {
    segment.style.background = index < result.bars
      ? (result.level === "Strong" ? "#20a47a" : result.level === "Good" ? "#9270d9" : "#d89a48")
      : "#e7e7ef";
  });
  strengthHint.textContent = result.hint;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyPassword() {
  if (!currentPassword) return;
  try {
    await navigator.clipboard.writeText(currentPassword);
    showToast("Password copied to clipboard.");
  } catch (error) {
    // Fallback for browsers that do not grant Clipboard API access.
    passwordOutput.type = "text";
    passwordOutput.focus();
    passwordOutput.select();
    const copied = document.execCommand("copy");
    window.getSelection()?.removeAllRanges();
    showToast(copied ? "Password copied to clipboard." : "Copy was blocked by the browser.");
    if (!isVisible) passwordOutput.type = "password";
  }
}

generateButton.addEventListener("click", generatePassword);
copyButton.addEventListener("click", copyPassword);

toggleVisibility.addEventListener("click", () => {
  if (!currentPassword) {
    showToast("Generate a password first.");
    return;
  }
  isVisible = !isVisible;
  passwordOutput.type = isVisible ? "text" : "password";
  toggleVisibility.setAttribute("aria-label", isVisible ? "Hide password" : "Show password");
});

// Generate one password when the page first opens.
generatePassword();
