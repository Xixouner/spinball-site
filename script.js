// Deux effets seulement : barre de progression et apparition douce. Aucune image, aucun tracker.

document.documentElement.classList.add('js');

const progress = document.getElementById('progress');

function onScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  if (progress) progress.style.width = `${Math.min(100, ratio * 100)}%`;
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const elements = document.querySelectorAll('.reveal');

// Ce qui est déjà à l'écran apparaît tout de suite : jamais de page vide.
elements.forEach(element => {
  const rect = element.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
    element.classList.add('visible');
  }
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  elements.forEach(element => observer.observe(element));
} else {
  elements.forEach(element => element.classList.add('visible'));
}

// La démo ne se charge qu'à la demande : 54 Mo, on ne les impose pas au visiteur.
const frame = document.getElementById('demo-frame');
const cover = document.getElementById('frame-cover');
const loadButton = document.getElementById('load-demo');

function mountDemo() {
  if (!frame || frame.querySelector('iframe')) {
    return;
  }
  const iframe = document.createElement('iframe');
  iframe.src = 'demo/index.html';
  iframe.title = 'Spinball — playable demo';
  iframe.className = 'demo-iframe';
  iframe.allow = 'fullscreen; gamepad; autoplay';
  iframe.setAttribute('loading', 'eager');
  if (cover) cover.remove();
  frame.appendChild(iframe);
}

if (loadButton) {
  loadButton.addEventListener('click', mountDemo);
}

// ?demo=1 charge directement (pratique pour tester ou montrer sans cliquer).
if (new URLSearchParams(window.location.search).has('demo')) {
  mountDemo();
}

// Plein écran : on cible l'ensemble (cadre + boutons), sinon les boutons disparaissent avec
// l'élément mis en plein écran. Si l'API est refusée, on bascule en mode cinéma en CSS.
const shell = document.getElementById('demo-shell');
const fullscreenButton = document.getElementById('fullscreen-demo');
const exitButton = document.getElementById('exit-demo');

function demoMounted() {
  return Boolean(frame && frame.querySelector('iframe'));
}

function refreshDemoControls() {
  if (!fullscreenButton) return;
  const mounted = demoMounted();
  const cinema = Boolean(shell && shell.classList.contains('cinema'));
  const native = Boolean(document.fullscreenElement);
  fullscreenButton.hidden = !mounted || cinema || native;
  if (exitButton) exitButton.hidden = !(cinema || native);
}

function enterCinema() {
  shell.classList.add('cinema');
  document.body.style.overflow = 'hidden';
  refreshDemoControls();
}

function exitCinema() {
  shell.classList.remove('cinema');
  document.body.style.overflow = '';
  refreshDemoControls();
}

async function enterFullscreen() {
  if (!shell) return;
  const request = shell.requestFullscreen || shell.webkitRequestFullscreen;
  if (!request) {
    enterCinema();
    return;
  }
  try {
    await request.call(shell);
  } catch (error) {
    // Brave, Safari et quelques configurations refusent : le CSS fait le travail.
    enterCinema();
  }
  refreshDemoControls();
}

if (fullscreenButton) {
  fullscreenButton.addEventListener('click', enterFullscreen);
}

if (exitButton) {
  exitButton.addEventListener('click', async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {});
    }
    exitCinema();
  });
}

document.addEventListener('fullscreenchange', refreshDemoControls);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && shell?.classList.contains('cinema')) {
    exitCinema();
  }
});

document.getElementById('load-demo')?.addEventListener('click', () => {
  setTimeout(refreshDemoControls, 50);
});

// ?demo=1 monte la démo, &cinema=1 ouvre le mode cinéma (pratique pour tester).
const params = new URLSearchParams(window.location.search);
if (params.has('demo')) {
  mountDemo();
  setTimeout(refreshDemoControls, 100);
  if (params.has('cinema')) {
    setTimeout(enterCinema, 150);
  }
}
