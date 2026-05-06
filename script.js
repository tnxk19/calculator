document.addEventListener("DOMContentLoaded", () => {
  const display = document.querySelector(".display");
  const buttons = document.querySelectorAll(".button");

  let currentInput = "";

  function updateDisplay() {
    display.textContent = currentInput || "0";
  }

  function appendValue(value) {
    const operators = ["+", "-", "X", "/"];
    const lastChar = currentInput.slice(-1);

    if (operators.includes(value) && operators.includes(lastChar)) {
      return;
    }

    if (value === ".") {
      let parts = currentInput.split(/[\+\-\X\/]/);
      let lastNumber = parts[parts.length - 1];
      if (lastNumber.includes(".")) return;
    }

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
      let tokens = currentInput
        .replace(/X/g, "*")
        .match(/(\d+\.?\d*|\+|\-|\*|\/)/g);

      if (!tokens) return;

      let stack = [];
      let i = 0;

      while (i < tokens.length) {
        let token = tokens[i];

        if (token === "*" || token === "/") {
          let prev = parseFloat(stack.pop());
          let next = parseFloat(tokens[++i]);

          let result = token === "*" ? prev * next : prev / next;
          stack.push(result);
        } else {
          stack.push(token);
        }
        i++;
      }

      let result = parseFloat(stack[0]);

      for (let i = 1; i < stack.length; i += 2) {
        let operator = stack[i];
        let next = parseFloat(stack[i + 1]);

        if (operator === "+") result += next;
        if (operator === "-") result -= next;
      }

      currentInput = result.toString();
      updateDisplay();
    } catch (e) {
      currentInput = "Error";
      updateDisplay();
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.textContent;

      if (!isNaN(value)) {
        appendValue(value);
      } else if (value === ".") {
        appendValue(value);
      } else if (["+", "-", "/", "X"].includes(value)) {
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