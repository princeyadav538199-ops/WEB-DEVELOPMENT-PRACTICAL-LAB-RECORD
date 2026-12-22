const firstNumberInput = document.querySelector("#number-one");
const secondNumberInput = document.querySelector("#number-two");
const resultOutput = document.querySelector("#result");

document.querySelectorAll("[data-operation]").forEach((button) => {
    button.addEventListener("click", () => {
        const firstNumber = firstNumberInput.valueAsNumber;
        const secondNumber = secondNumberInput.valueAsNumber;

        if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
            resultOutput.textContent = "Please enter two valid numbers.";
            return;
        }

        const operation = button.dataset.operation;
        let result;

        switch (operation) {
            case "add":
                result = firstNumber + secondNumber;
                break;
            case "subtract":
                result = firstNumber - secondNumber;
                break;
            case "multiply":
                result = firstNumber * secondNumber;
                break;
            case "divide":
                if (secondNumber === 0) {
                    resultOutput.textContent = "Cannot divide by zero.";
                    return;
                }
                result = firstNumber / secondNumber;
                break;
            default:
                return;
        }

        resultOutput.textContent = result.toLocaleString(undefined, {
            maximumFractionDigits: 10,
        });
    });
});
