// /viden/historien-om-google-css: the contents list marks the chapter you are reading.
// On tablets and phones the list sits above the text, folded, and folds again after a tap on a chapter.
const toc = document.querySelector('[data-art-toc]');
if (toc) {
  const narrow = matchMedia('(max-width: 999px)');
  if (narrow.matches) toc.open = false;

  const links = [...toc.querySelectorAll('[data-art-link]')];
  const heads = links.map(a => document.getElementById(a.getAttribute('href').slice(1)));
  let current = -1;
  const mark = () => {
    // The last heading that has passed the line under the menu
    let i = -1;
    heads.forEach((h, k) => { if (h && h.getBoundingClientRect().top < 160) i = k; });
    if (i === current) return;
    current = i;
    links.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  let queued = false;
  addEventListener('scroll', () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; mark(); }); }, { passive: true });
  mark();

  links.forEach(a => a.addEventListener('click', () => { if (narrow.matches) toc.open = false; }));
}
