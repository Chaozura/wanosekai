/**
 * Système de Roue de Fortune Configurable
 * Permet de créer une roue personnalisée avec pourcentages configurables
 */

class ConfigurableWheel {
    constructor() {
        this.canvas = document.getElementById('wheelCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.options = [];
        this.isSpinning = false;
        this.currentRotation = 0;
        this.spinAudio = null;
        
        // Configuration par défaut
        this.defaultOptions = [
            { text: 'Victoire', percent: 20, color: '#2ecc71' },
            { text: 'Défaite', percent: 30, color: '#e74c3c' },
            { text: 'Égalité', percent: 25, color: '#f39c12' },
            { text: 'Bonus', percent: 15, color: '#8b5cf6' },
            { text: 'Jackpot', percent: 10, color: '#ff6b6b' }
        ];
        
        this.colors = [
            '#e74c3c', '#2ecc71', '#f39c12', '#8b5cf6', '#3498db',
            '#ff6b6b', '#1abc9c', '#9b59b6', '#34495e', '#f1c40f',
            '#e67e22', '#95a5a6', '#16a085', '#27ae60', '#2980b9'
        ];
        
        this.init();
    }
    
    init() {
        this.loadOptions();
        this.setupEventListeners();
        this.renderOptions();
        this.drawWheel();
        this.createSpinSound();
    }
    
    createSpinSound() {
        // Créer un son de rotation synthétique si pas de fichier audio
        this.spinAudio = {
            play: () => {
                if (window.AudioContext || window.webkitAudioContext) {
                    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);
                    
                    oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
                    oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 2);
                    
                    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2);
                    
                    oscillator.type = 'sawtooth';
                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + 2);
                }
            }
        };
    }
    
    setupEventListeners() {
        document.getElementById('spinBtn').addEventListener('click', () => this.spin());
        document.getElementById('addOptionBtn').addEventListener('click', () => this.addOption());
        document.getElementById('resetWheelBtn').addEventListener('click', () => this.resetToDefault());
        document.getElementById('presetBtn').addEventListener('click', () => this.loadPreset());
        
        // Mise à jour en temps réel lors des changements
        document.addEventListener('input', (e) => {
            if (e.target.classList.contains('option-input')) {
                this.updateFromInputs();
            }
        });
        
        document.addEventListener('change', (e) => {
            if (e.target.classList.contains('option-input')) {
                this.updateFromInputs();
            }
        });
    }
    
    loadOptions() {
        const saved = localStorage.getItem('wheel-options');
        if (saved) {
            try {
                this.options = JSON.parse(saved);
            } catch (e) {
                this.options = [...this.defaultOptions];
            }
        } else {
            this.options = [...this.defaultOptions];
        }
    }
    
    saveOptions() {
        localStorage.setItem('wheel-options', JSON.stringify(this.options));
    }
    
    addOption() {
        const newColor = this.colors[this.options.length % this.colors.length];
        this.options.push({
            text: `Option ${this.options.length + 1}`,
            percent: 0,
            color: newColor
        });
        this.renderOptions();
        this.drawWheel();
        this.saveOptions();
    }
    
    removeOption(index) {
        if (this.options.length > 1) {
            this.options.splice(index, 1);
            this.renderOptions();
            this.drawWheel();
            this.saveOptions();
        }
    }
    
    resetToDefault() {
        this.options = [...this.defaultOptions];
        this.renderOptions();
        this.drawWheel();
        this.saveOptions();
    }
    
    loadPreset() {
        const presets = [
            {
                name: "Jeu Classique",
                options: [
                    { text: 'Gagné', percent: 40, color: '#2ecc71' },
                    { text: 'Perdu', percent: 40, color: '#e74c3c' },
                    { text: 'Rejouer', percent: 20, color: '#f39c12' }
                ]
            },
            {
                name: "Casino",
                options: [
                    { text: 'Rien', percent: 50, color: '#95a5a6' },
                    { text: 'Petit Gain', percent: 30, color: '#f39c12' },
                    { text: 'Gros Gain', percent: 15, color: '#2ecc71' },
                    { text: 'JACKPOT', percent: 5, color: '#ff6b6b' }
                ]
            },
            {
                name: "Décisions",
                options: [
                    { text: 'Oui', percent: 50, color: '#2ecc71' },
                    { text: 'Non', percent: 50, color: '#e74c3c' }
                ]
            }
        ];
        
        const choice = prompt(`Choisir un preset:\n${presets.map((p, i) => `${i + 1}. ${p.name}`).join('\n')}\n\nEntrez le numéro:`);
        const index = parseInt(choice) - 1;
        
        if (index >= 0 && index < presets.length) {
            this.options = [...presets[index].options];
            this.renderOptions();
            this.drawWheel();
            this.saveOptions();
        }
    }
    
    updateFromInputs() {
        const inputs = document.querySelectorAll('.option-row');
        this.options = [];
        
        inputs.forEach((row, index) => {
            const textInput = row.querySelector('.text-input');
            const percentInput = row.querySelector('.percent-input');
            const colorInput = row.querySelector('.color-input');
            
            if (textInput && percentInput && colorInput) {
                this.options.push({
                    text: textInput.value || `Option ${index + 1}`,
                    percent: Math.max(0, Math.min(100, parseFloat(percentInput.value) || 0)),
                    color: colorInput.value
                });
            }
        });
        
        this.updateTotalDisplay();
        this.drawWheel();
        this.saveOptions();
    }
    
    renderOptions() {
        const container = document.getElementById('optionsContainer');
        container.innerHTML = '';
        
        this.options.forEach((option, index) => {
            const row = document.createElement('div');
            row.className = 'option-row table-row';
            row.innerHTML = `
                <div class="col-text">
                    <input type="text" class="text-input option-input" value="${option.text}" maxlength="20">
                </div>
                <div class="col-percent">
                    <input type="number" class="percent-input option-input" value="${option.percent}" min="0" max="100" step="0.1">
                </div>
                <div class="col-color">
                    <input type="color" class="color-input option-input" value="${option.color}">
                </div>
                <div class="col-actions">
                    <button class="remove-btn" onclick="wheelSystem.removeOption(${index})" ${this.options.length <= 1 ? 'disabled' : ''}>🗑️</button>
                </div>
            `;
            container.appendChild(row);
        });
        
        this.updateTotalDisplay();
    }
    
    updateTotalDisplay() {
        const total = this.options.reduce((sum, option) => sum + option.percent, 0);
        const totalElement = document.getElementById('totalPercent');
        const warningElement = document.getElementById('percentWarning');
        
        totalElement.textContent = total.toFixed(1);
        
        if (Math.abs(total - 100) > 0.1) {
            totalElement.style.color = '#e74c3c';
            warningElement.classList.remove('hidden');
        } else {
            totalElement.style.color = '#2ecc71';
            warningElement.classList.add('hidden');
        }
    }
    
    drawWheel() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = 140;
        
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        if (this.options.length === 0) return;
        
        // Calculer les angles
        const total = this.options.reduce((sum, option) => sum + option.percent, 0);
        let currentAngle = -Math.PI / 2 + this.currentRotation; // Commencer en haut
        
        this.options.forEach((option, index) => {
            const sliceAngle = (option.percent / total) * 2 * Math.PI;
            
            // Dessiner la tranche
            this.ctx.beginPath();
            this.ctx.moveTo(centerX, centerY);
            this.ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
            this.ctx.closePath();
            this.ctx.fillStyle = option.color;
            this.ctx.fill();
            
            // Bordure
            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
            
            // Texte
            if (sliceAngle > 0.1) { // Seulement si la tranche est assez grande
                const textAngle = currentAngle + sliceAngle / 2;
                const textRadius = radius * 0.7;
                const textX = centerX + Math.cos(textAngle) * textRadius;
                const textY = centerY + Math.sin(textAngle) * textRadius;
                
                this.ctx.save();
                this.ctx.translate(textX, textY);
                this.ctx.rotate(textAngle + Math.PI / 2);
                this.ctx.fillStyle = '#ffffff';
                this.ctx.font = 'bold 12px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText(option.text, 0, 0);
                this.ctx.fillText(`${option.percent}%`, 0, 15);
                this.ctx.restore();
            }
            
            currentAngle += sliceAngle;
        });
        
        // Cercle central
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, 20, 0, 2 * Math.PI);
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fill();
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 3;
        this.ctx.stroke();
    }
    
    spin() {
        if (this.isSpinning) return;
        
        const total = this.options.reduce((sum, option) => sum + option.percent, 0);
        if (Math.abs(total - 100) > 0.1) {
            alert('⚠️ Le total des pourcentages doit être 100% pour lancer la roue !');
            return;
        }
        
        if (this.options.length === 0) {
            alert('⚠️ Ajoutez au moins une option pour lancer la roue !');
            return;
        }
        
        this.isSpinning = true;
        document.getElementById('spinBtn').disabled = true;
        document.getElementById('wheelResult').textContent = '';
        
        // Jouer le son
        this.spinAudio.play();
        
        // Rotation aléatoire (au moins 3 tours + angle aléatoire)
        const minRotation = 3 * 2 * Math.PI;
        const randomRotation = Math.random() * 2 * Math.PI;
        const totalRotation = minRotation + randomRotation;
        
        const startRotation = this.currentRotation;
        const targetRotation = startRotation + totalRotation;
        
        const duration = 3000; // 3 secondes
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            
            this.currentRotation = startRotation + (totalRotation * easeOut);
            this.drawWheel();
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.finishSpin();
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    finishSpin() {
        this.isSpinning = false;
        document.getElementById('spinBtn').disabled = false;
        
        // Calculer le résultat
        const result = this.getSpinResult();
        
        // Afficher le résultat avec animation
        const resultElement = document.getElementById('wheelResult');
        resultElement.style.opacity = '0';
        resultElement.innerHTML = `
            <div class="result-content">
                <div class="result-icon">🎉</div>
                <div class="result-text">${result.text}</div>
                <div class="result-percent">${result.percent}%</div>
            </div>
        `;
        
        // Animation d'apparition
        setTimeout(() => {
            resultElement.style.opacity = '1';
            resultElement.style.transform = 'scale(1.1)';
            setTimeout(() => {
                resultElement.style.transform = 'scale(1)';
            }, 200);
        }, 200);
        
        // Son de victoire simple
        this.playResultSound(result);
    }
    
    getSpinResult() {
        // Normaliser l'angle
        let normalizedAngle = this.currentRotation % (2 * Math.PI);
        if (normalizedAngle < 0) normalizedAngle += 2 * Math.PI;
        
        // L'angle du pointeur (en haut)
        const pointerAngle = Math.PI / 2;
        let targetAngle = (normalizedAngle + pointerAngle) % (2 * Math.PI);
        
        // Trouver dans quelle tranche tombe l'angle
        const total = this.options.reduce((sum, option) => sum + option.percent, 0);
        let currentAngle = 0;
        
        for (const option of this.options) {
            const sliceAngle = (option.percent / total) * 2 * Math.PI;
            if (targetAngle >= currentAngle && targetAngle < currentAngle + sliceAngle) {
                return option;
            }
            currentAngle += sliceAngle;
        }
        
        // Fallback
        return this.options[0];
    }
    
    playResultSound(result) {
        if (window.AudioContext || window.webkitAudioContext) {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Différents sons selon le résultat
            const frequencies = result.text.toLowerCase().includes('jackpot') || result.text.toLowerCase().includes('bonus')
                ? [523, 659, 784, 1047] // Do, Mi, Sol, Do (majeur)
                : [440, 554, 659]; // La, Do#, Mi
                
            frequencies.forEach((freq, i) => {
                setTimeout(() => {
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);
                    
                    oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
                    oscillator.type = 'triangle';
                    
                    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                    
                    oscillator.start(audioContext.currentTime);
                    oscillator.stop(audioContext.currentTime + 0.5);
                }, i * 150);
            });
        }
    }
}

// Initialisation
let wheelSystem;

document.addEventListener('DOMContentLoaded', () => {
    wheelSystem = new ConfigurableWheel();
});
