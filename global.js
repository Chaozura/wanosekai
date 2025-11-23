// Ce fichier charge et initialise tous les systèmes principaux

document.addEventListener('DOMContentLoaded', () => {
    // Les scripts individuels s'initialisent automatiquement
    // Ce fichier peut être utilisé pour des tâches globales futures
    
    // Exemple: Ajouter un bouton de couleur s'il n'existe pas
    if (!document.getElementById('colorModeBtn')) {
        const topBar = document.querySelector('.chapter-top-bar') || document.body;
        const colorBtn = document.createElement('button');
        colorBtn.id = 'colorModeBtn';
        colorBtn.className = 'home-btn';
        colorBtn.textContent = '🎨 Couleur';
        colorBtn.title = 'Changer le thème de couleur';
        
        const colorList = document.createElement('div');
        colorList.id = 'colorModeList';
        colorList.style.display = 'none';
        
        const container = document.createElement('div');
        container.style.position = 'relative';
        container.appendChild(colorBtn);
        container.appendChild(colorList);
        
        if (topBar) topBar.appendChild(container);
    }
});
