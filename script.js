const textInput = document.getElementById('text-input');
const wordCount = document.getElementById('word-count');
const charCount = document.getElementById('char-count');

// Update stats
function updateStats() {
  const text = textInput.value.trim();

  // Word count: split by spaces, ignore empty strings
  const words = text === "" ? 0 : text.split(/\s+/).length;
  wordCount.innerText = words;

  // Character count
  charCount.innerText = text.length;
}

// Convert to Uppercase
function toUpperCase() {
  textInput.value = textInput.value.toUpperCase();
  updateStats();
}

// Convert to Lowercase
function toLowerCase() {
  textInput.value = textInput.value.toLowerCase();
  updateStats();
}

// Clear text
function clearText() {
  textInput.value = "";
  updateStats();
}

// Update stats on input
textInput.addEventListener('input', updateStats);

// Update stats on page load (initially 0)
updateStats();

