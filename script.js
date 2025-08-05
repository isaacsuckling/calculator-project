let currentInput = '';
let firstOperand = null;
let secondOperand = null;
let currentOperator = null;

const display = document.getElementById('display');
const digitButtons = document.querySelectorAll('.digits');
const operatorButtons = document.querySelectorAll('.operator');
const clearButton = document.querySelector('.clear');
const equalsButton = document.querySelector('.equal');


function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if(b === 0) {
        return 'ERROR';
    }
    return a / b;
}


function operate(operator, a, b) {
    a = Number(a);
    b = Number(b);
    let result;

    switch (operator) {
        case '+': result = add(a, b); break;
        case '-': result = subtract(a, b); break;
        case '*': result = multiply(a, b); break;
        case '/': result = divide(a, b); break;
        default: return null;
    }

    if(typeof result === 'number' && !Number.isInteger(result)) {
        result = parseFloat(result.toFixed(3));
    }

    return result;
}


digitButtons.forEach(button => {
    button.addEventListener('click', () => {
        currentInput += button.textContent;
        display.textContent = currentInput;
    });
});


operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        if(currentInput === '') return;

        if(firstOperand === null) {
            firstOperand = currentInput;
            currentOperator = button.textContent;
            currentInput = '';
        } else if (currentInput !== "") {
            secondOperand = currentInput;
            const result = operate(currentOperator, firstOperand, secondOperand);
            display.textContent = result;
            firstOperand = result;
            currentOperator = button.textContent;
            currentInput = '';
        }
    });
});


equalsButton.addEventListener('click', () => {
    if(firstOperand !== null && currentOperator && currentInput !== '') {
        secondOperand = currentInput;
        const result = operate(currentOperator, firstOperand, secondOperand);
        display.textContent = result;
        firstOperand = null;
        secondOperand = null;
        currentOperator = null;
    }
});


clearButton.addEventListener('click', () => {
    currentInput = '';
    firstOperand = null;
    secondOperand = null;
    currentOperator = null;
    display.textContent = '0';
});