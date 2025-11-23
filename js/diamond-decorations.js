/**
 * Système de décorations diamant pour le mode sombre
 * Gère l'affichage des images diamant sur les côtés des pages de chapitres
 */

const DiamondDecorations = {
    isInitialized: false,
    decorationElements: [],
    
    init() {
        if (this.isInitialized) return;
        
        console.log('🔷 Initialisation du système de décorations diamant');
        
        // Vérifier si nous sommes sur une page de chapitre
        if (!document.body.classList.contains('chapter-body')) {
            console.log('📄 Pas une page de chapitre, décorations diamant non nécessaires');
            return;
        }
        
        this.isInitialized = true;
        
        // Appliquer les décorations si le mode sombre est déjà actif
        if (document.body.classList.contains('dark-mode')) {
            this.showDecorations();
        }
        
        // Observer les changements de classe sur le body
        this.observeThemeChanges();
        
        console.log('✅ Système de décorations diamant initialisé');
    },
    
    observeThemeChanges() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (document.body.classList.contains('dark-mode')) {
                        this.showDecorations();
                    } else {
                        this.hideDecorations();
                    }
                }
            });
        });
        
        observer.observe(document.body, {
            attributes: true,
            attributeFilter: ['class']
        });
    },
    
    showDecorations() {
        if (this.decorationElements.length > 0) {
            // Les décorations existent déjà, les rendre visibles
            this.decorationElements.forEach(element => {
                element.style.display = 'block';
            });
            console.log('🔷 Décorations diamant rendues visibles');
            return;
        }
        
        console.log('🔷 Création des décorations diamant');
        
        // Créer les 4 éléments de décoration
        const positions = [
            { 
                class: 'diamond-top-left', 
                left: '50px', 
                top: '20%', 
                width: '150px', 
                height: '250px', 
                opacity: '0.6', 
                animationDelay: '0s' 
            },
            { 
                class: 'diamond-top-right', 
                right: '50px', 
                top: '20%', 
                width: '150px', 
                height: '250px', 
                opacity: '0.6', 
                animationDelay: '-3s', 
                mirror: true 
            },
            { 
                class: 'diamond-bottom-left', 
                left: '20px', 
                top: '60%', 
                width: '120px', 
                height: '200px', 
                opacity: '0.4', 
                animationDelay: '-2s' 
            },
            { 
                class: 'diamond-bottom-right', 
                right: '20px', 
                top: '60%', 
                width: '120px', 
                height: '200px', 
                opacity: '0.4', 
                animationDelay: '-6s', 
                mirror: true 
            }
        ];
        
        positions.forEach((pos, index) => {
            const diamond = document.createElement('div');
            diamond.className = `diamond-decoration ${pos.class}`;
            
            // Styles CSS
            diamond.style.cssText = `
                position: fixed;
                width: ${pos.width};
                height: ${pos.height};
                background-image: url('diamond.png');
                background-repeat: no-repeat;
                background-size: contain;
                background-position: center;
                top: ${pos.top};
                ${pos.left ? `left: ${pos.left};` : `right: ${pos.right};`}
                pointer-events: none;
                z-index: ${index < 2 ? '1' : '0'};
                opacity: ${pos.opacity};
                animation: floating${pos.mirror ? '-mirror' : ''} ${6 + index * 2}s ease-in-out infinite;
                animation-delay: ${pos.animationDelay};
                transform: ${pos.mirror ? 'scaleX(-1)' : 'scaleX(1)'};
            `;
            
            document.body.appendChild(diamond);
            this.decorationElements.push(diamond);
            
            console.log(`✨ Diamant créé: ${pos.class}`);
        });
        
        // Ajouter les animations CSS si elles n'existent pas
        this.addAnimationStyles();
        
        console.log(`🔷 ${this.decorationElements.length} décorations diamant créées et affichées`);
    },
    
    hideDecorations() {
        console.log('🔷 Masquage des décorations diamant');
        this.decorationElements.forEach(element => {
            element.style.display = 'none';
        });
    },
    
    removeDecorations() {
        console.log('🔷 Suppression des décorations diamant');
        this.decorationElements.forEach(element => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
            }
        });
        this.decorationElements = [];
    },
    
    addAnimationStyles() {
        // Vérifier si les styles existent déjà
        if (document.getElementById('diamond-animations')) {
            console.log('📋 Styles d\'animation déjà présents');
            return;
        }
        
        console.log('📋 Ajout des styles d\'animation');
        
        const style = document.createElement('style');
        style.id = 'diamond-animations';
        style.textContent = `
            @keyframes floating {
                0%, 100% { 
                    transform: translateY(0px) scaleX(1); 
                }
                50% { 
                    transform: translateY(-20px) scaleX(1); 
                }
            }
            
            @keyframes floating-mirror {
                0%, 100% { 
                    transform: translateY(0px) scaleX(-1); 
                }
                50% { 
                    transform: translateY(-20px) scaleX(-1); 
                }
            }
            
            /* Responsive adjustments */
            @media (max-width: 1400px) {
                .diamond-decoration {
                    width: 120px !important;
                    height: 200px !important;
                }
                .diamond-top-left, .diamond-bottom-left {
                    left: 30px !important;
                }
                .diamond-top-right, .diamond-bottom-right {
                    right: 30px !important;
                }
            }
            
            @media (max-width: 1200px) {
                .diamond-decoration {
                    width: 100px !important;
                    height: 160px !important;
                }
                .diamond-top-left, .diamond-bottom-left {
                    left: 20px !important;
                }
                .diamond-top-right, .diamond-bottom-right {
                    right: 20px !important;
                }
            }
            
            @media (max-width: 768px) {
                .diamond-decoration {
                    width: 80px !important;
                    height: 120px !important;
                }
                .diamond-top-left, .diamond-bottom-left {
                    left: 10px !important;
                }
                .diamond-top-right, .diamond-bottom-right {
                    right: 10px !important;
                }
            }
            
            @media (max-width: 480px) {
                .diamond-decoration {
                    display: none !important;
                }
            }
        `;
        
        document.head.appendChild(style);
    },
    
    // Méthode pour tester les décorations
    test() {
        console.log('🧪 Test des décorations diamant');
        console.log('Éléments créés:', this.decorationElements.length);
        console.log('Mode sombre actif:', document.body.classList.contains('dark-mode'));
        
        this.decorationElements.forEach((element, index) => {
            console.log(`Diamant ${index + 1}:`, {
                visible: element.style.display !== 'none',
                className: element.className,
                position: {
                    top: element.style.top,
                    left: element.style.left,
                    right: element.style.right
                }
            });
        });
    },
    
    // Méthode pour nettoyer lors du changement de page
    cleanup() {
        this.removeDecorations();
        const style = document.getElementById('diamond-animations');
        if (style) style.remove();
        this.isInitialized = false;
        console.log('🧹 Nettoyage des décorations terminé');
    }
};

// Auto-initialisation quand le DOM est prêt
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            DiamondDecorations.init();
            
            // Ajouter un petit délai pour tester
            setTimeout(() => {
                if (DiamondDecorations.decorationElements.length === 0 && document.body.classList.contains('dark-mode')) {
                    console.warn('⚠️ Aucune décoration créée en mode sombre, tentative de force...');
                    DiamondDecorations.showDecorations();
                }
            }, 1000);
        }, 100);
    });
} else {
    setTimeout(() => {
        DiamondDecorations.init();
        
        // Test immédiat si déjà chargé
        setTimeout(() => {
            if (DiamondDecorations.decorationElements.length === 0 && document.body.classList.contains('dark-mode')) {
                console.warn('⚠️ Aucune décoration créée en mode sombre, tentative de force...');
                DiamondDecorations.showDecorations();
            }
        }, 1000);
    }, 100);
}

// Export pour utilisation externe et débogage
window.DiamondDecorations = DiamondDecorations;

// Commande de débogage dans la console
console.log('🔷 Pour tester les diamants, tapez: DiamondDecorations.test()');
