class BlurToggle {
    constructor() {
        this.isBlurActive = localStorage.getItem('wns-blur-mode') === 'true';
        this.revealedLines = new Set();
        this.init();
    }

    init() {
        const button = document.getElementById('blurToggleBtn');
        if (!button) return;

        // Collecter tous les éléments de dialogue
        this.collectDialogueElements();

        // Appliquer le blur au chargement s'il était actif
        if (this.isBlurActive) {
            this.enableBlur();
        }

        // Bouton toggle
        button.addEventListener('click', () => {
            this.isBlurActive ? this.disableBlur() : this.enableBlur();
        });

        // Écouter les événements de scroll
        this.setupScrollTracking();
    }

    collectDialogueElements() {
        this.dialogueLines = [];
        const dialogues = document.querySelectorAll('.dialogue');
        
        dialogues.forEach(dialogue => {
            const children = dialogue.querySelectorAll('span, br');
            children.forEach(el => {
                if (el.tagName === 'SPAN' || el.tagName === 'BR') {
                    this.dialogueLines.push(el);
                }
            });
        });
    }

    enableBlur() {
        this.isBlurActive = true;
        document.body.classList.add('blur-active');
        document.getElementById('blurToggleBtn').textContent = '👁️ Flou ✓';
        localStorage.setItem('wns-blur-mode', 'true');
        this.applyBlurToAllLines();
        this.updateVisibleLines();
    }

    disableBlur() {
        this.isBlurActive = false;
        document.body.classList.remove('blur-active');
        document.getElementById('blurToggleBtn').textContent = '👁️ Flou';
        localStorage.setItem('wns-blur-mode', 'false');
        this.removeBlurFromAllLines();
    }

    applyBlurToAllLines() {
        this.dialogueLines.forEach(line => {
            if (line.tagName === 'SPAN') {
                line.style.filter = 'blur(4px)';
                line.style.transition = 'filter 0.3s ease';
                line.style.userSelect = 'none';
            }
        });
    }

    removeBlurFromAllLines() {
        this.dialogueLines.forEach(line => {
            line.style.filter = 'none';
        });
    }

    setupScrollTracking() {
        window.addEventListener('scroll', () => {
            if (!this.isBlurActive) return;
            this.updateVisibleLines();
        }, { passive: true });
    }

    updateVisibleLines() {
        const viewportCenter = window.innerHeight / 2;
        let centerLineIndex = -1;

        // Trouver la ligne la plus proche du centre de l'écran
        this.dialogueLines.forEach((line, index) => {
            if (line.tagName !== 'SPAN') return;

            const rect = line.getBoundingClientRect();
            const lineCenter = rect.top + rect.height / 2;
            const distance = Math.abs(lineCenter - viewportCenter);

            if (centerLineIndex === -1 || distance < Math.abs(this.dialogueLines[centerLineIndex].getBoundingClientRect().top + this.dialogueLines[centerLineIndex].getBoundingClientRect().height / 2 - viewportCenter)) {
                centerLineIndex = index;
            }
        });

        // Réinitialiser tous les flous SAUF ceux déjà révélés
        this.dialogueLines.forEach((line, index) => {
            if (line.tagName === 'SPAN') {
                // Si la ligne n'a pas été révélée, appliquer le flou
                if (!this.revealedLines.has(index)) {
                    line.style.filter = 'blur(4px)';
                    line.style.opacity = '0.3';
                }
            }
        });

        // Révéler les 5 lignes pertinentes (précédentes, actuelle, suivantes)
        if (centerLineIndex !== -1) {
            const revealIndices = [
                centerLineIndex - 2,
                centerLineIndex - 1,
                centerLineIndex,
                centerLineIndex + 1,
                centerLineIndex + 2
            ];

            revealIndices.forEach(idx => {
                if (idx >= 0 && idx < this.dialogueLines.length && this.dialogueLines[idx].tagName === 'SPAN') {
                    this.dialogueLines[idx].style.filter = 'blur(0px)';
                    this.dialogueLines[idx].style.opacity = '1';
                    // Marquer cette ligne comme révélée
                    this.revealedLines.add(idx);
                }
            });
        }
    }
}

// Initialiser le blur toggle
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const blurToggle = new BlurToggle();
    }, 100);
});
