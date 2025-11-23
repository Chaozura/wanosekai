/* =======================
   Raccourci Clavier Menu Couleurs - Version Panneau Pop-up
   ======================= */

const ColorShortcut = {
    colorModePanel: null,
    isMenuOpen: false,
    
    init() {
        // Créer le panneau pop-up
        this.createColorModePanel();
        
        // Configurer les événements
        this.setupKeyboardEvent();
        this.setupClickEvents();
        
        // Charger le mode initial
        this.loadInitialMode();
        
        console.log('✅ Raccourci clavier menu couleurs initialisé (touche C)');
    },
    
    createColorModePanel() {
        // Créer le panneau principal
        const colorModePanel = document.createElement('div');
        colorModePanel.id = 'colorModePanel';
        colorModePanel.className = 'color-mode-panel';
        colorModePanel.innerHTML = `
            <div class="color-mode-header">
                <h3>🎨 Sélection du thème</h3>
                <button id="toggleColorMode" class="color-mode-toggle">×</button>
            </div>
            <div class="color-mode-content">
                <div class="color-mode-options">
                    <div class="color-mode-option" data-mode="light">
                        <div class="mode-preview mode-preview-light"></div>
                        <div class="mode-info">
                            <div class="mode-title">🌞 Mode Clair</div>
                            <div class="mode-description">Thème lumineux et chaleureux</div>
                        </div>
                    </div>
                    <div class="color-mode-option" data-mode="dark">
                        <div class="mode-preview mode-preview-dark"></div>
                        <div class="mode-info">
                            <div class="mode-title">🌙 Mode Sombre</div>
                            <div class="mode-description">Thème sombre élégant</div>
                        </div>
                    </div>
                    <div class="color-mode-option" data-mode="blue">
                        <div class="mode-preview mode-preview-blue"></div>
                        <div class="mode-info">
                            <div class="mode-title">💙 Mode Bleu foncé</div>
                            <div class="mode-description">Thème bleu profond</div>
                        </div>
                    </div>
                    <div class="color-mode-option" data-mode="green">
                        <div class="mode-preview mode-preview-green"></div>
                        <div class="mode-info">
                            <div class="mode-title">🌿 Mode Vert</div>
                            <div class="mode-description">Thème nature apaisante</div>
                        </div>
                    </div>
                    <div class="color-mode-option" data-mode="auto">
                        <div class="mode-preview mode-preview-auto"></div>
                        <div class="mode-info">
                            <div class="mode-title">🖥️ Mode Auto</div>
                            <div class="mode-description">Suit les préférences système</div>
                        </div>
                    </div>
                </div>
                <div class="current-mode-info">
                    <div class="current-mode-label">Mode actuel :</div>
                    <div id="currentModeDisplay" class="current-mode-display">Mode Clair</div>
                </div>
            </div>
        `;

        // Ajouter le panneau au body
        document.body.appendChild(colorModePanel);
        
        this.colorModePanel = colorModePanel;
        
        // Ajouter les styles CSS
        this.addPanelStyles();
    },
    
    addPanelStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .color-mode-panel {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 400px;
                max-width: 90vw;
                max-height: 80vh;
                background: var(--bg-color, #fff);
                border: 2px solid var(--accent-color, #e74c3c);
                border-radius: 15px;
                z-index: 10000;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                display: none;
                flex-direction: column;
                overflow: hidden;
            }

            .color-mode-panel.open {
                display: flex;
                animation: colorPanelSlideIn 0.3s ease-out;
            }

            .color-mode-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px;
                background: var(--accent-color, #e74c3c);
                color: white;
                flex-shrink: 0;
            }

            .color-mode-header h3 {
                margin: 0;
                font-size: 18px;
                font-weight: bold;
            }

            .color-mode-toggle {
                background: none;
                border: none;
                color: white;
                font-size: 24px;
                cursor: pointer;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background 0.2s ease;
            }

            .color-mode-toggle:hover {
                background: rgba(255,255,255,0.2);
            }

            .color-mode-content {
                flex: 1;
                padding: 20px;
                overflow-y: auto;
            }

            .color-mode-options {
                display: flex;
                flex-direction: column;
                gap: 12px;
                margin-bottom: 20px;
            }

            .color-mode-option {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 15px;
                border: 2px solid transparent;
                border-radius: 10px;
                cursor: pointer;
                transition: all 0.2s ease;
                background: var(--secondary-bg, #f8f9fa);
            }

            .color-mode-option:hover {
                border-color: var(--accent-color, #e74c3c);
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            }

            .color-mode-option.active {
                border-color: var(--accent-color, #e74c3c);
                background: rgba(231, 76, 60, 0.1);
            }

            .mode-preview {
                width: 40px;
                height: 40px;
                border-radius: 8px;
                border: 2px solid #ddd;
                flex-shrink: 0;
                position: relative;
                overflow: hidden;
            }

            .mode-preview-light {
                background: linear-gradient(135deg, #fff6f0 0%, #ffcece 100%);
                border-color: #e74c3c;
            }

            .mode-preview-dark {
                background: linear-gradient(135deg, #232d3b 0%, #1a2332 100%);
                border-color: #c800a1;
            }

            .mode-preview-blue {
                background: linear-gradient(135deg, #11235a 0%, #1a2f65 100%);
                border-color: #185adb;
            }

            .mode-preview-green {
                background: linear-gradient(135deg, #E8F4E5 0%, #B8D8BE 100%);
                border-color: #2ecc71;
            }

            .mode-preview-auto {
                background: linear-gradient(45deg, #fff 0%, #fff 50%, #232d3b 50%, #232d3b 100%);
                border-color: #666;
            }

            .mode-info {
                flex: 1;
            }

            .mode-title {
                font-weight: bold;
                color: var(--text-color, #333);
                margin-bottom: 4px;
                font-size: 16px;
            }

            .mode-description {
                font-size: 12px;
                color: var(--text-color-light, #666);
                line-height: 1.3;
            }

            .current-mode-info {
                padding: 15px;
                background: var(--secondary-bg, #f0f0f0);
                border-radius: 8px;
                border: 1px solid var(--border-color, #ddd);
                text-align: center;
            }

            .current-mode-label {
                font-size: 12px;
                color: var(--text-color-light, #666);
                margin-bottom: 5px;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }

            .current-mode-display {
                font-weight: bold;
                color: var(--accent-color, #e74c3c);
                font-size: 16px;
            }

            /* Adaptations pour les thèmes */
            .dark-mode .color-mode-panel {
                background: #232d3b;
                border-color: #c800a1;
                color: #e0d8f6;
            }

            .dark-mode .color-mode-header {
                background: #c800a1;
            }

            .dark-mode .color-mode-option {
                background: #1a2332;
            }

            .dark-mode .color-mode-option:hover {
                border-color: #c800a1;
                background: rgba(200, 0, 161, 0.1);
            }

            .dark-mode .color-mode-option.active {
                border-color: #c800a1;
                background: rgba(200, 0, 161, 0.2);
            }

            .dark-mode .mode-title {
                color: #e0d8f6;
            }

            .dark-mode .mode-description {
                color: #b0a8c6;
            }

            .dark-mode .current-mode-info {
                background: #1a2332;
                border-color: #3a4a5c;
            }

            .dark-mode .current-mode-display {
                color: #c800a1;
            }

            .bluemode .color-mode-panel {
                background: #11235a;
                border-color: #185adb;
                color: #eaf6fb;
            }

            .bluemode .color-mode-header {
                background: #185adb;
            }

            .bluemode .color-mode-option {
                background: #1a2f65;
            }

            .bluemode .color-mode-option:hover {
                border-color: #185adb;
                background: rgba(24, 90, 219, 0.1);
            }

            .bluemode .color-mode-option.active {
                border-color: #185adb;
                background: rgba(24, 90, 219, 0.2);
            }

            .bluemode .mode-title {
                color: #eaf6fb;
            }

            .bluemode .mode-description {
                color: #b8d4ef;
            }

            .bluemode .current-mode-info {
                background: #1a2f65;
                border-color: #2a4f85;
            }

            .bluemode .current-mode-display {
                color: #185adb;
            }

            .greenmode .color-mode-panel {
                background: #E8F4E5;
                border-color: #2ecc71;
                color: #046307;
            }

            .greenmode .color-mode-header {
                background: #2ecc71;
            }

            .greenmode .color-mode-option {
                background: #f0f8ed;
            }

            .greenmode .color-mode-option:hover {
                border-color: #2ecc71;
                background: rgba(46, 204, 113, 0.1);
            }

            .greenmode .color-mode-option.active {
                border-color: #2ecc71;
                background: rgba(46, 204, 113, 0.2);
            }

            .greenmode .mode-title {
                color: #046307;
            }

            .greenmode .mode-description {
                color: #1b5e20;
            }

            .greenmode .current-mode-info {
                background: #f0f8ed;
                border-color: #c8e6c9;
            }

            .greenmode .current-mode-display {
                color: #2ecc71;
            }

            @keyframes colorPanelSlideIn {
                from {
                    opacity: 0;
                    transform: translate(-50%, -60%);
                }
                to {
                    opacity: 1;
                    transform: translate(-50%, -50%);
                }
            }

            /* Overlay pour fermer en cliquant en dehors */
            .color-mode-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.5);
                z-index: 9999;
                display: none;
            }

            .color-mode-overlay.open {
                display: block;
            }
        `;
        document.head.appendChild(style);
    },
    
    setupClickEvents() {
        // Fermer avec le bouton X
        document.getElementById('toggleColorMode').addEventListener('click', () => {
            this.closePanel();
        });
        
        // Événements click sur les options
        this.colorModePanel.querySelectorAll('.color-mode-option').forEach(option => {
            option.addEventListener('click', () => {
                const mode = option.getAttribute('data-mode');
                this.setColorMode(mode);
                this.updateActiveOption();
                this.updateCurrentModeDisplay();
            });
        });
        
        // Créer l'overlay pour fermer en cliquant en dehors
        const overlay = document.createElement('div');
        overlay.className = 'color-mode-overlay';
        overlay.addEventListener('click', () => this.closePanel());
        document.body.appendChild(overlay);
        this.overlay = overlay;
    },
    
    setupKeyboardEvent() {
        document.addEventListener('keydown', (e) => {
            // Don't interfere with piano on bam.html
            if (window.location.pathname.includes('bam.html')) {
                return;
            }
            
            if ((e.key === 'c' || e.key === 'C') && !this.isInputFocused()) {
                e.preventDefault();
                this.togglePanel();
            }
            
            if (e.key === 'Escape' && this.isMenuOpen) {
                e.preventDefault();
                this.closePanel();
            }
            
            // Navigation au clavier dans le panneau
            if (this.isMenuOpen) {
                this.handlePanelNavigation(e);
            }
        });
    },
    
    handlePanelNavigation(e) {
        const options = Array.from(this.colorModePanel.querySelectorAll('.color-mode-option'));
        const currentIndex = options.findIndex(opt => opt.classList.contains('keyboard-focus'));
        
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                this.updateKeyboardFocus(options, currentIndex + 1);
                break;
                
            case 'ArrowUp':
                e.preventDefault();
                this.updateKeyboardFocus(options, currentIndex - 1);
                break;
                
            case 'Enter':
            case ' ':
                e.preventDefault();
                const focusedOption = options[currentIndex] || options[0];
                if (focusedOption) {
                    focusedOption.click();
                }
                break;
        }
    },
    
    updateKeyboardFocus(options, newIndex) {
        // Retirer le focus actuel
        options.forEach(opt => opt.classList.remove('keyboard-focus'));
        
        // Calculer le nouvel index
        if (newIndex < 0) newIndex = options.length - 1;
        if (newIndex >= options.length) newIndex = 0;
        
        // Ajouter le focus au nouvel élément
        options[newIndex].classList.add('keyboard-focus');
        options[newIndex].scrollIntoView({ block: 'nearest' });
    },
    
    isInputFocused() {
        const activeElement = document.activeElement;
        return activeElement && (
            activeElement.tagName === 'INPUT' ||
            activeElement.tagName === 'TEXTAREA' ||
            activeElement.contentEditable === 'true'
        );
    },
    
    togglePanel() {
        if (this.isMenuOpen) {
            this.closePanel();
        } else {
            this.openPanel();
        }
    },
    
    openPanel() {
        this.colorModePanel.classList.add('open');
        this.overlay.classList.add('open');
        this.isMenuOpen = true;
        
        // Mettre à jour l'affichage
        this.updateActiveOption();
        this.updateCurrentModeDisplay();
        
        // Focus sur la première option
        const firstOption = this.colorModePanel.querySelector('.color-mode-option');
        if (firstOption) {
            firstOption.classList.add('keyboard-focus');
        }
        
        console.log('🎨 Panneau couleurs ouvert');
    },
    
    closePanel() {
        this.colorModePanel.classList.remove('open');
        this.overlay.classList.remove('open');
        this.isMenuOpen = false;
        
        // Retirer le focus clavier
        this.colorModePanel.querySelectorAll('.color-mode-option').forEach(opt => {
            opt.classList.remove('keyboard-focus');
        });
        
        console.log('🎨 Panneau couleurs fermé');
    },
    
    updateActiveOption() {
        const currentMode = localStorage.getItem('wns-colormode') || 'light';
        
        this.colorModePanel.querySelectorAll('.color-mode-option').forEach(option => {
            option.classList.remove('active');
            if (option.getAttribute('data-mode') === currentMode) {
                option.classList.add('active');
            }
        });
    },
    
    updateCurrentModeDisplay() {
        const currentMode = localStorage.getItem('wns-colormode') || 'light';
        const modeNames = {
            'light': '🌞 Mode Clair',
            'dark': '🌙 Mode Sombre',
            'blue': '💙 Mode Bleu foncé',
            'green': '🌿 Mode Vert',
            'auto': '🖥️ Mode Auto'
        };
        
        const display = document.getElementById('currentModeDisplay');
        if (display) {
            display.textContent = modeNames[currentMode] || 'Mode inconnu';
        }
    },
    
    setColorMode(mode) {
        const clairModeCss = document.getElementById('clair-css');
        const darkModeCss = document.getElementById('darkmode-css');
        const blueModeCss = document.getElementById('bluemode-css');
        const greenModeCss = document.getElementById('greenmode-css');
        
        if (mode === 'dark') {
            clairModeCss && clairModeCss.setAttribute('disabled', 'disabled');
            darkModeCss && darkModeCss.removeAttribute('disabled');
            blueModeCss && blueModeCss.setAttribute('disabled', 'disabled');
            greenModeCss && greenModeCss.setAttribute('disabled', 'disabled');
            document.body.classList.add('dark-mode');
            document.body.classList.remove('bluemode', 'greenmode');
            localStorage.setItem('wns-colormode', 'dark');
        } else if (mode === 'blue') {
            clairModeCss && clairModeCss.setAttribute('disabled', 'disabled');
            blueModeCss && blueModeCss.removeAttribute('disabled');
            darkModeCss && darkModeCss.setAttribute('disabled', 'disabled');
            greenModeCss && greenModeCss.setAttribute('disabled', 'disabled');
            document.body.classList.remove('dark-mode', 'greenmode');
            document.body.classList.add('bluemode');
            localStorage.setItem('wns-colormode', 'blue');
        } else if (mode === 'green') {
            clairModeCss && clairModeCss.setAttribute('disabled', 'disabled');
            greenModeCss && greenModeCss.removeAttribute('disabled');
            darkModeCss && darkModeCss.setAttribute('disabled', 'disabled');
            blueModeCss && blueModeCss.setAttribute('disabled', 'disabled');
            document.body.classList.remove('dark-mode', 'bluemode');
            document.body.classList.add('greenmode');
            localStorage.setItem('wns-colormode', 'green');
        } else if (mode === 'light') {
            clairModeCss && clairModeCss.removeAttribute('disabled');
            darkModeCss && darkModeCss.setAttribute('disabled', 'disabled');
            blueModeCss && blueModeCss.setAttribute('disabled', 'disabled');
            greenModeCss && greenModeCss.setAttribute('disabled', 'disabled');
            document.body.classList.remove('dark-mode', 'bluemode', 'greenmode');
            localStorage.setItem('wns-colormode', 'light');
        } else if (mode === 'auto') {
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                this.setColorMode('dark');
            } else {
                this.setColorMode('light');
            }
            localStorage.setItem('wns-colormode', 'auto');
        }
        
        this.updateThemeElements(mode);
    },
    
    updateThemeElements(mode) {
        // Mettre à jour les éléments SVG
        const homeBtnSvg = document.querySelector('#homeTextBtn svg, #homeBtn svg');
        if (homeBtnSvg) {
            const rect = homeBtnSvg.querySelector('rect');
            const path = homeBtnSvg.querySelector('path');
            
            if (mode === 'dark') {
                rect && rect.setAttribute('fill', '#232d3b');
                rect && rect.setAttribute('stroke', '#fff');
                path && path.setAttribute('stroke', '#fff');
            } else if (mode === 'blue') {
                rect && rect.setAttribute('fill', '#11235a');
                rect && rect.setAttribute('stroke', '#fff');
                path && path.setAttribute('stroke', '#fff');
            } else if (mode === 'green') {
                rect && rect.setAttribute('fill', '#1b3a26');
                rect && rect.setAttribute('stroke', '#fff');
                path && path.setAttribute('stroke', '#fff');
            } else {
                rect && rect.setAttribute('fill', '#fff6f0');
                rect && rect.setAttribute('stroke', '#e74c3c');
                path && path.setAttribute('stroke', '#e74c3c');
            }
        }
        
        // Mettre à jour le lecteur de musique
        if (window.MusicPlayer && window.MusicPlayer.updateTheme) {
            window.MusicPlayer.updateTheme(mode);
        }
    },
    
    loadInitialMode() {
        let mode = localStorage.getItem('wns-colormode');
        if (!mode || mode === 'auto') {
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                this.setColorMode('dark');
            } else {
                this.setColorMode('light');
            }
        } else {
            this.setColorMode(mode);
        }
        
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
            if (localStorage.getItem('wns-colormode') === 'auto') {
                this.setColorMode('auto');
            }
        });
    }
};

// Initialiser le système
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        ColorShortcut.init();
    }, 100);
});

// Ajouter un style pour le focus clavier
const keyboardFocusStyle = document.createElement('style');
keyboardFocusStyle.textContent = `
    .color-mode-option.keyboard-focus {
        border-color: var(--accent-color, #e74c3c) !important;
        box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.2) !important;
        background: rgba(231, 76, 60, 0.1) !important;
    }
    
    .dark-mode .color-mode-option.keyboard-focus {
        box-shadow: 0 0 0 3px rgba(200, 0, 161, 0.2) !important;
        background: rgba(200, 0, 161, 0.1) !important;
    }
    
    .bluemode .color-mode-option.keyboard-focus {
        box-shadow: 0 0 0 3px rgba(24, 90, 219, 0.2) !important;
        background: rgba(24, 90, 219, 0.1) !important;
    }
    
    .greenmode .color-mode-option.keyboard-focus {
        box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.2) !important;
        background: rgba(46, 204, 113, 0.1) !important;
    }
`;
document.head.appendChild(keyboardFocusStyle);
