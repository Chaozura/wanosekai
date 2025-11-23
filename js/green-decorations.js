/**
 * Système de décorations vertes pour le mode vert
 * Gère l'affichage des images prismgreen.png sur les côtés des pages de chapitres
 */

const GreenDecorations = {
    isInitialized: false,
    decorationElements: [],
    
    init() {
        if (this.isInitialized) return;
        
        console.log('🟢 Initialisation du système de décorations vertes');
        
        // Vérifier si nous sommes sur une page de chapitre
        if (!document.body.classList.contains('chapter-body')) {
            console.log('📄 Pas une page de chapitre, décorations vertes non nécessaires');
            return;
        }
        
        this.isInitialized = true;
        
        // Appliquer les décorations si le mode vert est déjà actif
        if (document.body.classList.contains('green-mode')) {
            console.log('🟢 Mode vert détecté au démarrage');
            this.showDecorations();
        }
        
        // Observer les changements de classe sur le body
        this.observeThemeChanges();
        
        console.log('✅ Système de décorations vertes initialisé');
    },
    
    observeThemeChanges() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    console.log('🟢 Changement de classe détecté:', document.body.className);
                    if (document.body.classList.contains('green-mode')) {
                        console.log('🟢 Mode vert activé');
                        this.showDecorations();
                    } else {
                        console.log('🟢 Mode vert désactivé');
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
            console.log('🟢 Décorations vertes rendues visibles');
            return;
        }
        
        console.log('🟢 Création des décorations vertes avec prismgreen.png');
        
        // Vérifier d'abord si l'image existe
        this.checkImageAvailability().then((imageExists) => {
            if (!imageExists) {
                console.warn('⚠️ Image prismgreen.png non trouvée, utilisation d\'un fallback');
            }
            this.createDecorationElements(imageExists);
        });
    },
    
    checkImageAvailability() {
        return new Promise((resolve) => {
            const testImg = new Image();
            testImg.onload = () => {
                console.log('✅ Image prismgreen.png chargée avec succès');
                resolve(true);
            };
            testImg.onerror = () => {
                console.error('❌ Erreur de chargement de prismgreen.png');
                resolve(false);
            };
            testImg.src = 'prismgreen.png';
        });
    },
    
    createDecorationElements(imageExists) {
        // Créer les 4 éléments de décoration
        const positions = [
            { 
                class: 'green-top-left', 
                left: '50px', 
                top: '20%', 
                width: '150px', 
                height: '250px', 
                opacity: '0.8', 
                animationDelay: '0s' 
            },
            { 
                class: 'green-top-right', 
                right: '50px', 
                top: '20%', 
                width: '150px', 
                height: '250px', 
                opacity: '0.8', 
                animationDelay: '-3s', 
                mirror: true 
            },
            { 
                class: 'green-bottom-left', 
                left: '20px', 
                top: '60%', 
                width: '120px', 
                height: '200px', 
                opacity: '0.6', 
                animationDelay: '-2s' 
            },
            { 
                class: 'green-bottom-right', 
                right: '20px', 
                top: '60%', 
                width: '120px', 
                height: '200px', 
                opacity: '0.6', 
                animationDelay: '-6s', 
                mirror: true 
            }
        ];
        
        positions.forEach((pos, index) => {
            const greenDecor = document.createElement('div');
            greenDecor.className = `green-decoration ${pos.class}`;
            
            // Styles CSS - avec fallback si image non disponible
            const backgroundImage = imageExists ? 
                "url('prismgreen.png')" : 
                "linear-gradient(45deg, #2ecc71, #27ae60)";
                
            greenDecor.style.cssText = `
                position: fixed;
                width: ${pos.width};
                height: ${pos.height};
                background-image: ${backgroundImage};
                background-repeat: no-repeat;
                background-size: contain;
                background-position: center;
                top: ${pos.top};
                ${pos.left ? `left: ${pos.left};` : `right: ${pos.right};`}
                pointer-events: none;
                z-index: 10;
                opacity: ${pos.opacity};
                animation: greenFloating${pos.mirror ? '-mirror' : ''} ${6 + index * 2}s ease-in-out infinite;
                animation-delay: ${pos.animationDelay};
                transform: ${pos.mirror ? 'scaleX(-1)' : 'scaleX(1)'};
                display: block;
                border-radius: ${imageExists ? '0' : '10px'};
            `;
            
            document.body.appendChild(greenDecor);
            this.decorationElements.push(greenDecor);
            
            console.log(`✨ Décoration verte créée: ${pos.class} - ${imageExists ? 'Image: prismgreen.png' : 'Fallback: gradient vert'}`);
        });
        
        // Ajouter les animations CSS si elles n'existent pas
        this.addAnimationStyles();
        
        console.log(`🟢 ${this.decorationElements.length} décorations vertes créées et affichées`);
    },
    
    hideDecorations() {
        console.log('🟢 Masquage des décorations vertes');
        this.decorationElements.forEach(element => {
            element.style.display = 'none';
        });
    },
    
    removeDecorations() {
        console.log('🟢 Suppression des décorations vertes');
        this.decorationElements.forEach(element => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
            }
        });
        this.decorationElements = [];
    },
    
    addAnimationStyles() {
        // Vérifier si les styles existent déjà
        if (document.getElementById('green-animations')) {
            console.log('📋 Styles d\'animation verts déjà présents');
            return;
        }
        
        console.log('📋 Ajout des styles d\'animation verts');
        
        const style = document.createElement('style');
        style.id = 'green-animations';
        style.textContent = `
            .green-decoration {
                background-image: url('prismgreen.png') !important;
            }
            
            @keyframes greenFloating {
                0%, 100% { 
                    transform: translateY(0px) scaleX(1); 
                }
                50% { 
                    transform: translateY(-20px) scaleX(1); 
                }
            }
            
            @keyframes greenFloating-mirror {
                0%, 100% { 
                    transform: translateY(0px) scaleX(-1); 
                }
                50% { 
                    transform: translateY(-20px) scaleX(-1); 
                }
            }
            
            /* Responsive adjustments */
            @media (max-width: 1400px) {
                .green-decoration {
                    width: 120px !important;
                    height: 200px !important;
                }
                .green-top-left, .green-bottom-left {
                    left: 30px !important;
                }
                .green-top-right, .green-bottom-right {
                    right: 30px !important;
                }
            }
            
            @media (max-width: 1200px) {
                .green-decoration {
                    width: 100px !important;
                    height: 160px !important;
                }
                .green-top-left, .green-bottom-left {
                    left: 20px !important;
                }
                .green-top-right, .green-bottom-right {
                    right: 20px !important;
                }
            }
            
            @media (max-width: 768px) {
                .green-decoration {
                    width: 80px !important;
                    height: 120px !important;
                }
                .green-top-left, .green-bottom-left {
                    left: 10px !important;
                }
                .green-top-right, .green-bottom-right {
                    right: 10px !important;
                }
            }
            
            @media (max-width: 480px) {
                .green-decoration {
                    display: none !important;
                }
            }
        `;
        
        document.head.appendChild(style);
    },
    
    // Méthode pour tester les décorations
    test() {
        console.log('🧪 Test des décorations vertes');
        console.log('Éléments créés:', this.decorationElements.length);
        console.log('Mode vert actif:', document.body.classList.contains('green-mode'));
        console.log('Classes du body:', document.body.className);
        
        this.decorationElements.forEach((element, index) => {
            console.log(`Décoration verte ${index + 1}:`, {
                visible: element.style.display !== 'none',
                className: element.className,
                backgroundImage: element.style.backgroundImage,
                position: {
                    top: element.style.top,
                    left: element.style.left,
                    right: element.style.right
                },
                zIndex: element.style.zIndex,
                opacity: element.style.opacity
            });
        });
        
        // Test de force pour afficher les décorations
        if (!document.body.classList.contains('green-mode')) {
            console.log('🟢 Test: Activation forcée du mode vert');
            document.body.classList.add('green-mode');
        }
    },
    
    // Méthode pour nettoyer lors du changement de page
    cleanup() {
        this.removeDecorations();
        const style = document.getElementById('green-animations');
        if (style) style.remove();
        this.isInitialized = false;
        console.log('🧹 Nettoyage des décorations vertes terminé');
    },
    
    // Méthode pour forcer la création des décorations (utile pour déboguer)
    forceShow() {
        console.log('🟢 Force l\'affichage des décorations vertes');
        this.removeDecorations();
        this.createDecorationElements(true);
    },
};

// Auto-initialisation quand le DOM est prêt
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            GreenDecorations.init();
            
            // Ajouter un petit délai pour tester
            setTimeout(() => {
                if (GreenDecorations.decorationElements.length === 0 && document.body.classList.contains('green-mode')) {
                    console.warn('⚠️ Aucune décoration verte créée en mode vert, tentative de force...');
                    GreenDecorations.showDecorations();
                }
            }, 1000);
        }, 100);
    });
} else {
    setTimeout(() => {
        GreenDecorations.init();
        
        // Test immédiat si déjà chargé
        setTimeout(() => {
            if (GreenDecorations.decorationElements.length === 0 && document.body.classList.contains('green-mode')) {
                console.warn('⚠️ Aucune décoration verte créée en mode vert, tentative de force...');
                GreenDecorations.showDecorations();
            }
        }, 1000);
    }, 100);
}

// Export pour utilisation externe et débogage
window.GreenDecorations = GreenDecorations;

// Commande de débogage dans la console
console.log('🟢 Pour tester les décorations vertes, tapez: GreenDecorations.test()');
console.log('🟢 Image utilisée: prismgreen.png (sans modification)');
