/* ═══════════════════════════════════════════════════════════
   CV DASHBOARD · Amadou Moctar BOCOUM
   script.js
   ═══════════════════════════════════════════════════════════ */

function initFilters() {
  const btns = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.project-card'));
  const count = document.getElementById('projectCount');

  if (!btns.length || !cards.length) return;

  const updateCount = (visible) => {
    if (count) {
      count.textContent = `${visible} projet${visible > 1 ? 's' : ''}`;
    }
  };

  const syncAria = () => {
    btns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.classList.contains('active')));
    });
  };

  updateCount(cards.length);
  syncAria();

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      syncAria();

      const filter = btn.dataset.filter || 'all';
      let visible = 0;

      cards.forEach((card) => {
        const cats = (card.dataset.cat || '').split(/\s+/).filter(Boolean);
        const show = filter === 'all' || cats.includes(filter);

        if (show) {
          card.style.display = '';
          card.style.animation = 'fadeIn .28s ease both';
          visible += 1;
        } else {
          card.style.display = 'none';
        }
      });

      updateCount(visible);
    });
  });
}

function injectFadeInKeyframes() {
  if (document.getElementById('cv-fadein-style')) return;

  const style = document.createElement('style');
  style.id = 'cv-fadein-style';
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
}

document.addEventListener('DOMContentLoaded', () => {
  injectFadeInKeyframes();
  initFilters();
});
