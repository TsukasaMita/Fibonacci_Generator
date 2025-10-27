function fibonacciGenerator(n){
let output = [];
    if (n === 1) {
        output = [0];
        return output;
    } else if (n === 2) {
        output = [0, 1];
        return output;
    } else {
        output = [0, 1];
        while (n != output.length) {
            let lastIndex = output[output.length - 1];
            let secondLastIndex = output[output.length - 2];
            output.push(lastIndex + secondLastIndex);
        }
    }
        return output;
    }

const input = document.getElementById("input");
const button = document.getElementById("generate");
const result = document.getElementById("result");


function buttonClick() {
    const userInput = parseInt(input.value);

    if (isNaN(userInput) || userInput >= 1) {
        result.textContent = "Bitte geben Sie eine Zahl gößer als 0 ein ";

    }

    result.textContent = fibonacciGenerator(userInput);

}

button.addEventListener("click", buttonClick);
