function append(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function backspace() {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let display = document.getElementById("display");
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Lỗi";
    }
}

function percent() {
    let display = document.getElementById("display");
    display.value = display.value / 100;
}

function sqrt() {
    let display = document.getElementById("display");
    display.value = Math.sqrt(display.value);
}

function square() {
    let display = document.getElementById("display");
    display.value = Math.pow(display.value, 2);
}

function toggleSign() {
    let display = document.getElementById("display");
    display.value = display.value * -1;
}