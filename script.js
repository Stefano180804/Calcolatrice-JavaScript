let display = document.getElementById("display");

function append(value) {
  if (display.textContent === "0") {
    display.textContent = value;
  } else {
    display.textContent += value;
  }
}

function clearDisplay() {
  display.textContent = "0";
}

function deleteLast() {
  let current = display.textContent;
  if (current.length > 1) {
    display.textContent = current.slice(0, -1);
  } else {
    display.textContent = "0";
  }
}

function calculate() {
  try {
    display.textContent = eval(display.textContent);
  } catch {
    display.textContent = "Errore";
  }
}

function squareRoot() {
  try {
    let currentValue = parseFloat(display.textContent);
    if (currentValue < 0) {
      display.textContent = "Errore";
    } else {
      display.textContent = Math.sqrt(currentValue);
    }
  } catch {
    display.textContent = "Errore";
  }
}