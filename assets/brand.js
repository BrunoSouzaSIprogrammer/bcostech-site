// A mesma animação em todas as páginas. A versão estática respeita o controle Movimento.
(() => {
  const logos = [...document.querySelectorAll('img.logo[data-still]')];
  for (const img of logos) {
    img.dataset.animation = img.getAttribute('src');
    img.addEventListener('error', () => {
      if (img.getAttribute('src') !== img.dataset.still) img.src = img.dataset.still;
    });
  }
  function updateBrand() {
    const reduced = document.documentElement.classList.contains('reduce');
    for (const img of logos) {
      const src = reduced ? img.dataset.still : img.dataset.animation;
      if (img.getAttribute('src') !== src) img.src = src;
    }
  }
  document.addEventListener('bcos-motion', updateBrand);
})();
