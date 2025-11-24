class ColorModeManager {
    constructor() {
        this.modes = ['light', 'dark', 'blue', 'green'];
        this.modeNames = {
            light: '☀️ Clair',
            dark: '🌙 Sombre',
            blue: '🔵 Bleu',
            green: '🟢 Vert'
        };
        this.modeColors = {
            light: ['#c81717', '#ff8888'],
            dark: ['#c800a1', '#232d3b'],
            blue: ['#1e78ff', '#0a1a30'],
            green: ['#2ecc71', '#E8F4E5']
        };
        this.currentMode = this.loadMode();
        this.modeMenu = null;
        this.isMenuOpen = false;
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
            const btnContainer = document.createElement('div');
            btnContainer.style.display = 'flex';
            btnContainer.style.alignItems = 'center';
            btnContainer.style.justifyContent = 'flex-start';
            btnContainer.style.marginBottom = '0.7rem';
            btnContainer.style.padding = '0.9rem 1.2rem';
            btnContainer.style.border = '2px solid #ccc';
            btnContainer.style.borderRadius = '8px';
            btnContainer.style.backgroundColor = '#f5f5f5';
            btnContainer.style.cursor = 'pointer';
            btnContainer.style.transition = 'all 0.2s ease';

            // Aperçu de couleur avec dégradé
            const colorPreview = document.createElement('div');
            colorPreview.style.width = '24px';
            colorPreview.style.height = '24px';
            colorPreview.style.borderRadius = '50%';
            colorPreview.style.marginRight = '12px';
            colorPreview.style.border = '2px solid #999';
            colorPreview.style.flexShrink = '0';
            colorPreview.style.background = `linear-gradient(135deg, ${this.modeColors[mode][0]} 0%, ${this.modeColors[mode][1]} 100%)`;

            // Texte du bouton
            const btn = document.createElement('span');
            btn.textContent = this.modeNames[mode];
            btn.setAttribute('data-mode', mode);
            btn.style.fontSize = '1rem';
            btn.style.fontWeight = 'bold';
            btn.style.flex = '1';
            btn.style.textAlign = 'left';

            btnContainer.appendChild(colorPreview);
            btnContainer.appendChild(btn);

            // Surligner le mode actif
            if (mode === this.currentMode) {
                btnContainer.style.backgroundColor = '#c81717';
                btnContainer.style.color = '#fff';
                btnContainer.style.borderColor = '#c81717';
                btn.style.color = '#fff';
            }

            btnContainer.addEventListener('mouseover', () => {
                if (mode !== this.currentMode) {
                    btnContainer.style.backgroundColor = '#e0e0e0';
                }
            });

            btnContainer.addEventListener('mouseout', () => {
                if (mode !== this.currentMode) {
                    btnContainer.style.backgroundColor = '#f5f5f5';
                }
            });

            btnContainer.addEventListener('click', () => {
                this.setMode(mode);
                this.hideKeyboardMenu();
            });

            box.appendChild(btnContainer);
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
            this.isMenuOpen = true;
            this.updateMenuState();
        }
    }

    hideKeyboardMenu() {
        const modal = document.getElementById('mode-menu-modal');
        if (modal) {
            modal.style.display = 'none';
            this.isMenuOpen = false;
        }
    }

    toggleKeyboardMenu() {
        if (this.isMenuOpen) {
            this.hideKeyboardMenu();
        } else {
            this.showKeyboardMenu();
        }
    }

    updateMenuState() {
        const buttons = document.querySelectorAll('#mode-menu-modal span[data-mode]');
        const containers = document.querySelectorAll('#mode-menu-modal div[style*="flex"]');
        
        buttons.forEach((btn, index) => {
            const mode = btn.getAttribute('data-mode');
            const container = containers[index];
            
            if (mode === this.currentMode) {
                container.style.backgroundColor = '#c81717';
                btn.style.color = '#fff';
                container.style.borderColor = '#c81717';
            } else {
                container.style.backgroundColor = '#f5f5f5';
                btn.style.color = '#333';
                container.style.borderColor = '#ccc';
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
            e.preventDefault();
            e.stopPropagation();
            this.toggleKeyboardMenu();
        });

        topBar.appendChild(button);
    }

    setupKeyboardShortcut() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'm' || e.key === 'M') {
                e.preventDefault();
                this.toggleKeyboardMenu();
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
