// Système de marque-pages pour les chapitres
class BookmarkManager {
    constructor() {
        this.bookmarks = this.loadBookmarks();
        this.readingPosition = this.loadReadingPosition();
        this.init();
    }

    init() {
        this.createBookmarkUI();
        this.setupKeyboardListener();
        this.setupLineHover();
        this.updateBookmarkIndicators();
        this.setupScrollTracking();
    }

    // Créer l'interface des marque-pages
    createBookmarkUI() {
        // Créer le panneau des marque-pages
        const bookmarkPanel = document.createElement('div');
        bookmarkPanel.id = 'bookmarkPanel';
        bookmarkPanel.className = 'bookmark-panel';
        bookmarkPanel.innerHTML = `
            <div class="bookmark-header">
                <h3>📖 Marque-pages</h3>
                <button id="toggleBookmarks" class="bookmark-toggle">×</button>
            </div>
            <div class="bookmark-notification-area" id="bookmarkNotificationArea"></div>
            <div class="bookmark-content">
                <div class="settings-section">
                    <h4 class="section-title">⚙️ Paramètres</h4>
                    <div class="auto-restore-setting">
                        <label class="setting-label">Restauration automatique :</label>
                        <div class="setting-options">
                            <label class="radio-option">
                                <input type="radio" name="autoRestore" value="none" ${this.getAutoRestoreSetting() === 'none' ? 'checked' : ''}>
                                <span>Aucune</span>
                            </label>
                            <label class="radio-option">
                                <input type="radio" name="autoRestore" value="position" ${this.getAutoRestoreSetting() === 'position' ? 'checked' : ''}>
                                <span>Position de lecture</span>
                            </label>
                            <label class="radio-option">
                                <input type="radio" name="autoRestore" value="bookmark" ${this.getAutoRestoreSetting() === 'bookmark' ? 'checked' : ''}>
                                <span>Dernier marque-page</span>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="reading-position-section" id="readingPositionSection">
                    <h4 class="section-title">📍 Position de lecture</h4>
                    <div id="readingPositionItem" class="reading-position-item">
                        <p class="no-position">Aucune position sauvegardée</p>
                    </div>
                </div>
                <div class="bookmarks-section">
                    <h4 class="section-title">🔖 Marque-pages</h4>
                    <div class="bookmark-list" id="bookmarkList">
                        <p class="no-bookmarks">Aucun marque-page</p>
                    </div>
                </div>
            </div>
        `;

        // Ajouter le bouton d'ouverture du panneau
        const bookmarkBtn = document.createElement('button');
        bookmarkBtn.id = 'bookmarkBtn';
        bookmarkBtn.className = 'bookmark-btn';
        bookmarkBtn.innerHTML = '📖';
        bookmarkBtn.title = 'Marque-pages (B)';

        // Ajouter à la barre de navigation
        const topBar = document.querySelector('.chapter-top-bar');
        if (topBar) {
            topBar.appendChild(bookmarkBtn);
            topBar.appendChild(bookmarkPanel);
        }

        // Événements
        bookmarkBtn.addEventListener('click', () => this.togglePanel());
        document.getElementById('toggleBookmarks').addEventListener('click', () => this.togglePanel());
        
        // Événements pour les options de restauration automatique
        this.setupAutoRestoreEvents();
    }

    // Configurer les événements pour les options de restauration automatique
    setupAutoRestoreEvents() {
        setTimeout(() => {
            document.querySelectorAll('input[name="autoRestore"]').forEach(radio => {
                radio.addEventListener('change', (e) => {
                    this.setAutoRestoreSetting(e.target.value);
                    this.showPanelNotification(`Restauration: ${this.getAutoRestoreLabel(e.target.value)}`, 'settings');
                });
            });
        }, 100);
    }

    // Obtenir le paramètre de restauration automatique
    getAutoRestoreSetting() {
        return localStorage.getItem('wns-auto-restore') || 'none';
    }

    // Définir le paramètre de restauration automatique
    setAutoRestoreSetting(value) {
        localStorage.setItem('wns-auto-restore', value);
    }

    // Obtenir le label pour l'option de restauration
    getAutoRestoreLabel(value) {
        switch(value) {
            case 'position': return 'Position de lecture';
            case 'bookmark': return 'Dernier marque-page';
            default: return 'Aucune';
        }
    }

    // Nouvelle méthode pour suivre la position de lecture
    setupScrollTracking() {
        let scrollTimeout;
        
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                this.updateReadingPosition();
            }, 500); // Attendre 500ms après l'arrêt du scroll
        });

        // Sauvegarder la position avant de quitter la page
        window.addEventListener('beforeunload', () => {
            this.updateReadingPosition();
            this.saveReadingPosition();
        });

        // Restaurer la position au chargement
        setTimeout(() => {
            this.restoreReadingPosition();
        }, 1500); // Attendre que la page soit complètement chargée
    }

    // Mettre à jour la position de lecture actuelle
    updateReadingPosition() {
        const currentPage = window.location.pathname.split('/').pop();
        const viewportMiddle = window.innerHeight / 2;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Trouver l'élément le plus proche du centre de l'écran
        const dialogueLines = document.querySelectorAll('.dialogue-line');
        let closestElement = null;
        let closestDistance = Infinity;

        dialogueLines.forEach(element => {
            const rect = element.getBoundingClientRect();
            const elementMiddle = rect.top + rect.height / 2;
            const distance = Math.abs(elementMiddle - viewportMiddle);
            
            if (distance < closestDistance && rect.top < viewportMiddle && rect.bottom > 0) {
                closestDistance = distance;
                closestElement = element;
            }
        });

        if (closestElement) {
            const lineId = closestElement.getAttribute('data-line-id');
            this.readingPosition[currentPage] = {
                lineId: lineId,
                scrollTop: scrollTop,
                timestamp: Date.now()
            };
        }
    }

    // Restaurer la position de lecture
    restoreReadingPosition() {
        const currentPage = window.location.pathname.split('/').pop();
        
        // Vérifier s'il y a un hash dans l'URL (priorité absolue)
        if (window.location.hash) {
            this.checkUrlBookmark();
            return;
        }

        const autoRestoreSetting = this.getAutoRestoreSetting();
        
        // Si aucune restauration automatique n'est activée
        if (autoRestoreSetting === 'none') {
            return;
        }

        // Restaurer selon le paramètre choisi
        if (autoRestoreSetting === 'position') {
            this.restoreLastReadingPosition();
        } else if (autoRestoreSetting === 'bookmark') {
            this.restoreLatestBookmark();
        }
    }

    // Restaurer la dernière position de lecture
    restoreLastReadingPosition() {
        const currentPage = window.location.pathname.split('/').pop();
        const position = this.readingPosition[currentPage];
        
        if (position) {
            // Vérifier que la position n'est pas trop ancienne (plus de 7 jours)
            const weekInMs = 7 * 24 * 60 * 60 * 1000;
            if (Date.now() - position.timestamp > weekInMs) {
                delete this.readingPosition[currentPage];
                this.saveReadingPosition();
                return;
            }

            // Trouver l'élément correspondant
            const element = document.querySelector(`[data-line-id="${position.lineId}"]`);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'center' 
                    });
                }, 100);
            } else if (position.scrollTop > 100) {
                setTimeout(() => {
                    window.scrollTo({
                        top: position.scrollTop,
                        behavior: 'smooth'
                    });
                }, 100);
            }
        }
    }

    // Restaurer le dernier marque-page de la page
    restoreLatestBookmark() {
        const currentPage = window.location.pathname.split('/').pop();
        
        // Trouver le dernier marque-page de cette page
        const pageBookmarks = Object.entries(this.bookmarks)
            .filter(([id, bookmark]) => bookmark.page === currentPage)
            .sort((a, b) => b[1].timestamp - a[1].timestamp);

        if (pageBookmarks.length > 0) {
            const latestBookmark = pageBookmarks[0][1];
            const element = document.querySelector(`[data-line-id="${latestBookmark.lineId}"]`);
            
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'center' 
                    });
                    this.highlightElement(element);
                }, 100);
            }
        }
    }

    // Supprimer les anciennes méthodes de notification en haut de page
    // showBookmarkRestoreNotification() et showReadingPositionNotification() supprimées

    // Basculer un marque-page
    toggleBookmark(element) {
        const lineId = element.getAttribute('data-line-id');
        const currentPage = window.location.pathname.split('/').pop();
        const bookmarkId = `${currentPage}-${lineId}`;

        if (this.bookmarks[bookmarkId]) {
            // Supprimer le marque-page
            delete this.bookmarks[bookmarkId];
            element.classList.remove('bookmarked');
            this.showNotification('Marque-page supprimé', 'remove');
        } else {
            // Ajouter le marque-page
            const text = element.textContent.trim();
            const title = this.generateBookmarkTitle(element, text);
            
            this.bookmarks[bookmarkId] = {
                page: currentPage,
                lineId: lineId,
                title: title,
                text: text.substring(0, 100) + (text.length > 100 ? '...' : ''),
                timestamp: Date.now()
            };
            element.classList.add('bookmarked');
            this.showNotification('Marque-page ajouté', 'add');
        }

        this.saveBookmarks();
        this.updateBookmarkList();
        this.updateBookmarkIndicators();
    }

    // Générer un titre pour le marque-page
    generateBookmarkTitle(element, text) {
        if (element.classList.contains('scene-header')) {
            return text;
        }

        const speakerMatch = text.match(/^([^:]+):/);
        if (speakerMatch) {
            return `${speakerMatch[1]} - ${text.substring(speakerMatch[0].length + 1, 50)}...`;
        }

        return text.substring(0, 50) + (text.length > 50 ? '...' : '');
    }

    // Basculer le panneau
    togglePanel() {
        const panel = document.getElementById('bookmarkPanel');
        panel.classList.toggle('open');
        
        if (panel.classList.contains('open')) {
            this.updateBookmarkList();
            this.updateReadingPositionDisplay();
        }
    }

    // Nouvelle méthode pour mettre à jour l'affichage de la position de lecture
    updateReadingPositionDisplay() {
        const currentPage = window.location.pathname.split('/').pop();
        const position = this.readingPosition[currentPage];
        const positionItem = document.getElementById('readingPositionItem');

        if (position) {
            const element = document.querySelector(`[data-line-id="${position.lineId}"]`);
            const timeAgo = this.getTimeAgo(position.timestamp);
            
            let previewText = 'Position inconnue';
            if (element) {
                previewText = element.textContent.trim().substring(0, 80) + '...';
            }

            positionItem.innerHTML = `
                <div class="position-item" onclick="bookmarkManager.goToReadingPosition()">
                    <div class="position-preview">${previewText}</div>
                    <div class="position-time">Dernière lecture: ${timeAgo}</div>
                </div>
            `;
        } else {
            positionItem.innerHTML = '<p class="no-position">Aucune position sauvegardée</p>';
        }
    }

    // Nouvelle méthode pour aller à la position de lecture
    goToReadingPosition() {
        const currentPage = window.location.pathname.split('/').pop();
        const position = this.readingPosition[currentPage];
        
        if (position) {
            const element = document.querySelector(`[data-line-id="${position.lineId}"]`);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                this.highlightElement(element);
                this.showPanelNotification('Position de lecture restaurée', 'position');
            } else if (position.scrollTop > 100) {
                window.scrollTo({
                    top: position.scrollTop,
                    behavior: 'smooth'
                });
                this.showPanelNotification('Position de lecture restaurée', 'position');
            }
        }
        
        this.togglePanel();
    }

    // Nouvelle méthode pour formater le temps écoulé
    getTimeAgo(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        
        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        if (minutes < 1) return 'À l\'instant';
        if (minutes < 60) return `Il y a ${minutes} min`;
        if (hours < 24) return `Il y a ${hours}h`;
        if (days < 7) return `Il y a ${days} jour${days > 1 ? 's' : ''}`;
        return new Date(timestamp).toLocaleDateString('fr-FR');
    }

    // Supprimer un marque-page
    deleteBookmark(bookmarkId) {
        delete this.bookmarks[bookmarkId];
        this.saveBookmarks();
        this.updateBookmarkList();
        this.updateBookmarkIndicators();
        this.showNotification('Marque-page supprimé', 'remove');
    }

    // Mettre à jour la liste des marque-pages
    updateBookmarkList() {
        const list = document.getElementById('bookmarkList');
        const bookmarkArray = Object.entries(this.bookmarks)
            .map(([id, bookmark]) => ({ id, ...bookmark }))
            .sort((a, b) => b.timestamp - a.timestamp);

        if (bookmarkArray.length === 0) {
            list.innerHTML = '<p class="no-bookmarks">Aucun marque-page</p>';
            return;
        }

        list.innerHTML = bookmarkArray.map(bookmark => `
            <div class="bookmark-item" data-bookmark-id="${bookmark.id}">
                <button class="bookmark-delete" onclick="bookmarkManager.deleteBookmark('${bookmark.id}')">×</button>
                <div class="bookmark-title">${bookmark.title}</div>
                <div class="bookmark-text">${bookmark.text}</div>
            </div>
        `).join('');

        // Ajouter les événements de clic
        document.querySelectorAll('.bookmark-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (!e.target.classList.contains('bookmark-delete')) {
                    const bookmarkId = item.getAttribute('data-bookmark-id');
                    this.goToBookmark(bookmarkId);
                }
            });
        });
    }

    // Aller à un marque-page
    goToBookmark(bookmarkId) {
        const bookmark = this.bookmarks[bookmarkId];
        if (!bookmark) return;

        const currentPage = window.location.pathname.split('/').pop();
        
        if (bookmark.page !== currentPage) {
            // Redirection vers la page du marque-page
            window.location.href = `${bookmark.page}#bookmark-${bookmark.lineId}`;
        } else {
            // Même page, scroll vers l'élément
            const element = document.querySelector(`[data-line-id="${bookmark.lineId}"]`);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                this.highlightElement(element);
                
                // Mettre à jour la position de lecture
                this.updateReadingPosition();
                this.saveReadingPosition();
            }
        }
        
        this.togglePanel();
    }

    // Mettre en surbrillance un élément
    highlightElement(element) {
        element.style.background = 'var(--accent-color, #e74c3c)';
        element.style.color = 'white';
        element.style.borderRadius = '5px';
        element.style.padding = '5px';

        setTimeout(() => {
            element.style.background = '';
            element.style.color = '';
            element.style.borderRadius = '';
            element.style.padding = '';
        }, 2000);
    }

    // Mettre à jour les indicateurs de marque-pages
    updateBookmarkIndicators() {
        const currentPage = window.location.pathname.split('/').pop();
        
        document.querySelectorAll('.dialogue-line').forEach(element => {
            const lineId = element.getAttribute('data-line-id');
            const bookmarkId = `${currentPage}-${lineId}`;
            
            if (this.bookmarks[bookmarkId]) {
                element.classList.add('bookmarked');
            } else {
                element.classList.remove('bookmarked');
            }
        });
    }

    // Vérifier s'il y a un marque-page dans l'URL
    checkUrlBookmark() {
        const hash = window.location.hash;
        if (hash.startsWith('#bookmark-')) {
            const lineId = hash.replace('#bookmark-', '');
            const element = document.querySelector(`[data-line-id="${lineId}"]`);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    this.highlightElement(element);
                }, 500);
            }
        }
    }

    // Nouvelle méthode pour afficher les notifications dans le panneau
    showPanelNotification(message, type) {
        const notificationArea = document.getElementById('bookmarkNotificationArea');
        if (!notificationArea) return;

        const notification = document.createElement('div');
        notification.className = `panel-notification panel-notification-${type}`;
        
        const icon = type === 'settings' ? '⚙️' : 
                    type === 'position' ? '📍' : 
                    type === 'add' ? '✅' : 
                    type === 'remove' ? '🗑️' : '📖';
        
        notification.innerHTML = `
            <span class="notification-icon">${icon}</span>
            <span class="notification-text">${message}</span>
        `;

        notificationArea.appendChild(notification);

        // Animation d'apparition
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        // Suppression automatique après 3 secondes
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
    }

    // Modifier la méthode showNotification existante pour utiliser le panneau
    showNotification(message, type) {
        // Si le panneau est ouvert, utiliser les notifications du panneau
        const panel = document.getElementById('bookmarkPanel');
        if (panel && panel.classList.contains('open')) {
            this.showPanelNotification(message, type);
            return;
        }

        // Sinon, utiliser l'ancienne méthode pour les notifications externes
        const notification = document.createElement('div');
        notification.className = `bookmark-notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'add' ? '#27ae60' : '#e74c3c'};
            color: white;
            padding: 10px 15px;
            border-radius: 5px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    // Configuration de l'écoute du clavier
    setupKeyboardListener() {
        document.addEventListener('keydown', (e) => {
            if (e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.altKey) {
                const hoveredLine = document.querySelector('.dialogue-line:hover, .scene-header:hover');
                if (hoveredLine) {
                    e.preventDefault();
                    this.toggleBookmark(hoveredLine);
                }
            } else if (e.key.toLowerCase() === 'b' && !e.ctrlKey && !e.altKey) {
                e.preventDefault();
                this.togglePanel();
            }
        });
    }

    // Configuration du survol des lignes
    setupLineHover() {
        // Ajouter des classes pour identifier les lignes
        document.querySelectorAll('.dialogue span, .scene-header').forEach((element, index) => {
            element.classList.add('dialogue-line');
            element.setAttribute('data-line-id', index);
            
            // Ajouter un indicateur de marque-page
            const indicator = document.createElement('span');
            indicator.className = 'bookmark-indicator';
            indicator.innerHTML = '📌';
            indicator.style.display = 'none';
            element.appendChild(indicator);
        });

        // Ajouter les styles CSS dynamiquement
        this.addBookmarkStyles();
    }

    // Mettre à jour les styles CSS
    addBookmarkStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .bookmark-panel {
                position: fixed;
                top: 80px;
                right: -350px;
                width: 330px;
                height: calc(100vh - 100px);
                background: var(--bg-color, #fff);
                border: 2px solid var(--accent-color, #e74c3c);
                border-radius: 10px;
                z-index: 1000;
                transition: right 0.3s ease;
                overflow: hidden;
                box-shadow: -5px 0 15px rgba(0,0,0,0.1);
                display: flex;
                flex-direction: column;
            }

            .bookmark-panel.open {
                right: 20px;
            }

            .bookmark-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 15px;
                background: var(--accent-color, #e74c3c);
                color: white;
                border-bottom: 1px solid rgba(255,255,255,0.2);
                flex-shrink: 0;
            }

            .bookmark-header h3 {
                margin: 0;
                font-size: 16px;
            }

            .bookmark-toggle {
                background: none;
                border: none;
                color: white;
                font-size: 20px;
                cursor: pointer;
                padding: 0;
                width: 25px;
                height: 25px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .bookmark-notification-area {
                position: relative;
                min-height: 0;
                flex-shrink: 0;
            }

            .panel-notification {
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 8px 15px;
                background: var(--secondary-bg, #f8f9fa);
                border-bottom: 1px solid var(--border-color, #eee);
                color: var(--text-color, #333);
                font-size: 12px;
                transform: translateY(-100%);
                opacity: 0;
                transition: all 0.3s ease;
            }

            .panel-notification.show {
                transform: translateY(0);
                opacity: 1;
            }

            .panel-notification-settings {
                background: rgba(52, 152, 219, 0.1);
                color: #3498db;
                border-left: 3px solid #3498db;
            }

            .panel-notification-position {
                background: rgba(52, 152, 219, 0.1);
                color: #3498db;
                border-left: 3px solid #3498db;
            }

            .panel-notification-add {
                background: rgba(46, 204, 113, 0.1);
                color: #27ae60;
                border-left: 3px solid #27ae60;
            }

            .panel-notification-remove {
                background: rgba(231, 76, 60, 0.1);
                color: #e74c3c;
                border-left: 3px solid #e74c3c;
            }

            .notification-icon {
                font-size: 14px;
                flex-shrink: 0;
            }

            .notification-text {
                flex: 1;
                font-weight: 500;
            }

            .bookmark-content {
                flex: 1;
                overflow-y: auto;
                padding: 0;
            }

            .settings-section,
            .reading-position-section, 
            .bookmarks-section {
                padding: 15px;
                border-bottom: 1px solid var(--border-color, #eee);
            }

            .bookmarks-section {
                border-bottom: none;
            }

            .section-title {
                margin: 0 0 10px 0;
                font-size: 14px;
                font-weight: bold;
                color: var(--accent-color, #e74c3c);
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .auto-restore-setting {
                margin-bottom: 0;
            }

            .setting-label {
                display: block;
                font-size: 12px;
                font-weight: bold;
                margin-bottom: 8px;
                color: var(--text-color, #666);
            }

            .setting-options {
                display: flex;
                flex-direction: column;
                gap: 6px;
            }

            .radio-option {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                color: var(--text-color, #666);
                cursor: pointer;
                padding: 4px 8px;
                border-radius: 4px;
                transition: background-color 0.2s ease;
            }

            .radio-option:hover {
                background: var(--hover-bg, #f0f0f0);
            }

            .radio-option input[type="radio"] {
                margin: 0;
                accent-color: var(--accent-color, #e74c3c);
            }

            .reading-position-item {
                margin-bottom: 0;
            }

            .position-item {
                background: var(--secondary-bg, #f8f9fa);
                border: 1px solid var(--border-color, #ddd);
                border-radius: 8px;
                padding: 12px;
                cursor: pointer;
                transition: all 0.2s ease;
            }

            .position-item:hover {
                background: var(--hover-bg, #e9ecef);
                transform: translateY(-1px);
            }

            .position-preview {
                font-size: 12px;
                color: var(--text-color, #666);
                line-height: 1.4;
                margin-bottom: 5px;
            }

            .position-time {
                font-size: 11px;
                color: var(--accent-color, #e74c3c);
                font-weight: bold;
            }

            .no-position, .no-bookmarks {
                text-align: center;
                color: var(--text-color, #999);
                font-style: italic;
                margin: 20px 0;
                font-size: 12px;
            }

            .bookmark-list {
                padding: 0;
            }

            .bookmark-item {
                background: var(--secondary-bg, #f8f9fa);
                border: 1px solid var(--border-color, #ddd);
                border-radius: 8px;
                padding: 12px;
                margin-bottom: 10px;
                cursor: pointer;
                transition: all 0.2s ease;
                position: relative;
            }

            .bookmark-item:hover {
                background: var(--hover-bg, #e9ecef);
                transform: translateY(-1px);
            }

            .bookmark-title {
                font-weight: bold;
                color: var(--accent-color, #e74c3c);
                font-size: 14px;
                margin-bottom: 5px;
            }

            .bookmark-text {
                font-size: 12px;
                color: var(--text-color, #666);
                line-height: 1.4;
            }

            .bookmark-delete {
                position: absolute;
                top: 8px;
                right: 8px;
                background: none;
                border: none;
                color: #999;
                cursor: pointer;
                font-size: 12px;
                padding: 2px 5px;
                border-radius: 3px;
            }

            .bookmark-delete:hover {
                background: #ff4757;
                color: white;
            }

            .bookmark-btn {
                background: var(--accent-color, #e74c3c);
                border: none;
                color: white;
                border-radius: 5px;
                padding: 8px 12px;
                cursor: pointer;
                font-size: 16px;
                transition: all 0.2s ease;
                margin-left: 10px;
            }

            .bookmark-btn:hover {
                background: var(--accent-hover, #c0392b);
                transform: scale(1.05);
            }

            .dialogue-line {
                position: relative;
                cursor: text;
            }

            .dialogue-line:hover {
                background: rgba(231, 76, 60, 0.1);
                border-radius: 3px;
                padding: 2px 4px;
                margin: -2px -4px;
            }

            .bookmark-indicator {
                position: absolute;
                right: -25px;
                top: 50%;
                transform: translateY(-50%);
                font-size: 12px;
                opacity: 0.7;
            }

            .dialogue-line.bookmarked .bookmark-indicator {
                display: inline-block !important;
            }

            /* Animations pour les notifications de position */
            @keyframes slideInFromTop {
                from { 
                    transform: translateX(-50%) translateY(-100%); 
                    opacity: 0; 
                }
                to { 
                    transform: translateX(-50%) translateY(0); 
                    opacity: 1; 
                }
            }
            
            @keyframes slideOutToTop {
                from { 
                    transform: translateX(-50%) translateY(0); 
                    opacity: 1; 
                }
                to { 
                    transform: translateX(-50%) translateY(-100%); 
                    opacity: 0; 
                }
            }

            /* Adaptations pour les thèmes */
            .dark-mode .bookmark-panel {
                background: #232d3b;
                border-color: #c800a1;
                color: #e0d8f6;
            }

            .dark-mode .bookmark-header {
                background: #c800a1;
            }

            .dark-mode .settings-section,
            .dark-mode .reading-position-section,
            .dark-mode .bookmarks-section {
                border-bottom-color: #3a4a5c;
            }

            .dark-mode .section-title {
                color: #c800a1;
            }

            .dark-mode .radio-option:hover {
                background: #2a3542;
            }

            .dark-mode .position-item,
            .dark-mode .bookmark-item {
                background: #1a2332;
                border-color: #3a4a5c;
            }

            .dark-mode .position-item:hover,
            .dark-mode .bookmark-item:hover {
                background: #2a3542;
            }

            .dark-mode .position-time,
            .dark-mode .bookmark-title {
                color: #c800a1;
            }

            .dark-mode .bookmark-btn {
                background: #c800a1;
            }

            .bluemode .bookmark-panel {
                background: #11235a;
                border-color: #185adb;
                color: #eaf6fb;
            }

            .bluemode .bookmark-header {
                background: #185adb;
            }

            .bluemode .settings-section,
            .bluemode .reading-position-section,
            .bluemode .bookmarks-section {
                border-bottom-color: #2a4f85;
            }

            .bluemode .section-title {
                color: #185adb;
            }

            .bluemode .radio-option:hover {
                background: #1a2f65;
            }

            .bluemode .position-item,
            .bluemode .bookmark-item {
                background: #1a2f65;
                border-color: #2a4f85;
            }

            .bluemode .position-time,
            .bluemode .bookmark-title {
                color: #185adb;
            }

            .bluemode .bookmark-btn {
                background: #185adb;
            }

            .greenmode .bookmark-panel {
                background: #E8F4E5;
                border-color: #2ecc71;
                color: #046307;
            }

            .greenmode .bookmark-header {
                background: #2ecc71;
            }

            .greenmode .settings-section,
            .greenmode .reading-position-section,
            .greenmode .bookmarks-section {
                border-bottom-color: #c8e6c9;
            }

            .greenmode .section-title {
                color: #27ae60;
            }

            .greenmode .radio-option:hover {
                background: #d4edda;
            }

            .greenmode .position-item,
            .greenmode .bookmark-item {
                background: #f0f8ed;
                border-color: #c8e6c9;
            }

            .greenmode .position-time,
            .greenmode .bookmark-title {
                color: #27ae60;
            }

            .greenmode .bookmark-btn {
                background: #2ecc71;
            }

            /* Adaptations pour les thèmes - notifications du panneau */
            .dark-mode .panel-notification {
                background: #1a2332;
                border-bottom-color: #3a4a5c;
                color: #e0d8f6;
            }

            .dark-mode .panel-notification-settings {
                background: rgba(52, 152, 219, 0.2);
                color: #5dade2;
            }

            .dark-mode .panel-notification-position {
                background: rgba(52, 152, 219, 0.2);
                color: #5dade2;
            }

            .dark-mode .panel-notification-add {
                background: rgba(46, 204, 113, 0.2);
                color: #58d68d;
            }

            .dark-mode .panel-notification-remove {
                background: rgba(231, 76, 60, 0.2);
                color: #ec7063;
            }

            .bluemode .panel-notification {
                background: #1a2f65;
                border-bottom-color: #2a4f85;
                color: #eaf6fb;
            }

            .bluemode .panel-notification-settings {
                background: rgba(24, 90, 219, 0.2);
                color: #5dade2;
            }

            .bluemode .panel-notification-position {
                background: rgba(24, 90, 219, 0.2);
                color: #5dade2;
            }

            .greenmode .panel-notification {
                background: #f0f8ed;
                border-bottom-color: #c8e6c9;
                color: #046307;
            }

            .greenmode .panel-notification-settings {
                background: rgba(46, 204, 113, 0.2);
                color: #27ae60;
            }

            .greenmode .panel-notification-position {
                background: rgba(46, 204, 113, 0.2);
                color: #27ae60;
            }
        `;
        document.head.appendChild(style);
    }

    // Sauvegarder la position de lecture
    saveReadingPosition() {
        localStorage.setItem('wns-reading-position', JSON.stringify(this.readingPosition));
    }

    // Charger la position de lecture
    loadReadingPosition() {
        const saved = localStorage.getItem('wns-reading-position');
        return saved ? JSON.parse(saved) : {};
    }

    // Sauvegarder les marque-pages
    saveBookmarks() {
        localStorage.setItem('wns-bookmarks', JSON.stringify(this.bookmarks));
    }

    // Charger les marque-pages
    loadBookmarks() {
        const saved = localStorage.getItem('wns-bookmarks');
        return saved ? JSON.parse(saved) : {};
    }
}

// Initialiser le gestionnaire de marque-pages
let bookmarkManager;
document.addEventListener('DOMContentLoaded', () => {
    bookmarkManager = new BookmarkManager();
    
    // Vérifier les marque-pages dans l'URL après le chargement
    setTimeout(() => {
        bookmarkManager.checkUrlBookmark();
    }, 1000);
});

// Ajouter les animations CSS
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(animationStyle);
