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


let firstNumber = 2;
let operator = '+';
let secondNumber = 5;


function operate(a, op, b) {
    if(op === '+') return add(a, b);
    if(op === '-') return subtract(a, b);
    if(op === '*') return multiply(a, b);
    if(op === '/') return divide(a, b);
}

console.log(operate(firstNumber, operator, secondNumber));