class BlurToggle {
    constructor() {
        this.isBlurActive = localStorage.getItem('wns-blur-mode') === 'true';
        this.revealedSections = new Set();
        this.init();
    }

    init() {
        const button = document.getElementById('blurToggleBtn');
        if (!button) return;

        // Appliquer le blur au chargement s'il était actif
        if (this.isBlurActive) {
            this.enableBlur();
        }

        // Bouton toggle
        button.addEventListener('click', () => {
            this.isBlurActive ? this.disableBlur() : this.enableBlur();
        });

        // Écouter les événements de scroll et hover
        this.setupAutoReveal();
    }

    enableBlur() {
        this.isBlurActive = true;
        document.body.classList.add('blur-active');
        document.getElementById('blurToggleBtn').textContent = '👁️ Flou ✓';
        localStorage.setItem('wns-blur-mode', 'true');
        this.setupBlurInteractivity();
    }

    disableBlur() {
        this.isBlurActive = false;
        document.body.classList.remove('blur-active');
        document.getElementById('blurToggleBtn').textContent = '👁️ Flou';
        localStorage.setItem('wns-blur-mode', 'false');
        this.removeBlurInteractivity();
    }

    setupBlurInteractivity() {
        const scenes = document.querySelectorAll('.scene');
        scenes.forEach((scene, index) => {
            scene.addEventListener('mouseenter', () => {
                this.revealSection(index);
            });

            scene.addEventListener('mouseleave', () => {
                this.unrevealsection(index);
            });
        });
    }

    removeBlurInteractivity() {
        const scenes = document.querySelectorAll('.scene');
        scenes.forEach(scene => {
            scene.style.filter = 'none';
        });
    }

    revealSection(index) {
        const scenes = document.querySelectorAll('.scene');
        if (scenes[index]) {
            scenes[index].style.filter = 'blur(0px)';
            this.revealedSections.add(index);
        }
    }

    unrevealsection(index) {
        const scenes = document.querySelectorAll('.scene');
        if (scenes[index] && !this.isScrollingNearby(scenes[index])) {
            scenes[index].style.filter = 'blur(5px)';
            this.revealedSections.delete(index);
        }
    }

    isScrollingNearby(element) {
        const rect = element.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
    }

    setupAutoReveal() {
        window.addEventListener('scroll', () => {
            if (!this.isBlurActive) return;

            const scenes = document.querySelectorAll('.scene');
            scenes.forEach((scene, index) => {
                if (this.isScrollingNearby(scene)) {
                    this.revealSection(index);
                } else if (!scene.matches(':hover')) {
                    this.unrevealsection(index);
                }
            });
        }, { passive: true });
    }
}

// Initialiser le blur toggle
const blurToggle = new BlurToggle();
