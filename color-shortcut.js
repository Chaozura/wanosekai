class ColorModeManager {
    constructor() {
        this.modes = ['light', 'dark', 'blue', 'green'];
        this.modeNames = {
            light: '☀️ Clair',
            dark: '🌙 Sombre',
            blue: '🔵 Bleu',
            green: '🟢 Vert'
        };
        this.currentMode = this.loadMode();
        this.modeMenu = null;
        this.init();
    }

    loadMode() {
        return localStorage.getItem('wns-color-mode') || 'light';
    }

    saveMode(mode) {
        localStorage.setItem('wns-color-mode', mode);
    }

    setMode(mode) {
        if (!this.modes.includes(mode)) return;

        document.body.classList.remove('dark-mode', 'bluemode', 'greenmode');
        
        document.getElementById('clair-css')?.setAttribute('disabled', '');
        document.getElementById('darkmode-css')?.setAttribute('disabled', '');
        document.getElementById('bluemode-css')?.setAttribute('disabled', '');
        document.getElementById('greenmode-css')?.setAttribute('disabled', '');

        switch(mode) {
            case 'dark':
                document.body.classList.add('dark-mode');
                document.getElementById('darkmode-css')?.removeAttribute('disabled');
                break;
            case 'blue':
                document.body.classList.add('bluemode');
                document.getElementById('bluemode-css')?.removeAttribute('disabled');
                break;
            case 'green':
                document.body.classList.add('greenmode');
                document.getElementById('greenmode-css')?.removeAttribute('disabled');
                break;
            case 'light':
            default:
                document.getElementById('clair-css')?.removeAttribute('disabled');
        }

        this.currentMode = mode;
        this.saveMode(mode);
        this.playClickSound();
        this.updateMenuState();
    }

    playClickSound() {
        const sound = document.getElementById('clickSound');
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(() => {});
        }
    }

    createKeyboardMenu() {
        if (document.getElementById('mode-menu-modal')) {
            return;
        }

        const modal = document.createElement('div');
        modal.id = 'mode-menu-modal';
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
        modal.style.zIndex = '9999';
        modal.style.justifyContent = 'center';
        modal.style.alignItems = 'center';
        modal.style.display = 'none';
        modal.style.flexDirection = 'column';

        const box = document.createElement('div');
        box.style.backgroundColor = '#fff';
        box.style.borderRadius = '12px';
        box.style.padding = '2rem';
        box.style.textAlign = 'center';
        box.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        box.style.minWidth = '300px';

        const title = document.createElement('h2');
        title.textContent = 'Sélectionnez un thème';
        title.style.marginTop = '0';
        title.style.marginBottom = '1.5rem';
        title.style.color = '#333';
        box.appendChild(title);

        this.modes.forEach(mode => {
            const btn = document.createElement('button');
            btn.textContent = this.modeNames[mode];
            btn.setAttribute('data-mode', mode);
            btn.style.display = 'block';
            btn.style.width = '100%';
            btn.style.padding = '0.9rem 1.2rem';
            btn.style.marginBottom = '0.7rem';
            btn.style.border = '2px solid #ccc';
            btn.style.borderRadius = '8px';
            btn.style.backgroundColor = '#f5f5f5';
            btn.style.cursor = 'pointer';
            btn.style.fontSize = '1rem';
            btn.style.fontWeight = 'bold';
            btn.style.transition = 'all 0.2s ease';

            if (mode === this.currentMode) {
                btn.style.backgroundColor = '#c81717';
                btn.style.color = '#fff';
                btn.style.borderColor = '#c81717';
            }

            btn.addEventListener('mouseover', () => {
                if (mode !== this.currentMode) {
                    btn.style.backgroundColor = '#e0e0e0';
                }
            });

            btn.addEventListener('mouseout', () => {
                if (mode !== this.currentMode) {
                    btn.style.backgroundColor = '#f5f5f5';
                }
            });

            btn.addEventListener('click', () => {
                this.setMode(mode);
                this.hideKeyboardMenu();
            });

            box.appendChild(btn);
        });

        const closeBtn = document.createElement('button');
        closeBtn.textContent = 'Fermer (ESC)';
        closeBtn.style.display = 'block';
        closeBtn.style.width = '100%';
        closeBtn.style.padding = '0.7rem 1.2rem';
        closeBtn.style.marginTop = '1rem';
        closeBtn.style.border = '1px solid #999';
        closeBtn.style.borderRadius = '8px';
        closeBtn.style.backgroundColor = '#f0f0f0';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.fontSize = '0.9rem';
        closeBtn.style.transition = 'all 0.2s ease';

        closeBtn.addEventListener('click', () => {
            this.hideKeyboardMenu();
        });

        box.appendChild(closeBtn);
        
        modal.appendChild(box);
        modal.style.display = 'flex';
        document.body.appendChild(modal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hideKeyboardMenu();
            }
        });
    }

    showKeyboardMenu() {
        const modal = document.getElementById('mode-menu-modal');
        if (modal) {
            modal.style.display = 'flex';
            this.updateMenuState();
        }
    }

    hideKeyboardMenu() {
        const modal = document.getElementById('mode-menu-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    updateMenuState() {
        const buttons = document.querySelectorAll('#mode-menu-modal button[data-mode]');
        buttons.forEach(btn => {
            const mode = btn.getAttribute('data-mode');
            if (mode === this.currentMode) {
                btn.style.backgroundColor = '#c81717';
                btn.style.color = '#fff';
                btn.style.borderColor = '#c81717';
            } else {
                btn.style.backgroundColor = '#f5f5f5';
                btn.style.color = '#333';
                btn.style.borderColor = '#ccc';
            }
        });
    }

    createThemesButton() {
        if (document.getElementById('themesBtn')) {
            return;
        }

        const topBar = document.querySelector('.chapter-top-bar');
        if (!topBar) {
            console.warn('⚠️ Barre de navigation non trouvée');
            return;
        }

        const button = document.createElement('button');
        button.id = 'themesBtn';
        button.className = 'home-btn';
        button.textContent = '🎨 Thèmes';
        button.title = 'Changer le thème (ou appuyez sur M)';
        button.type = 'button';
        button.style.cursor = 'pointer';

        button.addEventListener('click', (e) => {
            e.stopPropagation();
            this.showKeyboardMenu();
        });

        topBar.appendChild(button);
    }

    setupKeyboardShortcut() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'm' || e.key === 'M') {
                e.preventDefault();
                this.showKeyboardMenu();
            }
            
            if (e.key === 'Escape') {
                this.hideKeyboardMenu();
            }
        });
    }

    init() {
        this.createKeyboardMenu();
        this.createThemesButton();
        this.setupKeyboardShortcut();
        this.setMode(this.currentMode);

        console.log('✅ Gestionnaire de thèmes initialisé');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        new ColorModeManager();
    }, 100);
});
