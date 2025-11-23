class BookmarkManager {
    constructor() {
        this.storageKey = 'wns-bookmarks';
        this.bookmarks = this.loadBookmarks();
        this.init();
    }

    loadBookmarks() {
        const stored = localStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : {};
    }

    saveBookmarks() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.bookmarks));
    }

    addBookmark(chapterName, progress) {
        const pageUrl = window.location.pathname.split('/').pop();
        this.bookmarks[pageUrl] = {
            chapter: chapterName,
            progress: progress,
            timestamp: new Date().toISOString()
        };
        this.saveBookmarks();
    }

    getBookmark(pageUrl) {
        return this.bookmarks[pageUrl];
    }

    getAllBookmarks() {
        return this.bookmarks;
    }

    deleteBookmark(pageUrl) {
        delete this.bookmarks[pageUrl];
        this.saveBookmarks();
    }

    init() {
        // Sauvegarder automatiquement le chapitre actuel toutes les 30 secondes
        setInterval(() => {
            const title = document.querySelector('.novel-title');
            if (title) {
                const progress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
                this.addBookmark(title.textContent, Math.round(progress * 100));
            }
        }, 30000);
    }
}

// Initialiser le gestionnaire
const bookmarkManager = new BookmarkManager();
