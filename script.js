const display = document.getElementById("display");

let currentInput = "";

function updateDisplay(value) {
    display.textContent = value || "0";
}

function appendValue(value) {
    currentInput += value;
    updateDisplay(currentInput);
}

function clearDisplay() {
    currentInput = "";
    updateDisplay("0");
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput);
}

function calculate() {
    try {
        let expression = currentInput
            .replace(/×/g, "*")
            .replace(/÷/g, "/");

        const result = eval(expression);

        if (result === Infinity || isNaN(result)) {
            throw new Error();
        }

        currentInput = result.toString();
        updateDisplay(currentInput);
    } catch {
        updateDisplay("Error");
        currentInput = "";
    }
}

function percentage() {
    try {
        currentInput = (parseFloat(currentInput) / 100).toString();
        updateDisplay(currentInput);
    } catch {
        updateDisplay("Error");
    }
}

// Button Click Events
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            clearDisplay();
        }
        else if (action === "delete") {
            deleteLast();
        }
        else if (action === "equals") {
            calculate();
        }
        else if (action === "percent") {
            percentage();
        }
        else {
            appendValue(value);
        }
    });
});

// Initial display
updateDisplay("0");