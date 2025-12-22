
function append(value) {
    let display = document.getElementById("display");
    
    if (value === 'x') value = '*';
    if (value === '÷') value = '/';
    if (value === ',') value = '.';
    if (value === 'π') value = Math.PI;
    if (value === 'e') value = Math.E;

    display.value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function backspace() {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

function toggleSign() {
    let display = document.getElementById("display");
    if (display.value) {
        display.value = parseFloat(display.value) * -1;
    }
}

function percent() {
    let display = document.getElementById("display");
    if (display.value) {
        display.value = parseFloat(display.value) / 100;
    }
}

function calculate() {
    let display = document.getElementById("display");
    let expression = display.value;

    try {
        
        expression = expression.replace(/x/g, '*').replace(/÷/g, '/').replace(/,/g, '.');
        
        display.value = Number(eval(expression).toFixed(8)); 
    } catch {
        display.value = "Lỗi";
    }
}


