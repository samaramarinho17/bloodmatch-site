// Menu mobile (abre/fecha a "sheet")
(function () {
  const burger = document.querySelector('.nav__menu');
  const sheet = document.getElementById('sheet');
  if (!burger || !sheet) return;
  burger.addEventListener('click', () => sheet.classList.toggle('open'));
  sheet.querySelectorAll('a').forEach(a => a.addEventListener('click', () => sheet.classList.remove('open')));
})();

// Scroll reveal leve (aplica fade + translate)
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !els.length) return;
  els.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(12px)';
    el.style.transition = 'opacity .4s ease, transform .4s ease';
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) {
        target.style.opacity = 1;
        target.style.transform = 'none';
        io.unobserve(target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
})();

// Tilt global (caso a página não tenha script próprio)
(function () {
  document.querySelectorAll('.tilt').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const rx = ((y / r.height) - .5) * -6;
      const ry = ((x / r.width) - .5) * 6;
      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = 'none');
  });
})();

