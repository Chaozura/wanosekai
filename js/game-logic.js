class GameLogic {
    constructor() {
        this.timers = new Map();
        this.intervals = new Map();
        this.spawningActive = false;
        this.init();
    }

    init() {
        if (!this.spawningActive) {
            this.spawningActive = true;
            this.startEggSpawning();
            this.startRubySpawning();
            this.startTimerUpdates();
            console.log('GameLogic initialisé - spawn démarré');
        }
    }

    // Gestion des clics
    handleDragonflyClick() {
        let actualClicks = window.gameState.clickMultiplier;
        
        if (window.gameState.activeBonus?.id === 'triple-clicks') {
            actualClicks *= 3;
        }
        
        window.gameState.updateClickCount(actualClicks);
        window.gameState.isGlowing = true;
        
        const wasTransformation = window.gameState.checkTransformation();
        
        if (!wasTransformation) {
            window.audioManager?.playSparkle(window.gameState.transformationLevel);
        }
        
        setTimeout(() => {
            window.gameState.isGlowing = false;
        }, 700);

        this.createParticles();
    }

    handleEggClick(eggId) {
        window.gameState.eggs = window.gameState.eggs.filter(egg => egg.id !== eggId);
        
        const newMultiplier = Math.min(window.gameState.clickMultiplier * 2, 8);
        window.gameState.clickMultiplier = newMultiplier;
        window.gameState.multiplierTimeLeft = 5;
        
        window.audioManager?.playEggClick();
        
        console.log(`Œuf cliqué! Multiplicateur: x${newMultiplier} pendant 5s`);
    }

    handleRubySpellClick(rubyId) {
        window.gameState.rubySpells = window.gameState.rubySpells.filter(ruby => ruby.id !== rubyId);
        
        const shuffled = [...window.gameState.bonusList].sort(() => 0.5 - Math.random());
        const choices = shuffled.slice(0, 3);
        
        window.gameState.showBonusChoice = true;
        window.gameState.bonusChoices = choices;
        
        window.audioManager?.playRubySpell();
    }

    handleBlueOrbClick(orbId) {
        window.gameState.blueOrbs = window.gameState.blueOrbs.filter(orb => orb.id !== orbId);
        window.gameState.updateClickCount(50);
        window.audioManager?.playBlueOrb();
    }

    selectBonus(bonus) {
        window.gameState.activeBonus = bonus;
        window.gameState.bonusTimeLeft = bonus.duration;
        window.gameState.showBonusChoice = false;
        
        if (bonus.id === 'auto-clicker') {
            window.gameState.autoClicker = true;
            this.startAutoClicker();
        } else if (bonus.id === 'blue-orbs') {
            this.startBlueOrbSpawning();
        } else if (bonus.id === 'freeze-dragonfly') {
            this.startPeriodicFreeze();
        }
        
        console.log(`Bonus activé: ${bonus.name} pour ${bonus.duration}s`);
    }

    // Système de dodge
    handleDodge() {
        if (!window.gameState.dodgeWindow || !window.gameState.activeScale) return;

        window.gameState.activeScale.dodged = true;
        window.gameState.showDodgePrompt = false;
        window.gameState.dodgeWindow = false;
        
        window.audioManager?.playDodgeSuccess();
        
        setTimeout(() => {
            window.gameState.scales = window.gameState.scales.filter(
                scale => scale.id !== window.gameState.activeScale.id
            );
            window.gameState.activeScale = null;
        }, 300);
    }

    // Spawning systems
    startEggSpawning() {
        if (this.intervals.has('eggSpawning')) return;
        
        const spawnEgg = () => {
            if (!this.spawningActive) return;
            
            const eggChance = window.gameState.getEggSpawnRate();
            
            if (Math.random() < eggChance) {
                const success = window.gameState.addEgg();
                if (success) {
                    console.log('Œuf spawné!');
                }
            }
            
            // Programmer le prochain spawn
            const timeout = setTimeout(spawnEgg, 1500 + Math.random() * 1000);
            this.timers.set('eggSpawn_' + Date.now(), timeout);
        };
        
        // Démarrer après 3 secondes
        const initialTimeout = setTimeout(spawnEgg, 3000);
        this.intervals.set('eggSpawning', initialTimeout);
    }

    startRubySpawning() {
        if (this.intervals.has('rubySpawning')) return;
        
        const spawnRuby = () => {
            if (!this.spawningActive) return;
            
            const rubyChance = 0.08 + (window.gameState.transformationLevel * 0.03);
            
            if (Math.random() < rubyChance) {
                const success = window.gameState.addRubySpell();
                if (success) {
                    console.log('Ruby spawné!');
                }
            }
            
            // Programmer le prochain spawn
            const timeout = setTimeout(spawnRuby, 8000 + Math.random() * 7000);
            this.timers.set('rubySpawn_' + Date.now(), timeout);
        };
        
        // Démarrer après 5 secondes
        const initialTimeout = setTimeout(spawnRuby, 5000);
        this.intervals.set('rubySpawning', initialTimeout);
    }

    startBlueOrbSpawning() {
        if (this.intervals.has('blueOrbs')) return;
        
        const interval = setInterval(() => {
            if (window.gameState.activeBonus?.id === 'blue-orbs') {
                window.gameState.addBlueOrb();
            } else {
                clearInterval(interval);
                this.intervals.delete('blueOrbs');
            }
        }, 1800);
        
        this.intervals.set('blueOrbs', interval);
    }

    startScaleAttacks() {
        if (window.gameState.transformationLevel !== 6) return;
        if (this.intervals.has('scales')) return;

        const scheduleNextScale = () => {
            const delay = (Math.random() * 6000) + 9000;
            
            const timeout = setTimeout(() => {
                if (window.gameState.transformationLevel === 6) {
                    this.launchScaleAttack();
                    scheduleNextScale();
                } else {
                    this.intervals.delete('scales');
                }
            }, delay);
            
            this.intervals.set('scales', timeout);
        };
        
        scheduleNextScale();
    }

    launchScaleAttack() {
        const scale = window.gameState.addScale();
        window.audioManager?.playScaleShoot();
        
        setTimeout(() => {
            if (window.gameState.activeScale?.id === scale.id) {
                window.gameState.showDodgePrompt = true;
                window.gameState.dodgeWindow = true;
                
                setTimeout(() => {
                    if (window.gameState.dodgeWindow && window.gameState.activeScale?.id === scale.id) {
                        window.gameState.takeDamage(5);
                        console.log("Touché par l'écaille! -5 PV");
                    }
                    
                    window.gameState.showDodgePrompt = false;
                    window.gameState.dodgeWindow = false;
                    window.gameState.activeScale = null;
                    
                    setTimeout(() => {
                        window.gameState.scales = window.gameState.scales.filter(s => s.id !== scale.id);
                    }, 600);
                }, 1200);
            }
        }, 1800);
    }

    startAutoClicker() {
        if (this.intervals.has('autoClicker')) return;
        
        const interval = setInterval(() => {
            if (window.gameState.autoClicker && window.gameState.activeBonus?.id === 'auto-clicker') {
                window.gameState.updateClickCount(1);
            } else {
                clearInterval(interval);
                this.intervals.delete('autoClicker');
            }
        }, 2200);
        
        this.intervals.set('autoClicker', interval);
    }

    startPeriodicFreeze() {
        if (this.intervals.has('freeze')) return;
        
        const interval = setInterval(() => {
            if (window.gameState.activeBonus?.id === 'freeze-dragonfly') {
                window.gameState.frozenDragonfly = true;
                setTimeout(() => {
                    window.gameState.frozenDragonfly = false;
                }, 12000);
            } else {
                clearInterval(interval);
                this.intervals.delete('freeze');
            }
        }, 300000);
        
        this.intervals.set('freeze', interval);
    }

    startTimerUpdates() {
        setInterval(() => {
            if (window.gameState.multiplierTimeLeft > 0) {
                window.gameState.multiplierTimeLeft--;
                if (window.gameState.multiplierTimeLeft <= 0) {
                    window.gameState.clickMultiplier = 1;
                }
            }
            
            if (window.gameState.bonusTimeLeft > 0) {
                window.gameState.bonusTimeLeft--;
                if (window.gameState.bonusTimeLeft <= 0) {
                    window.gameState.activeBonus = null;
                    window.gameState.autoClicker = false;
                    window.gameState.frozenDragonfly = false;
                }
            }
            
            // Démarrer les attaques d'écailles si niveau 6
            if (window.gameState.transformationLevel === 6 && !this.intervals.has('scales')) {
                this.startScaleAttacks();
            }
        }, 1000);
    }

    createParticles() {
        const container = document.querySelector('.dragonfly-container');
        if (!container) return;
        
        const particleCount = 10 + (window.gameState.transformationLevel * 6);
        const colors = ['#FFD700', '#00BFFF', '#FF4500', '#E6E6FA', '#DC143C', '#00BFFF'];
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'sparkle-particle';
            
            const angle = (i / particleCount) * 2 * Math.PI + Math.random() * 0.5;
            const distance = (60 + Math.random() * 80) * (window.gameState.transformationLevel + 1);
            const dx = Math.cos(angle) * distance;
            const dy = Math.sin(angle) * distance;
            
            particle.style.setProperty('--dx', dx + 'px');
            particle.style.setProperty('--dy', dy + 'px');
            particle.style.left = '50%';
            particle.style.top = '50%';
            particle.style.background = colors[Math.min(window.gameState.transformationLevel, colors.length - 1)];
            particle.style.boxShadow = `0 0 8px ${colors[Math.min(window.gameState.transformationLevel, colors.length - 1)]}`;
            
            container.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 800);
        }
    }

    cleanup() {
        this.spawningActive = false;
        
        this.intervals.forEach((interval, key) => {
            clearInterval(interval);
            clearTimeout(interval);
        });
        this.intervals.clear();
        
        this.timers.forEach((timer, key) => {
            clearTimeout(timer);
        });
        this.timers.clear();
        
        console.log('GameLogic nettoyé');
    }
}

// Instance globale
window.gameLogic = new GameLogic();
