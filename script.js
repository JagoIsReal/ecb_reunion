// Core docsify

window.$docsify = {
    notFoundPage: '404.md',
    loadSidebar: false,
    loadNavbar: false,
    loadFooter: 'footer.md',
    coverpage: true,    
    homepage: "accueil.md",
    name: "ECB Réunion",
};

// Fonction pour mettre à jour l'année footer

function updateFooterYear() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
    return true;
  }
  return false;
}

const observer = new MutationObserver(() => {
  if (updateFooterYear()) {
    observer.disconnect();
  }
});

observer.observe(document.body, { childList: true, subtree: true });

// Navbar

function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}