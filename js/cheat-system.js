class CheatSystem {
    constructor() {
        this.sequence = [];
        this.targetSequence = ['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft', 'KeyP'];
        this.showInput = false;
        this.password = '';
        this.newClickCount = '';
        this.init();
    }

    init() {
        document.addEventListener('keydown', (event) => {
            if (event.target.tagName === 'INPUT' || this.showInput) return;
            this.handleKeyPress(event.code);
        });

        document.addEventListener('keydown', (event) => {
            if (event.code === 'Space' && window.gameState.dodgeWindow) {
                event.preventDefault();
                window.gameLogic?.handleDodge();
            }
        });
    }

    handleKeyPress(keyCode) {
        if (this.targetSequence.includes(keyCode)) {
            this.sequence.push(keyCode);
            
            if (this.sequence.length === this.targetSequence.length) {
                const isCorrect = this.sequence.every((key, i) => key === this.targetSequence[i]);
                if (isCorrect) {
                    this.activateCheat();
                }
                this.sequence = [];
            } else if (this.sequence.length > this.targetSequence.length) {
                this.sequence = this.sequence.slice(-this.targetSequence.length);
            }
        } else {
            this.sequence = [];
        }
    }

    activateCheat() {
        this.showInput = true;
        window.gameState.showCheatInput = true;
        console.log('Cheat code activé! Entrez le mot de passe.');
    }

    submitCheat() {
        if (this.password === 'ClickControl') {
            const newCount = parseInt(this.newClickCount);
            if (!isNaN(newCount) && newCount >= 0) {
                window.gameState.clickCount = newCount;
                
                // Recalculer transformation
                window.gameState.transformationLevel = 0;
                for (let i = 0; i < window.gameState.transformationThresholds.length; i++) {
                    if (newCount >= window.gameState.transformationThresholds[i]) {
                        window.gameState.transformationLevel = i + 1;
                    }
                }
                
                window.gameState.updateMaxHP();
                
                // Redémarrer les systèmes de spawn après cheat
                if (window.gameLogic) {
                    window.gameLogic.cleanup();
                    window.gameLogic = new GameLogic();
                }
                
                window.audioManager?.playCheatSuccess();
                console.log(`Cheat réussi! Clics définis à: ${newCount}`);
            }
        } else if (this.password === 'EggFrenzy') {
            // Spawn 4 œufs instantanément
            for (let i = 0; i < 4; i++) {
                window.gameState.addEgg();
            }
            window.audioManager?.playCheatSuccess();
            console.log('Cheat EggFrenzy activé! 4 œufs générés!');
        } else if (this.password === 'PVHealAllExec') {
            // Soigner complètement la barre de vie
            window.gameState.playerHP = window.gameState.maxHP;
            window.audioManager?.playCheatSuccess();
            console.log('Cheat PVHealAllExec activé! Vie complètement restaurée!');
        } else {
            window.audioManager?.playCheatError();
            console.log('Mot de passe incorrect!');
        }
        
        this.closeCheat();
    }

    closeCheat() {
        this.showInput = false;
        window.gameState.showCheatInput = false;
        this.password = '';
        this.newClickCount = '';
        this.sequence = [];
    }

    getSequenceDisplay() {
        return this.sequence.map(key => 
            key.replace('Arrow', '').replace('Key', '')
        ).join(' ');
    }
}

// Instance globale
window.cheatSystem = new CheatSystem();
