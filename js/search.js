// Search functionality for WaNoSekai site
const chapters = [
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
  { name: "Chapitre 11", file: "chapitre11.html" },
  { name: "Chapitre 12", file: "chapitre12.html" },
  { name: "Chapitre 13", file: "chapitre13.html" },
  { name: "Chapitre 14", file: "chapitre14.html" },
  { name: "Chapitre 15", file: "chapitre15.html" },
  { name: "Chapitre 16", file: "chapitre16.html" },
  { name: "Chapitre 17", file: "chapitre17.html" },
  { name: "Chapitre 18", file: "chapitre18.html" },
  { name: "Chapitre 19", file: "chapitre19.html" },
  { name: "Chapitre 20", file: "chapitre20.html" },
  { name: "Personnages", file: "personnages.html" },
  { name: "Akuen Sinshi", file: "akuen.html" },
  { name: "Kutai Sinshi", file: "kutai.html" },
  { name: "Ainia Hyoku", file: "ainia.html" },
  { name: "Ataki Harudi", file: "ataki.html" },
  { name: "Chyuji Kuniharu", file: "chyuji.html" },
  { name: "Liste des Chapitres", file: "listechap.html" },
  { name: "Liste des Chapitres 11-20", file: "listechap-2.html" },
  { name: "Accueil", file: "index.html" },
  { name: "Abilités", file: "abilities.html" },
  { name: "Abilités de Glace", file: "glace.html" },
  { name: "Glace", file: "glace.html" },
  { name: "Shivering Heal", file: "shivering-heal.html" },
  { name: "Abilités de Feu", file: "feu.html" },
  { name: "Feu", file: "feu.html" },
  { name: "Burning Ashes", file: "burning-ashes.html" },
  { name: "Fire Feel", file: "fire-feel.html" },
  { name: "Firefly Wrath", file: "firefly-wrath.html" },
  { name: "Reflect Dye", file: "reflect-dye.html" },
  { name: "Scorching Crane", file: "scorching-crane.html" }
];

function initializeSearch() {
  const searchInput = document.getElementById('searchInput');
  const autocompleteList = document.getElementById('autocomplete-list');
  const searchForm = document.getElementById('searchForm');

  if (!searchInput || !autocompleteList || !searchForm) return;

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
      item.style.padding = '0.4em 1em';
      item.style.cursor = 'pointer';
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

// Initialize search when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeSearch);
