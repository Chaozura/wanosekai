// Gestion globale des modes de couleur pour toutes les pages

document.addEventListener('DOMContentLoaded', function() {
    // Éléments du sélecteur de mode
    const darkModeCss = document.getElementById('darkmode-css');
    const blueModeCss = document.getElementById('bluemode-css');
    const greenModeCss = document.getElementById('greenmode-css');
    const colorModeBtn = document.getElementById('colorModeBtn');
    const colorModeList = document.getElementById('colorModeList');
    
    // Fonction principale pour changer le mode de couleur
    function setColorMode(mode) {
        // Réinitialisation
        document.body.classList.remove('dark-mode', 'bluemode', 'greenmode');
        
        // Désactiver toutes les feuilles de style alternatives
        if (darkModeCss) darkModeCss.setAttribute('disabled', 'disabled');
        if (blueModeCss) blueModeCss.setAttribute('disabled', 'disabled');
        if (greenModeCss) greenModeCss.setAttribute('disabled', 'disabled');
        
        // Application du mode choisi
        if (mode === 'dark') {
            if (darkModeCss) darkModeCss.removeAttribute('disabled');
            document.body.classList.add('dark-mode');
            applyColorToElements('#fff', '#232d3b', '#fff');
        } else if (mode === 'blue') {
            if (blueModeCss) blueModeCss.removeAttribute('disabled');
            document.body.classList.add('bluemode');
            applyColorToElements('#fff', '#11235a', '#fff');
        } else if (mode === 'green') {
            if (greenModeCss) greenModeCss.removeAttribute('disabled');
            document.body.classList.add('greenmode');
            applyColorToElements('#fff', '#1b3a26', '#fff');
        } else if (mode === 'light') {
            applyColorToElements('#e74c3c', '#fff6f0', '#e74c3c');
        } else if (mode === 'auto') {
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                setColorMode('dark');
            } else {
                setColorMode('light');
            }
            localStorage.setItem('wns-colormode', 'auto');
            return;
        }
        
        // Sauvegarder le choix
        localStorage.setItem('wns-colormode', mode);
        
        // Mettre à jour le lecteur musical si présent
        if (typeof MusicPlayer !== 'undefined' && MusicPlayer.updateTheme) {
            MusicPlayer.updateTheme(mode);
        }
    }
    
    // Fonction pour appliquer les couleurs aux éléments de navigation
    function applyColorToElements(textColor, bgColor, strokeColor) {
        // Boutons de navigation avec classe .chapter-nav-btn span
        const navButtons = document.querySelectorAll('.chapter-nav-btn span');
        navButtons.forEach(btn => {
            if (btn) btn.style.color = textColor;
        });
        
        // Bouton d'accueil textuel
        const homeTextBtn = document.getElementById('homeTextBtn');
        if (homeTextBtn) {
            const span = homeTextBtn.querySelector('span');
            if (span) span.style.color = textColor;
        }
        
        // Bouton chapitre précédent
        const prevChapterBtn = document.getElementById('prevChapterBtn');
        if (prevChapterBtn) {
            const span = prevChapterBtn.querySelector('span');
            if (span) span.style.color = textColor;
        }
        
        // Bouton liste des chapitres
        const chaptersListBtn = document.getElementById('chaptersListBtn');
        if (chaptersListBtn) {
            const span = chaptersListBtn.querySelector('span');
            if (span) span.style.color = textColor;
        }
        
        // Bouton chapitre suivant
        const nextChapterBtn = document.getElementById('nextChapterBtn');
        if (nextChapterBtn) {
            const span = nextChapterBtn.querySelector('span');
            if (span) span.style.color = textColor;
        }
    }
    
    // Ajouter le contenu au bouton et à la liste des modes s'ils sont vides
    if (colorModeBtn && !colorModeBtn.innerHTML.trim()) {
        colorModeBtn.innerHTML = '🎨 Mode';
    }
    
    if (colorModeList && !colorModeList.innerHTML.trim()) {
        colorModeList.innerHTML = `
            <div class="color-mode-option" data-mode="light">🌞 Mode Clair</div>
            <div class="color-mode-option" data-mode="dark">🌙 Mode Sombre</div>
            <div class="color-mode-option" data-mode="blue">💙 Mode Bleu foncé</div>
            <div class="color-mode-option" data-mode="green">🌿 Mode Vert</div>
            <div class="color-mode-option" data-mode="auto">🖥️ Mode Auto</div>
        `;
    }
    
    // Gestion des événements du sélecteur de mode
    if (colorModeBtn) {
        colorModeBtn.addEventListener('click', function() {
            if (colorModeList) {
                colorModeList.style.display = colorModeList.style.display === 'block' ? 'none' : 'block';
            }
        });
    }
    
    // Fermer le menu si on clique ailleurs
    document.addEventListener('click', function(e) {
        if (colorModeBtn && colorModeList && !colorModeBtn.contains(e.target) && !colorModeList.contains(e.target)) {
            colorModeList.style.display = 'none';
        }
    });
    
    // Gestion des options de couleur
    if (colorModeList) {
        const options = colorModeList.querySelectorAll('.color-mode-option');
        options.forEach(function(opt) {
            opt.addEventListener('click', function() {
                const mode = this.getAttribute('data-mode');
                setColorMode(mode);
                colorModeList.style.display = 'none';
            });
        });
    }
    
    // Détection du changement de préférence système
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (localStorage.getItem('wns-colormode') === 'auto') {
            setColorMode('auto');
        }
    });
    
    // Initialisation du mode de couleur
    function initColorMode() {
        const savedMode = localStorage.getItem('wns-colormode');
        if (!savedMode || savedMode === 'auto') {
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                setColorMode('dark');
            } else {
                setColorMode('light');
            }
        } else {
            setColorMode(savedMode);
        }
    }
    
    // Configurer les événements de clic pour les boutons de navigation
    const audio = document.getElementById('clickSound');
    
    function playClickAndGo(e, url) {
        if (audio) {
            e.preventDefault();
            audio.currentTime = 0;
            audio.play();
            audio.onended = function() {
                window.location.href = url;
            };
        } else {
            window.location.href = url;
        }
    }
    
    const homeTextBtn = document.getElementById('homeTextBtn');
    const prevChapterBtn = document.getElementById('prevChapterBtn');
    const chaptersListBtn = document.getElementById('chaptersListBtn');
    const nextChapterBtn = document.getElementById('nextChapterBtn');
    
    if (homeTextBtn) {
        homeTextBtn.addEventListener('click', function(e) {
            playClickAndGo(e, "index.html");
        });
    }
    
    if (prevChapterBtn) {
        prevChapterBtn.addEventListener('click', function(e) {
            const prevChapter = prevChapterBtn.getAttribute('href');
            if (prevChapter) {
                playClickAndGo(e, prevChapter);
            }
        });
    }
    
    if (chaptersListBtn) {
        chaptersListBtn.addEventListener('click', function(e) {
            playClickAndGo(e, "listechap.html");
        });
    }
    
    if (nextChapterBtn) {
        nextChapterBtn.addEventListener('click', function(e) {
            const nextChapter = nextChapterBtn.getAttribute('href');
            if (nextChapter) {
                playClickAndGo(e, nextChapter);
            }
        });
    }
    
    // Fonction pour suivre le dernier chapitre visité
    function trackLastChapter() {
        const currentPage = window.location.pathname.toLowerCase();
        const chapterMatch = currentPage.match(/chapitre(\d+)\.html/);
        if (chapterMatch) {
            const chapterNumber = chapterMatch[1];
            localStorage.setItem('wns-last-chapter', chapterNumber);
        }
    }
    
    // Initialisation au chargement
    initColorMode();
    trackLastChapter();
});
    function initGlobalSearch() {
        const chapters = [
            { name: "Accueil", file: "index.html" },
            { name: "Liste des chapitres", file: "listechap.html" },
            { name: "Chapitre 1", file: "chapitre1.html" },
            { name: "Chapitre 2", file: "chapitre2.html" },
            { name: "Chapitre 3", file: "chapitre3.html" },
            { name: "Chapitre 4", file: "chapitre4.html" },
            { name: "Chapitre 5", file: "chapitre5.html" },
            { name: "Chapitre 6", file: "chapitre6.html" },
            { name: "Chapitre 7", file: "chapitre7.html" },
            { name: "Chapitre 8", file: "chapitre8.html" },
            { name: "Chapitre 9", file: "chapitre9.html" },
            { name: "Chapitre 10", file: "chapitre10.html" },
            { name: "Personnages", file: "personnages.html" },
            { name: "Akuen Sinshi", file: "perso-akuen.html" },
            { name: "Kutai Sinshi", file: "perso-kutai.html" },
            { name: "Ainia Hyoku", file: "perso-ainia.html" },
            { name: "Chyūji Kunikaru", file: "perso-chyuuji.html" },
            { name: "Ataki", file: "perso-ataki.html" },
            { name: "Abilités", file: "abilities.html" },
            { name: "Lecteur de musique", file: "lecteurmp3.html" }
        ];

        const searchInput = document.getElementById('searchInput');
        const autocompleteList = document.getElementById('autocomplete-list');

        if (!searchInput || !autocompleteList) return;

        let activeIndex = -1;

        // Appliquer les styles en fonction du mode de couleur
        function applyColorModeStyles(element) {
            const colorMode = getColorMode();
            if (colorMode === 'dark') {
                element.style.backgroundColor = '#232d3b';
                element.style.color = '#e0d8f6';
                element.style.borderBottom = '1px solid #3a235a';
            } else if (colorMode === 'blue') {
                element.style.backgroundColor = '#11235a';
                element.style.color = '#eaf6fb';
                element.style.borderBottom = '1px solid #185adb';
            } else if (colorMode === 'green') {
                element.style.backgroundColor = '#1b3a26';
                element.style.color = '#e8f5e9';
                element.style.borderBottom = '1px solid #4caf50';
            } else {
                element.style.backgroundColor = '#fff';
                element.style.color = '#333';
                element.style.borderBottom = '1px solid #eee';
            }
        }

        searchInput.addEventListener('input', function() {
            const val = this.value.trim().toLowerCase();
            autocompleteList.innerHTML = '';
            activeIndex = -1;
            
            if (!val) {
                autocompleteList.style.display = 'none';
                return;
            }
            
            const matches = chapters.filter(ch =>
                ch.name.toLowerCase().indexOf(val) === 0 || ch.file.toLowerCase().indexOf(val) === 0
            );
            
            if (matches.length === 0) {
                autocompleteList.style.display = 'none';
                return;
            }
            
            matches.forEach(ch => {
                const item = document.createElement('div');
                item.textContent = ch.name;
                item.className = 'global-autocomplete-item';
                item.style.padding = '0.4em 1em';
                item.style.cursor = 'pointer';
                
                applyColorModeStyles(item);
                
                item.addEventListener('mouseover', () => {
                    const colorMode = getColorMode();
                    if (colorMode === 'dark') {
                        item.style.backgroundColor = '#3a235a';
                    } else if (colorMode === 'blue') {
                        item.style.backgroundColor = '#1a2d6b';
                    } else if (colorMode === 'green') {
                        item.style.backgroundColor = '#2d4c37';
                    } else {
                        item.style.backgroundColor = '#ffe4e4';
                    }
                });
                
                item.addEventListener('mouseout', () => {
                    applyColorModeStyles(item);
                });
                
                item.addEventListener('mousedown', function(e) {
                    window.location.href = ch.file;
                });
                
                autocompleteList.appendChild(item);
            });
            
            autocompleteList.style.display = 'block';
        });

        // Navigation au clavier
        searchInput.addEventListener('keydown', function(e) {
            const items = autocompleteList.querySelectorAll('.global-autocomplete-item');
            
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                
                if (activeIndex >= 0) {
                    items[activeIndex].classList.remove('active');
                    applyColorModeStyles(items[activeIndex]);
                }
                
                activeIndex = (activeIndex + 1) % items.length;
                items[activeIndex].classList.add('active');
                
                const colorMode = getColorMode();
                if (colorMode === 'dark') {
                    items[activeIndex].style.backgroundColor = '#3a235a';
                } else if (colorMode === 'blue') {
                    items[activeIndex].style.backgroundColor = '#1a2d6b';
                } else if (colorMode === 'green') {
                    items[activeIndex].style.backgroundColor = '#2d4c37';
                } else {
                    items[activeIndex].style.backgroundColor = '#ffe4e4';
                }
                
                items[activeIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                
                if (activeIndex >= 0) {
                    items[activeIndex].classList.remove('active');
                    applyColorModeStyles(items[activeIndex]);
                }
                
                activeIndex = activeIndex <= 0 ? items.length - 1 : activeIndex - 1;
                items[activeIndex].classList.add('active');
                
                const colorMode = getColorMode();
                if (colorMode === 'dark') {
                    items[activeIndex].style.backgroundColor = '#3a235a';
                } else if (colorMode === 'blue') {
                    items[activeIndex].style.backgroundColor = '#1a2d6b';
                } else if (colorMode === 'green') {
                    items[activeIndex].style.backgroundColor = '#2d4c37';
                } else {
                    items[activeIndex].style.backgroundColor = '#ffe4e4';
                }
                
                items[activeIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'Enter') {
                e.preventDefault();
                
                const val = searchInput.value.trim().toLowerCase();
                if (!val) return;
                
                // Easter egg
                if (val === "kiks" || val === "kiks est chiant") {
                    window.location.href = "bam.html";
                    searchInput.value = '';
                    autocompleteList.style.display = 'none';
                    return;
                }
                
                // Si un élément est actif, naviguer vers celui-ci
                if (activeIndex >= 0) {
                    items[activeIndex].click();
                } else {
                    // Sinon, chercher une correspondance exacte ou partielle
                    let found = chapters.find(function(ch) {
                        return ch.name.toLowerCase() === val || ch.file.toLowerCase() === val;
                    });
                    
                    if (!found) {
                        found = chapters.find(function(ch) {
                            return ch.name.toLowerCase().includes(val) || ch.file.toLowerCase().includes(val);
                        });
                    }
                    
                    if (found) {
                        window.location.href = found.file;
                    } else {
                        alert("Aucune page trouvée pour : " + val);
                    }
                }
            } else if (e.key === 'Escape') {
                autocompleteList.style.display = 'none';
            }
        });

        document.addEventListener('click', function(e) {
            if (!autocompleteList.contains(e.target) && e.target !== searchInput) {
                autocompleteList.style.display = 'none';
            }
        });

        // Gestion du formulaire de recherche
        const searchForm = document.getElementById('searchForm');
        if (searchForm) {
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                var val = searchInput.value.trim().toLowerCase();
                if (!val) return;
                
                if (val === "kiks" || val === "kiks est chiant") {
                    window.location.href = "bam.html";
                    searchInput.value = '';
                    autocompleteList.style.display = 'none';
                    return;
                }
                
                var found = chapters.find(function(ch) {
                    return ch.name.toLowerCase() === val || ch.file.toLowerCase() === val;
                });
                
                if (!found) {
                    found = chapters.find(function(ch) {
                        return ch.name.toLowerCase().includes(val) || ch.file.toLowerCase().includes(val);
                    });
                }
                
                if (found) {
                    window.location.href = found.file;
                } else {
                    alert("Aucun chapitre trouvé pour : " + val);
                }
            });
        }

        // Styles initiaux pour l'autocomplétion
        autocompleteList.style.position = 'absolute';
        autocompleteList.style.width = '100%';
        autocompleteList.style.maxHeight = '280px';
        autocompleteList.style.overflowY = 'auto';
        autocompleteList.style.zIndex = '1000';
        autocompleteList.style.borderRadius = '0 0 8px 8px';
        autocompleteList.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        
        const colorMode = getColorMode();
        autocompleteList.style.border = `1.5px solid ${colorMode === 'dark' ? '#c800a1' : 
                                                colorMode === 'blue' ? '#185adb' : 
                                                colorMode === 'green' ? '#4caf50' : '#e74c3c'}`;
        autocompleteList.style.backgroundColor = colorMode === 'dark' ? '#232d3b' : 
                                               colorMode === 'blue' ? '#11235a' : 
                                               colorMode === 'green' ? '#1b3a26' : '#fff';
    }
    
    // Fonction pour suivre le dernier chapitre visité
    function trackLastChapter() {
        const currentPage = window.location.pathname.toLowerCase();
        const chapterMatch = currentPage.match(/chapitre(\d+)\.html/);
        if (chapterMatch) {
            const chapterNumber = chapterMatch[1];
            localStorage.setItem('wns-last-chapter', chapterNumber);
        }
    }
    
    // Initialisation au chargement
    initColorMode();
    initGlobalSearch();
    trackLastChapter();

        // Obtenir le mode de couleur actuel
        function getColorMode() {
            if (document.body.classList.contains('dark-mode')) {
                return 'dark';
            } else if (document.body.classList.contains('bluemode')) {
                return 'blue';
            } else if (document.body.classList.contains('greenmode')) {
                return 'green';
            } else {
                return 'light';
            }
        }

        searchInput.addEventListener('input', function() {
            const val = this.value.trim().toLowerCase();
            autocompleteList.innerHTML = '';
            if (!val) {
                autocompleteList.style.display = 'none';
                return;
            }
            const matches = chapters.filter(ch =>
                ch.name.toLowerCase().indexOf(val) === 0 || ch.file.toLowerCase().indexOf(val) === 0
            );
            if (matches.length === 0) {
                autocompleteList.style.display = 'none';
                return;
            }
            matches.forEach(ch => {
                const item = document.createElement('div');
                item.textContent = ch.name;
                item.className = 'global-autocomplete-item';
                item.style.padding = '0.4em 1em';
                item.style.cursor = 'pointer';
                
                // Appliquer des styles spécifiques au mode
                applyColorModeStyles(item);
                
                // Effet de survol
                item.addEventListener('mouseover', () => {
                    const colorMode = getColorMode();
                    if (colorMode === 'dark') {
                        item.style.backgroundColor = '#3a235a';
                    } else if (colorMode === 'blue') {
                        item.style.backgroundColor = '#1a2d6b';
                    } else if (colorMode === 'green') {
                        item.style.backgroundColor = '#2d4c37';
                    } else {
                        item.style.backgroundColor = '#ffe4e4';
                    }
                });
                
                item.addEventListener('mouseout', () => {
                    applyColorModeStyles(item);
                });
                
                item.addEventListener('mousedown', function(e) {
                    window.location.href = ch.file;
                });
                autocompleteList.appendChild(item);
            });
            autocompleteList.style.display = 'block';
        });

        document.addEventListener('click', function(e) {
            if (!autocompleteList.contains(e.target) && e.target !== searchInput) {
                autocompleteList.style.display = 'none';
            }
        });

        // Gestion du formulaire de recherche
        const searchForm = document.getElementById('searchForm');
        if (searchForm) {
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                var val = searchInput.value.trim().toLowerCase();
                if (!val) return;
                if (val === "kiks" || val === "kiks est chiant") {
                    window.location.href = "bam.html";
                    searchInput.value = '';
                    autocompleteList.style.display = 'none';
                    return;
                }
                var found = chapters.find(function(ch) {
                    return ch.name.toLowerCase() === val || ch.file.toLowerCase() === val;
                });
                if (!found) {
                    found = chapters.find(function(ch) {
                        return ch.name.toLowerCase().includes(val) || ch.file.toLowerCase().includes(val);
                    });
                }
                if (found) {
                    window.location.href = found.file;
                } else {
                    alert("Aucun chapitre trouvé pour : " + val);
                }
            });
        }

        // Styles initiaux pour l'autocomplétion
        autocompleteList.style.position = 'absolute';
        autocompleteList.style.width = '100%';
        autocompleteList.style.maxHeight = '280px';
        autocompleteList.style.overflowY = 'auto';
        autocompleteList.style.zIndex = '1000';
        autocompleteList.style.borderRadius = '0 0 8px 8px';
        autocompleteList.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        autocompleteList.style.border = `1.5px solid ${getColorMode() === 'dark' ? '#c800a1' : 
                                                getColorMode() === 'blue' ? '#185adb' : 
                                                getColorMode() === 'green' ? '#4caf50' : '#056f27ff'}`;
        autocompleteList.style.backgroundColor = getColorMode() === 'dark' ? '#232d3b' : 
                                               getColorMode() === 'blue' ? '#11235a' : 
                                               getColorMode() === 'green' ? '#1b3a26' : '#fff';
    
    
    // Fonction pour suivre le dernier chapitre visité
    function trackLastChapter() {
      const currentPage = window.location.pathname.toLowerCase();
      const chapterMatch = currentPage.match(/chapitre(\d+)\.html/);
      if (chapterMatch) {
        const chapterNumber = chapterMatch[1];
        localStorage.setItem('wns-last-chapter', chapterNumber);
      }
    }

    // Exécuter le suivi au chargement de la page
    document.addEventListener('DOMContentLoaded', function() {
      trackLastChapter();
    });
    
    // Initialiser au chargement de la page
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(() => {
            // Supprimer l'initialisation de la recherche globale
            if (typeof initChapterSearch === 'function') {
                initChapterSearch(); // Si cette fonction existe déjà
            }
        }, 100);
    });
});
            initGlobalSearch();
            if (typeof initChapterSearch === 'function') {
                initChapterSearch(); // Si cette fonction existe déjà
            }
        }, 100);
    });
});
                    items[activeIndex].style.backgroundColor = '#2d4c37';
                } else {
                    items[activeIndex].style.backgroundColor = '#ffe4e4';
                }
                
                items[activeIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'Enter') {
                e.preventDefault();
                
                const val = searchInput.value.trim().toLowerCase();
                if (!val) return;
                
                // Easter egg
                if (val === "kiks" || val === "kiks est chiant") {
                    window.location.href = "bam.html";
                    searchInput.value = '';
                    autocompleteList.style.display = 'none';
                    return;
                }
                
                // Si un élément est actif, naviguer vers celui-ci
                if (activeIndex >= 0) {
                    items[activeIndex].click();
                } else {
                    // Sinon, chercher une correspondance exacte ou partielle
                    let found = chapters.find(function(ch) {
                        return ch.name.toLowerCase() === val || ch.file.toLowerCase() === val;
                    });
                    
                    if (!found) {
                        found = chapters.find(function(ch) {
                            return ch.name.toLowerCase().includes(val) || ch.file.toLowerCase().includes(val);
                        });
                    }
                    
                    if (found) {
                        window.location.href = found.file;
                    } else {
                        alert("Aucune page trouvée pour : " + val);
                    }
                }
            } else if (e.key === 'Escape') {
                // Fermer l'autocomplétion
                autocompleteList.style.display = 'none';
            }
        });
        
        // Fermer l'autocomplétion en cliquant ailleurs
        document.addEventListener('click', function(e) {
            if (!searchInput.contains(e.target) && !autocompleteList.contains(e.target)) {
                autocompleteList.style.display = 'none';
            }
        });
        
        // Styles initiaux pour l'autocomplétion
        autocompleteList.style.position = 'absolute';
        autocompleteList.style.width = '220px';
        autocompleteList.style.maxHeight = '280px';
        autocompleteList.style.overflowY = 'auto';
        autocompleteList.style.zIndex = '1000';
        autocompleteList.style.borderRadius = '0 0 8px 8px';
        autocompleteList.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        autocompleteList.style.border = `1.5px solid ${getColorMode() === 'dark' ? '#c800a1' : 
                                                getColorMode() === 'blue' ? '#185adb' : 
                                                getColorMode() === 'green' ? '#4caf50' : '#e74c3c'}`;
        autocompleteList.style.backgroundColor = getColorMode() === 'dark' ? '#232d3b' : 
                                               getColorMode() === 'blue' ? '#11235a' : 
                                               getColorMode() === 'green' ? '#1b3a26' : '#fff';
    }
    
    // Initialiser la recherche au chargement de la page
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(() => {
            initChapterSearch();
        }, 100);
    });
    
    // Initialiser la recherche globale au chargement de la page
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(() => {
            initGlobalSearch();
            initChapterSearch(); // Si cette fonction existe déjà
        }, 100);
    });
});
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(() => {
            initChapterSearch();
        }, 100);
    });
    
    // Initialiser la recherche globale au chargement de la page
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(() => {
            initGlobalSearch();
            initChapterSearch(); // Si cette fonction existe déjà
        }, 100);
    });
});
