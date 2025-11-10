// scroll reveal: ativa .active em qualquer .reveal visível
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  for (const el of reveals) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) el.classList.add('active');
  }
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);