class AudioManager {
    constructor() {
        this.context = null;
        this.backgroundMusic = null;
        this.enabled = true;
        this.volume = 0.3;
        this.init();
    }

    init() {
        try {
            this.context = new (window.AudioContext || window.webkitAudioContext)();
            this.backgroundMusic = document.getElementById('backgroundMusic');
            if (this.backgroundMusic) {
                this.backgroundMusic.volume = this.volume;
                this.backgroundMusic.play().catch(() => {
                    console.log('Lecture automatique bloquée');
                });
            }
        } catch (error) {
            console.warn('AudioContext non supporté:', error);
        }
    }

    createTone(frequency, duration, type = 'sine', volume = 0.1) {
        if (!this.enabled || !this.context) return;

        try {
            const oscillator = this.context.createOscillator();
            const gainNode = this.context.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.context.destination);
            
            oscillator.frequency.setValueAtTime(frequency, this.context.currentTime);
            gainNode.gain.setValueAtTime(volume, this.context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + duration);
            
            oscillator.type = type;
            oscillator.start(this.context.currentTime);
            oscillator.stop(this.context.currentTime + duration);
        } catch (error) {
            console.warn('Erreur création son:', error);
        }
    }

    playSparkle(transformationLevel = 0) {
        const frequencies = [800, 1200, 1600, 2000, 2400, 2800, 3200];
        const freq = frequencies[Math.min(transformationLevel, frequencies.length - 1)];
        this.createTone(freq, 0.3, 'sine', 0.08);
        setTimeout(() => this.createTone(freq * 1.5, 0.2, 'sine', 0.05), 100);
    }

    playTransformation() {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createTone(200 + (i * 200), 0.4, 'sawtooth', 0.06);
                this.createTone(400 + (i * 150), 0.3, 'triangle', 0.04);
            }, i * 120);
        }
    }

    playEggClick() {
        this.createTone(1000, 0.15, 'triangle', 0.1);
        setTimeout(() => this.createTone(1500, 0.1, 'sine', 0.06), 80);
    }

    playRubySpell() {
        this.createTone(600, 0.4, 'sawtooth', 0.12);
        setTimeout(() => this.createTone(900, 0.3, 'square', 0.08), 150);
        setTimeout(() => this.createTone(1200, 0.2, 'sine', 0.05), 300);
    }

    playBlueOrb() {
        this.createTone(1200, 0.25, 'sine', 0.1);
        setTimeout(() => this.createTone(800, 0.15, 'triangle', 0.06), 100);
    }

    playScaleShoot() {
        this.createTone(400, 0.3, 'sawtooth', 0.08);
        setTimeout(() => this.createTone(800, 0.2, 'square', 0.05), 150);
    }

    playDodgeSuccess() {
        this.createTone(1000, 0.15, 'triangle', 0.08);
        setTimeout(() => this.createTone(1300, 0.1, 'sine', 0.05), 80);
    }

    playCheatSuccess() {
        const melody = [523, 659, 784]; // Do, Mi, Sol
        melody.forEach((freq, i) => {
            setTimeout(() => this.createTone(freq, 0.3, 'triangle', 0.08), i * 200);
        });
    }

    playCheatError() {
        this.createTone(200, 0.4, 'sawtooth', 0.12);
    }

    toggleMusic() {
        if (!this.backgroundMusic) return false;
        
        if (this.backgroundMusic.paused) {
            this.backgroundMusic.play();
            return true;
        } else {
            this.backgroundMusic.pause();
            return false;
        }
    }

    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        if (this.backgroundMusic) {
            this.backgroundMusic.volume = this.volume;
        }
    }

    setEnabled(enabled) {
        this.enabled = enabled;
    }
}

// Instance globale
window.audioManager = new AudioManager();
