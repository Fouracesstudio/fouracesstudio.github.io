const preview = document.querySelector('.preview');
const thumbnails = document.querySelectorAll('.thumbs a');

for (const link of thumbnails) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    preview.href = link.href;
    preview.firstElementChild.src = link.href;
    preview.firstElementChild.alt = link.firstElementChild.alt;
    for (const item of thumbnails) item.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
  });
}
