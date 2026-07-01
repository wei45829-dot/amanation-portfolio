const loader = document.querySelector('.page-loader');
const count = document.querySelector('.loader-count');
const cursor = document.querySelector('.cursor');
const menuButton = document.querySelector('.menu-button');
const menuPanel = document.querySelector('.menu-panel');

let value = 0;
const timer = setInterval(() => {
  value += Math.ceil(Math.random() * 9);
  if (value >= 100) {
    value = 100;
    clearInterval(timer);
    setTimeout(() => loader.classList.add('done'), 260);
  }
  count.textContent = String(value).padStart(2, '0');
}, 35);

menuButton.addEventListener('click', () => {
  const open = menuPanel.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
});
menuPanel.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuPanel.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});

addEventListener('pointermove', (event) => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});
document.querySelectorAll('a, button').forEach((item) => {
  item.addEventListener('pointerenter', () => {
    cursor.style.width = '42px';
    cursor.style.height = '42px';
  });
  item.addEventListener('pointerleave', () => {
    cursor.style.width = '90px';
    cursor.style.height = '90px';
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((node, index) => {
  node.style.transitionDelay = `${Math.min(index % 5, 4) * 70}ms`;
  observer.observe(node);
});

document.querySelectorAll('[data-tilt]').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translate(${x * 8}px, ${y * 6}px) rotate(${x * 2.5}deg)`;
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});
