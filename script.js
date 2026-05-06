// const button7 = document.querySelector('.button7');
// const button8 = document.querySelector('.button8');
// const button9 = document.querySelector('.button9');
// const button4 = document.querySelector('.button4');
// const button5 = document.querySelector('.button5'); 
// const button6 = document.querySelector('.button6');
// const button1 = document.querySelector('.button1');
// const button2 = document.querySelector('.button2');
// const button3 = document.querySelector('.button3');
// const button0 = document.querySelector('.button0');
// const buttonPlus = document.querySelector('.buttonPlus');
// const buttonMinus = document.querySelector('.buttonMinus');
// const buttonMultiply = document.querySelector('.buttonMultiply');
// const buttonDivide = document.querySelector('.buttonDivide');
// const buttonEquals = document.querySelector('.buttonEquals');
// const buttonC = document.querySelector('.buttonC');
// const display = document.querySelector('.display');

// let currentInput = '';
// let operator = null;
// let firstOperand = null;
// function updateDisplay() {
//   display.textContent = currentInput;
// }
// function clearDisplay() {
//   currentInput = '';
//   operator = null;
//   firstOperand = null;
//   updateDisplay();
// }
// buttonC.addEventListener('click', clearDisplay);
// function appendNumber(number) {
//   currentInput += number;
//   updateDisplay();
// }
// button0.addEventListener('click', () => appendNumber('0'));
// button1.addEventListener('click', () => appendNumber('1'));
// button2.addEventListener('click', () => appendNumber('2'));
// button3.addEventListener('click', () => appendNumber('3'));
// button4.addEventListener('click', () => appendNumber('4'));
// button5.addEventListener('click', () => appendNumber('5'));
// button6.addEventListener('click', () => appendNumber('6'));
// button7.addEventListener('click', () => appendNumber('7'));
// button8.addEventListener('click', () => appendNumber('8'));
// button9.addEventListener('click', () => appendNumber('9'));
// function chooseOperator(op) {
//   if (currentInput === '') return;
//   if (firstOperand === null) {
//     firstOperand = parseFloat(currentInput);
//     currentInput = '';
//   }
//   operator = op;
//   updateDisplay();

// }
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