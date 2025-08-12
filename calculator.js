const { ipcRenderer } = require('electron');

class Calculator {
    constructor() {
        this.currentNumber = '0';
        this.previousNumber = null;
        this.operation = null;
        this.shouldResetScreen = false;
        this.history = [];
        
        this.initializeElements();
        this.initializeEventListeners();
        this.loadHistory();
    }

    initializeElements() {
        // Elementos del display
        this.displayCurrent = document.getElementById('displayCurrent');
        this.displayHistory = document.getElementById('displayHistory');
        
        // Paneles
        this.scientificPanel = document.getElementById('scientificPanel');
        this.historyPanel = document.getElementById('historyPanel');
        this.historyList = document.getElementById('historyList');
        
        // Botones de toggle
        this.basicToggle = document.getElementById('basicToggle');
        this.scientificToggle = document.getElementById('scientificToggle');
        this.historyToggle = document.getElementById('historyToggle');
        
        // Botones de control de ventana
        this.minimizeBtn = document.getElementById('minimizeBtn');
        this.maximizeBtn = document.getElementById('maximizeBtn');
        this.closeBtn = document.getElementById('closeBtn');
        
        // Botones de historial
        this.clearHistoryBtn = document.getElementById('clearHistoryBtn');
        
        // Modal
        this.aboutModal = document.getElementById('aboutModal');
        this.closeAboutModal = document.getElementById('closeAboutModal');
    }

    initializeEventListeners() {
        // Botones de números
        document.querySelectorAll('.number-btn').forEach(button => {
            button.addEventListener('click', () => {
                this.appendNumber(button.dataset.number);
            });
        });

        // Botones de operadores
        document.querySelectorAll('.operator-btn').forEach(button => {
            button.addEventListener('click', () => {
                this.chooseOperation(button.dataset.action);
            });
        });

        // Botones de funciones
        document.querySelectorAll('.function-btn').forEach(button => {
            button.addEventListener('click', () => {
                this.handleFunction(button.dataset.action);
            });
        });

        // Botón igual
        document.querySelector('.equals-btn').addEventListener('click', () => {
            this.compute();
        });

        // Botones científicos
        document.querySelectorAll('.scientific-btn').forEach(button => {
            button.addEventListener('click', () => {
                this.handleScientificFunction(button.dataset.action);
            });
        });

        // Botones de toggle
        this.basicToggle.addEventListener('click', () => this.toggleMode('basic'));
        this.scientificToggle.addEventListener('click', () => this.toggleMode('scientific'));
        this.historyToggle.addEventListener('click', () => this.toggleMode('history'));

        // Botones de control de ventana
        this.minimizeBtn.addEventListener('click', () => {
            ipcRenderer.send('minimize-window');
        });
        
        this.maximizeBtn.addEventListener('click', () => {
            ipcRenderer.send('maximize-window');
        });
        
        this.closeBtn.addEventListener('click', () => {
            ipcRenderer.send('close-window');
        });

        // Botones de historial
        this.clearHistoryBtn.addEventListener('click', () => {
            this.clearHistory();
        });

        // Modal
        this.closeAboutModal.addEventListener('click', () => {
            this.hideModal();
        });

        // Cerrar modal con clic fuera
        this.aboutModal.addEventListener('click', (e) => {
            if (e.target === this.aboutModal) {
                this.hideModal();
            }
        });

        // Atajos de teclado
        document.addEventListener('keydown', (e) => {
            this.handleKeyboard(e);
        });

        // Eventos IPC
        ipcRenderer.on('new-calculation', () => {
            this.clear();
        });

        ipcRenderer.on('show-history', () => {
            this.toggleMode('history');
        });

        ipcRenderer.on('show-about', () => {
            this.showModal();
        });
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentNumber = '';
            this.shouldResetScreen = false;
        }

        if (number === '.' && this.currentNumber.includes('.')) return;
        
        if (this.currentNumber === '0' && number !== '.') {
            this.currentNumber = number;
        } else {
            this.currentNumber += number;
        }

        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentNumber === '') return;
        
        if (this.previousNumber !== null) {
            this.compute();
        }

        this.operation = operation;
        this.previousNumber = this.currentNumber;
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousNumber);
        const current = parseFloat(this.currentNumber);

        if (isNaN(prev) || isNaN(current)) return;

        const expression = `${prev} ${this.getOperationSymbol(this.operation)} ${current}`;

        switch (this.operation) {
            case 'add':
                computation = prev + current;
                break;
            case 'subtract':
                computation = prev - current;
                break;
            case 'multiply':
                computation = prev * current;
                break;
            case 'divide':
                if (current === 0) {
                    this.showError('No se puede dividir por cero');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        this.addToHistory(expression, computation);
        this.currentNumber = computation.toString();
        this.operation = null;
        this.previousNumber = null;
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    getOperationSymbol(operation) {
        const symbols = {
            'add': '+',
            'subtract': '-',
            'multiply': '×',
            'divide': '÷'
        };
        return symbols[operation] || '';
    }

    handleFunction(action) {
        switch (action) {
            case 'clear':
                this.clear();
                break;
            case 'backspace':
                this.backspace();
                break;
            case 'percent':
                this.percent();
                break;
        }
    }

    handleScientificFunction(action) {
        const current = parseFloat(this.currentNumber);
        
        if (isNaN(current)) return;

        let result;
        let expression;

        switch (action) {
            case 'sqrt':
                if (current < 0) {
                    this.showError('No se puede calcular la raíz de un número negativo');
                    return;
                }
                result = Math.sqrt(current);
                expression = `√(${current})`;
                break;
            case 'square':
                result = Math.pow(current, 2);
                expression = `${current}²`;
                break;
            case 'reciprocal':
                if (current === 0) {
                    this.showError('No se puede calcular el recíproco de cero');
                    return;
                }
                result = 1 / current;
                expression = `1/${current}`;
                break;
            case 'negate':
                result = -current;
                expression = `-(${current})`;
                break;
            default:
                return;
        }

        this.addToHistory(expression, result);
        this.currentNumber = result.toString();
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    clear() {
        this.currentNumber = '0';
        this.previousNumber = null;
        this.operation = null;
        this.shouldResetScreen = false;
        this.updateDisplay();
    }

    backspace() {
        if (this.currentNumber.length === 1) {
            this.currentNumber = '0';
        } else {
            this.currentNumber = this.currentNumber.slice(0, -1);
        }
        this.updateDisplay();
    }

    percent() {
        const current = parseFloat(this.currentNumber);
        if (isNaN(current)) return;
        
        const result = current / 100;
        this.currentNumber = result.toString();
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    updateDisplay() {
        this.displayCurrent.textContent = this.currentNumber;
        
        if (this.operation && this.previousNumber !== null) {
            this.displayHistory.textContent = `${this.previousNumber} ${this.getOperationSymbol(this.operation)}`;
        } else {
            this.displayHistory.textContent = '';
        }
    }

    toggleMode(mode) {
        // Remover clase active de todos los toggles
        this.basicToggle.classList.remove('active');
        this.scientificToggle.classList.remove('active');
        this.historyToggle.classList.remove('active');

        // Ocultar todos los paneles
        this.scientificPanel.classList.remove('active');
        this.historyPanel.classList.remove('active');

        // Activar el modo seleccionado
        switch (mode) {
            case 'basic':
                this.basicToggle.classList.add('active');
                break;
            case 'scientific':
                this.scientificToggle.classList.add('active');
                this.scientificPanel.classList.add('active');
                break;
            case 'history':
                this.historyToggle.classList.add('active');
                this.historyPanel.classList.add('active');
                this.updateHistoryDisplay();
                break;
        }
    }

    addToHistory(expression, result) {
        const historyItem = {
            expression: expression,
            result: result,
            timestamp: new Date().toLocaleString()
        };

        this.history.unshift(historyItem);
        
        // Mantener solo los últimos 50 elementos
        if (this.history.length > 50) {
            this.history = this.history.slice(0, 50);
        }

        this.saveHistory();
    }

    updateHistoryDisplay() {
        this.historyList.innerHTML = '';
        
        if (this.history.length === 0) {
            this.historyList.innerHTML = '<div style="text-align: center; color: #6c757d; padding: 20px;">No hay cálculos en el historial</div>';
            return;
        }

        this.history.forEach((item, index) => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <div class="history-expression">${item.expression}</div>
                <div class="history-result">${item.result}</div>
            `;
            
            historyItem.addEventListener('click', () => {
                this.currentNumber = item.result.toString();
                this.shouldResetScreen = true;
                this.updateDisplay();
                this.toggleMode('basic');
            });

            this.historyList.appendChild(historyItem);
        });
    }

    clearHistory() {
        this.history = [];
        this.saveHistory();
        this.updateHistoryDisplay();
    }

    async loadHistory() {
        try {
            this.history = await ipcRenderer.invoke('get-history');
        } catch (error) {
            console.error('Error loading history:', error);
            this.history = [];
        }
    }

    async saveHistory() {
        try {
            await ipcRenderer.invoke('save-history', this.history);
        } catch (error) {
            console.error('Error saving history:', error);
        }
    }

    handleKeyboard(e) {
        e.preventDefault();

        switch (e.key) {
            case '0':
            case '1':
            case '2':
            case '3':
            case '4':
            case '5':
            case '6':
            case '7':
            case '8':
            case '9':
                this.appendNumber(e.key);
                break;
            case '.':
                this.appendNumber('.');
                break;
            case '+':
                this.chooseOperation('add');
                break;
            case '-':
                this.chooseOperation('subtract');
                break;
            case '*':
                this.chooseOperation('multiply');
                break;
            case '/':
                this.chooseOperation('divide');
                break;
            case 'Enter':
            case '=':
                this.compute();
                break;
            case 'Escape':
                this.clear();
                break;
            case 'Backspace':
                this.backspace();
                break;
            case '%':
                this.percent();
                break;
            case 'h':
            case 'H':
                if (e.ctrlKey) {
                    this.toggleMode('history');
                }
                break;
            case 'n':
            case 'N':
                if (e.ctrlKey) {
                    this.clear();
                }
                break;
        }
    }

    showError(message) {
        this.displayCurrent.textContent = 'Error';
        this.displayHistory.textContent = message;
        
        setTimeout(() => {
            this.clear();
        }, 2000);
    }

    showModal() {
        this.aboutModal.classList.add('active');
    }

    hideModal() {
        this.aboutModal.classList.remove('active');
    }
}

// Inicializar la calculadora cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});

// Manejar eventos de ventana
ipcRenderer.on('minimize-window', () => {
    // La minimización se maneja automáticamente por Electron
});

ipcRenderer.on('maximize-window', () => {
    // La maximización se maneja automáticamente por Electron
});

ipcRenderer.on('close-window', () => {
    window.close();
}); 