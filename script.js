const display = document.getElementById('display');
const calculator = document.getElementById('calculator');

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        const expression = display.value.trim();
        if (!expression) return;
        const result = Function(`"use strict"; return (${expression})`)();
        display.value = Number.isFinite(result) ? result : 'Error';
    } catch (error) {
        display.value = 'Error';
    }
}

function closeWidget() {
    if (window.pywebview && window.pywebview.api && typeof window.pywebview.api.close_window === 'function') {
        window.pywebview.api.close_window();
    } else {
        window.close();
    }
}

function reloadWidget() {
    if (window.pywebview && window.pywebview.api && typeof window.pywebview.api.reload_window === 'function') {
        window.pywebview.api.reload_window();
    } else {
        window.location.reload();
    }
}

function minimizeCalculator() {
    if (!calculator) return;
    calculator.classList.toggle('minimized');
}

let isDragging = false;
let offsetX = 0;
let offsetY = 0;

if (calculator) {
    calculator.style.cursor = 'grab';

    calculator.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        if (e.target.closest('button, input')) return;

        isDragging = true;
        const rect = calculator.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        calculator.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        calculator.style.left = `${e.clientX - offsetX}px`;
        calculator.style.top = `${e.clientY - offsetY}px`;
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
        calculator.style.cursor = 'grab';
    });
}