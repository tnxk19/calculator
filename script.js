
document.addEventListener("DOMContentLoaded", () => {
  const display = document.querySelector(".display");
  const buttons = document.querySelectorAll(".button");

  let currentInput = "";


  function updateDisplay() {
    display.textContent = currentInput || "0";
  }

  function appendValue(value) {
    currentInput += value;
    updateDisplay();
  }


  function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
  }

  function clearAll() {
    currentInput = "";
    updateDisplay();
  }

  function calculate() {
    try {
      let expression = currentInput.replace(/X/g, "*");
      let result = eval(expression);

      currentInput = result.toString();
      updateDisplay();
    } catch (error) {
      currentInput = "Error";
      updateDisplay();
    }
  }

  // Xử lý click
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.textContent;

      if (!isNaN(value)) {
        appendValue(value);
      } else if (value === ".") {
        appendValue(value);
      } else if (value === "+" || value === "-" || value === "/" || value === "X") {
        appendValue(value);
      } else if (value === "DEL") {
        deleteLast();
      } else if (value === "C") {
        clearAll();
      } else if (value === "=") {
        calculate();
      }
    });
  });

  updateDisplay();
});