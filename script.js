function bloquearScroll() {
  document.documentElement.classList.add('scroll-locked');
  document.body.classList.add('scroll-locked');
}

function desbloquearScroll() {
  document.documentElement.classList.remove('scroll-locked');
  document.body.classList.remove('scroll-locked');
}

bloquearScroll();

document.querySelector('#abrir').addEventListener('click', () => {
  desbloquearScroll();
  tocar();

  document.querySelector('#carta').scrollIntoView({
    behavior: 'smooth'
  });
});

const musica = document.querySelector('#musica');
const som = document.querySelector('#som');
musica.volume = 0.42;

function mostrarEstado() {
  som.hidden = false;
  const texto = musica.paused ? 'Tocar música' : 'Pausar música';
  som.title = texto;
  som.setAttribute('aria-label', texto);
  som.textContent = musica.paused ? '♫' : 'Ⅱ';
}

function tocar() {
  musica.play().catch(mostrarEstado);
}

musica.addEventListener('play', mostrarEstado);
musica.addEventListener('pause', mostrarEstado);
som.addEventListener('click', () => musica.paused ? tocar() : musica.pause());
document.querySelector('#abrir').addEventListener('click', tocar);

// Mantém a carta acessível mesmo sem JavaScript.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const neve = document.createElement('div');
  neve.className = 'neve';
  neve.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 60; i++) {
    const floco = document.createElement('i');
    floco.style.left = Math.random() * 100 + '%';
    floco.style.width = 1 + Math.random() * 3 + 'px';
    floco.style.animationDuration = 8 + Math.random() * 10 + 's';
    floco.style.animationDelay = -Math.random() * 18 + 's';
    neve.append(floco);
  }
  document.body.append(neve);
}
