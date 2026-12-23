/* ═══════════════════════════════════════════════════════════
   CV DASHBOARD · Amadou Moctar BOCOUM
   script.js
   ═══════════════════════════════════════════════════════════ */

const C = {
  cyan:     '#38bdf8',
  violet:   '#a78bfa',
  teal:     '#06b6d4',
  amber:    '#fbbf24',
  green:    '#34d399',
  gridLine: 'rgba(255,255,255,.07)',
  text:     '#64748b',
};

function initRadarChart() {
  const canvas = document.getElementById('radarChart');
  if (!canvas || typeof Chart === 'undefined') return;

  const glowPlugin = {
    id: 'radarGlow',
    beforeDraw(chart) {
      const ctx = chart.ctx;
      ctx.save();
      ctx.shadowColor = C.cyan;
      ctx.shadowBlur = 18;
    },
    afterDraw(chart) {
      chart.ctx.restore();
    },
  };

  new Chart(canvas.getContext('2d'), {
    type: 'radar',
    plugins: [glowPlugin],
    data: {
      labels: [
        ['Signal', '& GNSS'],
        ['RF &', 'Antennes'],
        ['IA /', 'Time-Series'],
        ['5G', 'NTN'],
        ['Propagation', 'Satellite'],
        ['Python/', 'MATLAB'],
      ],
      datasets: [{
        label: 'Niveau (%)',
        data: [90, 85, 80, 85, 85, 95],
        backgroundColor: 'rgba(56,189,248,.12)',
        borderColor: C.cyan,
        borderWidth: 2,
        pointBackgroundColor: C.cyan,
        pointBorderColor: '#0f1727',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointHoverBackgroundColor: '#fff',
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: { display: false, stepSize: 20 },
          grid: { color: C.gridLine, lineWidth: 1 },
          angleLines: { color: C.gridLine, lineWidth: 1 },
          pointLabels: {
            color: C.text,
            font: { size: 11, family: "'Space Grotesk', sans-serif", weight: '500' },
            padding: 14,
          },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0f1727',
          borderColor: C.cyan,
          borderWidth: 1,
          titleColor: C.cyan,
          bodyColor: '#94a3b8',
          padding: 12,
          callbacks: {
            label: (ctx) => `  ${ctx.raw}%`,
          },
        },
      },
    },
  });
}

function initDonutChart() {
  const canvas = document.getElementById('donutChart');
  if (!canvas || typeof Chart === 'undefined') return;

  const centerTextPlugin = {
    id: 'centerText',
    beforeDraw(chart) {
      const { ctx, chartArea } = chart;
      if (!chartArea) return;
      const cx = (chartArea.left + chartArea.right) / 2;
      const cy = (chartArea.top + chartArea.bottom) / 2;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = "700 22px 'Space Grotesk', sans-serif";
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText('Stack', cx, cy - 10);
      ctx.font = "400 11px 'Inter', sans-serif";
      ctx.fillStyle = '#64748b';
      ctx.fillText('Outils & Langages', cx, cy + 12);
      ctx.restore();
    },
  };

  new Chart(canvas.getContext('2d'), {
    type: 'doughnut',
    plugins: [centerTextPlugin],
    data: {
      labels: ['MATLAB', 'Python / PyTorch', 'HFSS / LTspice', 'C / C++', 'LaTeX / Git'],
      datasets: [{
        data: [30, 30, 18, 10, 12],
        backgroundColor: [C.cyan, C.violet, C.teal, C.amber, C.green],
        borderWidth: 0,
        hoverOffset: 10,
        hoverBorderWidth: 2,
        hoverBorderColor: '#fff',
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: '#64748b',
            font: { size: 11.5, family: "'Inter', sans-serif" },
            padding: 14,
            usePointStyle: true,
            pointStyle: 'circle',
            boxWidth: 9,
          },
        },
        tooltip: {
          backgroundColor: '#0f1727',
          borderColor: 'rgba(56,189,248,.3)',
          borderWidth: 1,
          titleColor: '#e2e8f0',
          bodyColor: '#94a3b8',
          padding: 12,
          callbacks: {
            label: (ctx) => `  ${ctx.label}: ${ctx.raw}%`,
          },
        },
      },
    },
  });
}

function animateSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  if (!bars.length || typeof IntersectionObserver === 'undefined') return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach((bar) => observer.observe(bar));
}

function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  const count = document.getElementById('projectCount');

  const updateCount = (visible) => {
    if (count) {
      count.textContent = `${visible} projet${visible > 1 ? 's' : ''}`;
    }
  };

  updateCount(cards.length);

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter || 'all';
      let visible = 0;

      cards.forEach((card) => {
        const cats = (card.dataset.cat || '').split(/\s+/);
        const show = filter === 'all' || cats.includes(filter);

        if (show) {
          card.style.display = '';
          card.style.animation = 'fadeIn .3s ease both';
          visible++;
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
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
}

function initSkillTooltips() {
  document.querySelectorAll('.skill-name').forEach((el) => {
    el.title = el.textContent.trim();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  injectFadeInKeyframes();
  initRadarChart();
  initDonutChart();
  animateSkillBars();
  initFilters();
  initSkillTooltips();
});
