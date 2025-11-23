class GameState {
    constructor() {
        // États principaux
        this.clickCount = 0;
        this.transformationLevel = 0;
        this.playerHP = 50;
        this.maxHP = 50;
        this.clickMultiplier = 1;
        this.multiplierTimeLeft = 0;
        
        // États des bonus
        this.activeBonus = null;
        this.bonusTimeLeft = 0;
        this.autoClicker = false;
        this.frozenDragonfly = false;
        
        // Collections d'objets
        this.eggs = [];
        this.rubySpells = [];
        this.blueOrbs = [];
        this.scales = [];
        
        // États visuels
        this.isGlowing = false;
        this.showLevelUp = false;
        this.takingDamage = false;
        this.showDamageIndicator = false;
        
        // Système de dodge
        this.showDodgePrompt = false;
        this.activeScale = null;
        this.dodgeWindow = false;
        
        // Modal de bonus
        this.showBonusChoice = false;
        this.bonusChoices = [];
        
        // Système de cheat
        this.showCheatInput = false;
        
        // Compteurs pour les IDs
        this.nextEggId = 0;
        this.nextRubyId = 0;
        this.nextOrbId = 0;
        this.nextScaleId = 0;
        
        // Configuration des bonus
        this.bonusList = [
            { id: 'egg-boost', name: 'Pluie d\'œufs', desc: 'Les œufs apparaissent plus souvent pendant 120s', duration: 120 },
            { id: 'freeze-dragonfly', name: 'Libellule figée', desc: 'La libellule reste immobile pendant 10s toutes les 5 minutes', duration: 600 },
            { id: 'auto-clicker', name: 'Clic automatique', desc: 'Un clic s\'ajoute toutes les 2 secondes pendant 60s', duration: 60 },
            { id: 'triple-clicks', name: 'Clics triples', desc: 'Vos clics comptent triple pendant 8s', duration: 8 },
            { id: 'blue-orbs', name: 'Orbes magiques', desc: 'Des orbes bleus tombent du ciel (50 clics chacun) pendant 90s', duration: 90 }
        ];

        // Seuils de transformation
        this.transformationThresholds = [5, 20, 50, 100, 200, 500];
    }

    // Getters pour les propriétés calculées
    getSize() {
        const sizes = ['200px', '300px', '400px', '450px', '400px', '350px', '250px'];
        return sizes[this.transformationLevel] || '200px';
    }

    getTransformationClass() {
        const classes = ['', 'super-saiyan-1', 'super-saiyan-2', 'super-saiyan-3', 
                        'ultra-instinct', 'crimson-dragon', 'azur-scales'];
        return classes[this.transformationLevel] || '';
    }

    getTransformationLabel() {
        const labels = [null, 'SUPER SAIYAN 1', 'SUPER SAIYAN 2', 'SUPER SAIYAN 3', 
                       'ULTRA INSTINCT', 'CRIMSON DRAGON', 'AZUR SCALES'];
        return labels[this.transformationLevel];
    }

    getLevelClass() {
        return this.transformationLevel >= 2 ? `level-${this.transformationLevel}` : '';
    }

    getEggSpawnRate() {
        let baseRate = 0.025 + (this.transformationLevel * 0.012);
        if (this.activeBonus?.id === 'egg-boost') {
            baseRate *= 3.5;
        }
        return Math.min(baseRate, 0.15);
    }

    getHPBarWidth() {
        return Math.max(0, Math.min(100, (this.playerHP / this.maxHP) * 100));
    }

    getHPBarColor() {
        const percentage = this.playerHP / this.maxHP;
        if (percentage > 0.7) return '#4CAF50';
        if (percentage > 0.4) return '#FF9800';
        return '#F44336';
    }

    // Méthodes de mise à jour
    updateClickCount(amount) {
        this.clickCount += amount;
        this.checkTransformation();
        this.updateMaxHP();
    }

    checkTransformation() {
        for (let i = 0; i < this.transformationThresholds.length; i++) {
            if (this.clickCount >= this.transformationThresholds[i] && this.transformationLevel <= i) {
                this.transformationLevel = i + 1;
                window.audioManager?.playTransformation();
                return true;
            }
        }
        return false;
    }

    updateMaxHP() {
        const newMaxHP = 50 + Math.floor(this.clickCount / 200) * 10;
        if (newMaxHP > this.maxHP) {
            const hpIncrease = newMaxHP - this.maxHP;
            this.maxHP = newMaxHP;
            this.playerHP += hpIncrease;
            this.showLevelUp = true;
            setTimeout(() => this.showLevelUp = false, 2000);
        }
    }

    takeDamage(amount) {
        this.playerHP = Math.max(0, this.playerHP - amount);
        this.takingDamage = true;
        this.showDamageIndicator = true;
        
        setTimeout(() => this.takingDamage = false, 500);
        setTimeout(() => this.showDamageIndicator = false, 2000);
    }

    // Gestion des objets
    addEgg() {
        if (this.eggs.length >= 4) return false;
        
        const newEgg = {
            id: this.nextEggId++,
            x: Math.random() * 80 + 10,
            y: Math.random() * 80 + 10,
            createdAt: Date.now()
        };
        
        this.eggs.push(newEgg);
        
        // Les œufs durent maintenant 4 secondes
        setTimeout(() => {
            this.eggs = this.eggs.filter(egg => egg.id !== newEgg.id);
        }, 4000);
        
        return true;
    }

    addRubySpell() {
        if (this.rubySpells.length >= 1) return false;
        
        const newRuby = {
            id: this.nextRubyId++,
            x: Math.random() * 85 + 7.5,
            y: Math.random() * 85 + 7.5,
            createdAt: Date.now()
        };
        
        this.rubySpells.push(newRuby);
        
        setTimeout(() => {
            this.rubySpells = this.rubySpells.filter(ruby => ruby.id !== newRuby.id);
        }, 10000);
        
        return true;
    }

    addBlueOrb() {
        const newOrb = {
            id: this.nextOrbId++,
            x: Math.random() * 90 + 5,
            y: -50,
            createdAt: Date.now()
        };
        
        this.blueOrbs.push(newOrb);
        
        setTimeout(() => {
            this.blueOrbs = this.blueOrbs.filter(orb => orb.id !== newOrb.id);
        }, 3500);
        
        return true;
    }

    // Nouvelle méthode pour ajouter une écaille
    addScale() {
        const newScale = {
            id: this.nextScaleId++,
            x: Math.random() * 90 + 5,
            y: Math.random() * 90 + 5,
            createdAt: Date.now(),
            dodged: false
        };
        
        this.scales.push(newScale);
        this.activeScale = newScale;
        
        return newScale;
    }

    // Reset
    reset() {
        this.clickCount = 0;
        this.transformationLevel = 0;
        this.playerHP = 50;
        this.maxHP = 50;
        this.clickMultiplier = 1;
        this.multiplierTimeLeft = 0;
        this.activeBonus = null;
        this.bonusTimeLeft = 0;
        this.autoClicker = false;
        this.frozenDragonfly = false;
        this.eggs = [];
        this.rubySpells = [];
        this.blueOrbs = [];
        this.scales = [];
        this.isGlowing = false;
        this.showDodgePrompt = false;
        this.activeScale = null;
        this.dodgeWindow = false;
        this.showBonusChoice = false;
        this.bonusChoices = [];
        this.showCheatInput = false;
    }
}

// Instance globale
window.gameState = new GameState();
