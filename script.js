
let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let expression = "";

// Button Click Functionality
buttons.forEach(button => {

    button.addEventListener("click", () => {

        let value = button.innerText;

        if (value === "C") {
            expression = "";
            display.value = "";
        }

        else if (value === "=") {
            calculate();
        }

        else {
            expression += value;
            display.value = expression;
        }

    });

});

// Calculation Function
function calculate() {

    if (expression === "") {
        return;
    }

    try {

        if (!/^[0-9+\-*/. ]+$/.test(expression)) {
            throw new Error("Invalid Expression");
        }

        let result = eval(expression);

        if (!Number.isFinite(result)) {
            throw new Error("Invalid Result");
        }

        display.value = result;
        expression = String(result);

    }

    catch (error) {

        display.value = "Error";
        expression = "";

    }

}

// Keyboard Support
document.addEventListener("keydown", function(event) {

    let key = event.key;

    if (/^[0-9+\-*/.]$/.test(key)) {

        expression += key;
        display.value = expression;

    }

    else if (key === "Enter" || key === "=") {

        event.preventDefault();
        calculate();

    }

    else if (key === "Backspace") {

        expression = expression.slice(0, -1);
        display.value = expression;

    }

    else if (key === "Escape") {

        expression = "";
        display.value = "";

    }

});
