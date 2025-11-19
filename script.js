// Calculator State
let currentValue = '0';
let previousValue = '';
let operation = null;
let shouldResetDisplay = false;
let isScientificMode = false;
let calculationHistory = [];

// DOM Elements
const currentDisplay = document.getElementById('currentDisplay');
const previousDisplay = document.getElementById('previousDisplay');
const themeToggle = document.getElementById('themeToggle');
const basicModeBtn = document.getElementById('basicModeBtn');
const scientificModeBtn = document.getElementById('scientificModeBtn');
const scientificButtons = document.getElementById('scientificButtons');
const historyToggle = document.getElementById('historyToggle');
const historyPanel = document.getElementById('historyPanel');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistory');
const mainContent = document.querySelector('.main-content');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    loadHistory();
    attachEventListeners();
});

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('calculator-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('calculator-theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('.theme-icon');
    themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
}

// Event Listeners
function attachEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Mode toggle
    basicModeBtn.addEventListener('click', () => switchMode('basic'));
    scientificModeBtn.addEventListener('click', () => switchMode('scientific'));

    // Number buttons
    document.querySelectorAll('.btn-number').forEach(button => {
        button.addEventListener('click', () => {
            const number = button.getAttribute('data-number');
            appendNumber(number);
        });
    });

    // Operator buttons
    document.querySelectorAll('.btn-operator').forEach(button => {
        button.addEventListener('click', () => {
            const operator = button.getAttribute('data-operator') || button.getAttribute('data-action');
            handleOperator(operator);
        });
    });

    // Action buttons
    document.querySelectorAll('[data-action]').forEach(button => {
        button.addEventListener('click', () => {
            const action = button.getAttribute('data-action');
            handleAction(action);
        });
    });

    // History toggle
    historyToggle.addEventListener('click', toggleHistory);

    // Clear history
    clearHistoryBtn.addEventListener('click', clearHistory);

    // Keyboard support
    document.addEventListener('keydown', handleKeyboard);
}

// Mode Switching
function switchMode(mode) {
    if (mode === 'scientific') {
        isScientificMode = true;
        scientificButtons.classList.add('show');
        scientificModeBtn.classList.add('active');
        basicModeBtn.classList.remove('active');
    } else {
        isScientificMode = false;
        scientificButtons.classList.remove('show');
        basicModeBtn.classList.add('active');
        scientificModeBtn.classList.remove('active');
    }
}

// Display Functions
function updateDisplay() {
    currentDisplay.textContent = currentValue;
    if (operation && previousValue) {
        previousDisplay.textContent = `${previousValue} ${operation}`;
    } else {
        previousDisplay.textContent = '';
    }
}

function appendNumber(number) {
    if (shouldResetDisplay) {
        currentValue = number === '.' ? '0.' : number;
        shouldResetDisplay = false;
    } else {
        if (number === '.' && currentValue.includes('.')) return;
        if (currentValue === '0' && number !== '.') {
            currentValue = number;
        } else {
            currentValue += number;
        }
    }
    updateDisplay();
}

// Calculator Operations
function handleOperator(operator) {
    if (operator === '(' || operator === ')') {
        currentValue += operator;
        updateDisplay();
        return;
    }

    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }

    operation = operator;
    previousValue = currentValue;
    shouldResetDisplay = true;
    updateDisplay();
}

function calculate() {
    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                alert('Cannot divide by zero!');
                clear();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    // Round to avoid floating point errors
    result = Math.round(result * 100000000) / 100000000;

    // Save to history
    addToHistory(`${previousValue} ${operation} ${currentValue}`, result);

    currentValue = result.toString();
    operation = null;
    previousValue = '';
    shouldResetDisplay = true;
    updateDisplay();
}

function handleAction(action) {
    switch (action) {
        case 'clear':
            clear();
            break;
        case 'delete':
            deleteLastChar();
            break;
        case 'equals':
            if (operation) calculate();
            break;
        case 'sin':
            scientificOperation('sin');
            break;
        case 'cos':
            scientificOperation('cos');
            break;
        case 'tan':
            scientificOperation('tan');
            break;
        case 'sqrt':
            scientificOperation('sqrt');
            break;
        case 'log':
            scientificOperation('log');
            break;
        case 'ln':
            scientificOperation('ln');
            break;
        case 'square':
            scientificOperation('square');
            break;
        case 'power':
            handleOperator('^');
            break;
        case 'pi':
            insertConstant(Math.PI);
            break;
        case 'e':
            insertConstant(Math.E);
            break;
        case 'factorial':
            scientificOperation('factorial');
            break;
        case 'percent':
            scientificOperation('percent');
            break;
    }
}

function clear() {
    currentValue = '0';
    previousValue = '';
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteLastChar() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
}

// Scientific Operations
function scientificOperation(func) {
    const value = parseFloat(currentValue);
    let result;
    let expression;

    switch (func) {
        case 'sin':
            result = Math.sin(value * Math.PI / 180); // Convert to radians
            expression = `sin(${value})`;
            break;
        case 'cos':
            result = Math.cos(value * Math.PI / 180);
            expression = `cos(${value})`;
            break;
        case 'tan':
            result = Math.tan(value * Math.PI / 180);
            expression = `tan(${value})`;
            break;
        case 'sqrt':
            if (value < 0) {
                alert('Cannot calculate square root of negative number!');
                return;
            }
            result = Math.sqrt(value);
            expression = `√(${value})`;
            break;
        case 'log':
            if (value <= 0) {
                alert('Cannot calculate logarithm of non-positive number!');
                return;
            }
            result = Math.log10(value);
            expression = `log(${value})`;
            break;
        case 'ln':
            if (value <= 0) {
                alert('Cannot calculate natural logarithm of non-positive number!');
                return;
            }
            result = Math.log(value);
            expression = `ln(${value})`;
            break;
        case 'square':
            result = value * value;
            expression = `${value}²`;
            break;
        case 'factorial':
            if (value < 0 || !Number.isInteger(value)) {
                alert('Factorial only works with non-negative integers!');
                return;
            }
            result = factorial(value);
            expression = `${value}!`;
            break;
        case 'percent':
            result = value / 100;
            expression = `${value}%`;
            break;
        default:
            return;
    }

    // Round to avoid floating point errors
    result = Math.round(result * 100000000) / 100000000;

    addToHistory(expression, result);
    currentValue = result.toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function insertConstant(constant) {
    const roundedConstant = Math.round(constant * 100000000) / 100000000;
    if (shouldResetDisplay || currentValue === '0') {
        currentValue = roundedConstant.toString();
        shouldResetDisplay = false;
    } else {
        currentValue += roundedConstant.toString();
    }
    updateDisplay();
}

// History Management
function addToHistory(expression, result) {
    const timestamp = new Date().toLocaleString();
    const historyItem = {
        expression,
        result,
        timestamp
    };

    calculationHistory.unshift(historyItem);

    // Keep only last 50 calculations
    if (calculationHistory.length > 50) {
        calculationHistory.pop();
    }

    saveHistory();
    renderHistory();
}

function saveHistory() {
    localStorage.setItem('calculator-history', JSON.stringify(calculationHistory));
}

function loadHistory() {
    const saved = localStorage.getItem('calculator-history');
    if (saved) {
        calculationHistory = JSON.parse(saved);
        renderHistory();
    }
}

function renderHistory() {
    if (calculationHistory.length === 0) {
        historyList.innerHTML = '<p class="history-empty">No calculations yet</p>';
        return;
    }

    historyList.innerHTML = calculationHistory.map(item => `
        <div class="history-item" onclick="loadFromHistory('${item.result}')">
            <div class="history-expression">${item.expression}</div>
            <div class="history-result">= ${item.result}</div>
            <div class="history-time">${item.timestamp}</div>
        </div>
    `).join('');
}

function loadFromHistory(value) {
    currentValue = value.toString();
    shouldResetDisplay = true;
    updateDisplay();
}

function clearHistory() {
    if (confirm('Are you sure you want to clear all history?')) {
        calculationHistory = [];
        saveHistory();
        renderHistory();
    }
}

function toggleHistory() {
    historyPanel.classList.toggle('show');
    mainContent.classList.toggle('show-history');
}

// Keyboard Support
function handleKeyboard(event) {
    const key = event.key;

    // Numbers and decimal
    if (/[0-9.]/.test(key)) {
        appendNumber(key);
    }

    // Operators
    if (key === '+') handleOperator('+');
    if (key === '-') handleOperator('-');
    if (key === '*') handleOperator('×');
    if (key === '/') {
        event.preventDefault();
        handleOperator('÷');
    }

    // Actions
    if (key === 'Enter' || key === '=') {
        event.preventDefault();
        if (operation) calculate();
    }
    if (key === 'Escape' || key === 'c' || key === 'C') clear();
    if (key === 'Backspace') deleteLastChar();

    // Parentheses
    if (key === '(') handleOperator('(');
    if (key === ')') handleOperator(')');
}
