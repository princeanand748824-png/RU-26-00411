// Get the elements from the page
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultText = document.getElementById("result");

// Calculation functions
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
    return a / b;
}

// Show a result or an error message on the page
function showMessage(message, isError) {
    resultText.textContent = message;
    resultText.classList.toggle("error", isError);
}

// Read the inputs, validate them and run the chosen operation
function calculate(operation) {
    if (num1Input.value === "" || num2Input.value === "") {
        showMessage("Please enter both numbers.", true);
        return;
    }

    const a = Number(num1Input.value);
    const b = Number(num2Input.value);

    // Prevent division by zero
    if (operation === divide && b === 0) {
        showMessage("Cannot divide by zero.", true);
        return;
    }

    // Round off floating point noise, e.g. 0.1 + 0.2
    const result = Number(operation(a, b).toPrecision(12));
    showMessage("Result: " + result, false);
}

// Button click handlers
document.getElementById("addBtn").addEventListener("click", function () {
    calculate(add);
});

document.getElementById("subtractBtn").addEventListener("click", function () {
    calculate(subtract);
});

document.getElementById("multiplyBtn").addEventListener("click", function () {
    calculate(multiply);
});

document.getElementById("divideBtn").addEventListener("click", function () {
    calculate(divide);
});