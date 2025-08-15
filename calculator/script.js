let display = document.getElementById('display');
const themeToggle = document.getElementById("toggle-theme");

// Append value to display
function appendValue(value) {
  if (display.innerText === '0') {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

// Clear entire display
function clearDisplay() {
  display.innerText = '0';
}

// Delete one character from display
function deleteChar() {
  let current = display.innerText;
  if (current.length > 1) {
    display.innerText = current.slice(0, -1);
  } else {
    display.innerText = '0';
  }
}

// Evaluate the expression and update history
function calculate() {
  try {
    let expression = display.innerText;
    let result = eval(expression);
    display.innerText = result;
    addToHistory(`${expression} = ${result}`);
  } catch {
    display.innerText = 'Error';
  }
}

// Add calculation to history (inside calculator box)
function addToHistory(entry) {
  const historyList = document.getElementById('history-list');
  const listItem = document.createElement('li');
  listItem.textContent = entry;
  historyList.prepend(listItem); // newest on top
}

// Toggle dark mode
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.innerText = "Light Mode";
  } else {
    themeToggle.innerText = "Dark Mode";
  }
});
