// Les deux appels à l'action de la section « Play » pointent vers des fichiers qui existeront
// quand la démo sera publiée. Tant qu'ils manquent, on le dit clairement au visiteur.
const demoFolder = 'demo/';

document.querySelectorAll('[data-demo]').forEach(link => {
  link.addEventListener('click', async event => {
    event.preventDefault();
    try {
      const response = await fetch(`${demoFolder}index.html`, { method: 'HEAD' });
      if (response.ok) {
        window.location.href = demoFolder;
        return;
      }
    } catch (error) {
      // pas de build publié : on garde le message ci-dessous
    }
    showNote('The browser demo is not online yet. It ships with the next update.');
  });
});

document.querySelectorAll('[data-download]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    showNote('The Windows build is being packaged. Ask us for the demo file at the fair.');
  });
});

function showNote(message) {
  const note = document.querySelector('[data-demo-note]');
  if (note) {
    note.textContent = message;
  }
}
