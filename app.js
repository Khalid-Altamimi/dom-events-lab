const display = document.querySelector('.display');
const calculator = document.querySelector('#calculator');

let firstNumber;
let secondNumber;
let operator;
let result;

const clickSound = new Audio('./sounds/click.wav');

calculator.addEventListener('click', (event) => {
  if (!event.target.classList.contains('button')) return;

  clickSound.currentTime = 0;
  clickSound.play();

  const value = event.target.innerText;


  if (!isNaN(value)) {
    if (!operator) {
      firstNumber = (firstNumber || '') + value;
      display.innerText = firstNumber;
    } else {
      secondNumber = (secondNumber || '') + value;
      display.innerText = secondNumber;
    }
  } else if (['+', '-', '*', '/'].includes(value)) {
    if (firstNumber) {
      operator = value;
    }
  } else if (value === '=') {
    if (firstNumber && secondNumber && operator) {
      const num1 = parseFloat(firstNumber);
      const num2 = parseFloat(secondNumber);

      if (operator === '+') result = num1 + num2;
      else if (operator === '-') result = num1 - num2;
      else if (operator === '*') result = num1 * num2;
      else if (operator === '/') result = num2 !== 0 ? num1 / num2 : 'Error';

      display.innerText = result;
      firstNumber = result.toString();
      secondNumber = undefined;
      operator = undefined;
    }
  } else if (value === 'C') {
    firstNumber = undefined;
    secondNumber = undefined;
    operator = undefined;
    result = undefined;
    display.innerText = '0';
  }
});