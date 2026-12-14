import { YEAR, MONTHS, bestMonthIndex } from './data.js';

const params = new URLSearchParams(location.search);
const DURATION = Math.min(Math.max(Number(params.get('d')) || 7000, 2000), 15000); // ms por pantalla (?d= para videos)
const HOLD_MS = 220; // más que esto = mantener para pausar, no tocar
const STATIC = params.has('static'); // ?static → sin avance automático (capturas)

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MONTHS_FULL = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fmt = (n) => n.toLocaleString('es-AR');

// ---------- contenido de cada pantalla ----------
const top = bestMonthIndex(YEAR.commitsByMonth);
const max = YEAR.commitsByMonth[top];

const theme = (bg, fg, accent) => `--bg:${bg};--fg:${fg};--accent:${accent}`;

const SLIDES = [
  {
    label: 'Inicio',
    style: theme('var(--ink)', 'var(--cream)', 'var(--tape)'),
    html: `
      <svg class="rew-icon" data-a viewBox="0 0 120 64" aria-hidden="true"><path fill="currentColor" d="M58 4v56L4 32zM116 4v56L62 32z"/></svg>
      <p class="kicker" data-a style="--d:120">${YEAR.author} · ${YEAR.role} · ${YEAR.city}</p>
      <h1 class="title title--xl" data-a style="--d:220">Rebobinado ${YEAR.year}</h1>
      <p class="lead" data-a style="--d:340">Un año de código, clientes reales y apps propias. Rebobinemos.</p>
      <p class="tap-cta" data-a style="--d:600">Tocá para arrancar ▸</p>`,
  },
  {
    label: 'Commits',
    style: theme('var(--tape)', '#140904', 'var(--ink)'),
    html: `
      <p class="kicker" data-a>Este año escribí código en</p>
      <p class="mega" data-a style="--d:120"><span data-count="${YEAR.activeDays}">${YEAR.activeDays}</span><small>días distintos</small></p>
      <p class="lead" data-a style="--d:400">Eso dejó <b>${fmt(YEAR.commits)} commits</b> repartidos en <b>${YEAR.projects} proyectos</b>. Y ${YEAR.newRepos} repos nuevos en GitHub.</p>`,
  },
  {
    label: 'Por mes',
    style: theme('var(--lime)', '#0d1300', 'var(--violet)'),
    html: `
      <p class="kicker" data-a>Commits por mes</p>
      <h2 class="title" data-a style="--d:100">Arranqué despacio. En mayo prendió. En ${MONTHS_FULL[top]}, explotó.</h2>
      <div class="chart" role="img" aria-label="Commits por mes: ${MONTHS.map((m, i) => `${m} ${YEAR.commitsByMonth[i]}`).join(', ')}">
        ${YEAR.commitsByMonth.map((v, i) => `
          <div class="bar${i === top ? ' is-top' : ''}" style="--h:${Math.max((v / max) * 100, 1.5)}%;--i:${i}">
            ${i === top ? `<span class="bar__val">${v}</span>` : ''}
            <span class="bar__col"></span>
            <span class="bar__label">${MONTHS[i][0]}</span>
          </div>`).join('')}
      </div>`,
  },
  {
    label: 'Ritmo',
    style: theme('var(--violet)', '#fff', 'var(--sun)'),
    html: `
      <p class="kicker" data-a>Mi ritmo</p>
      <h2 class="title" data-a style="--d:100">Cuando más programo</h2>
      <div class="stats">
        <div class="stat" data-a style="--d:250"><span class="stat__big">${YEAR.peakHour} h</span><span class="stat__txt"><b>Mi hora pico</b>La franja con más commits del año.</span></div>
        <div class="stat" data-a style="--d:400"><span class="stat__big">Vie</span><span class="stat__txt"><b>Mi día fuerte</b>El ${YEAR.peakDay} es cuando más empujo código.</span></div>
        <div class="stat" data-a style="--d:550"><span class="stat__big">${YEAR.recordDay.commits}</span><span class="stat__txt"><b>Commits el ${YEAR.recordDay.label}</b>${YEAR.recordDay.story}</span></div>
      </div>`,
  },
  {
    label: 'Clientes',
    style: theme('var(--cream)', '#141414', 'var(--tape)'),
    html: `
      <p class="kicker" data-a>Del código a la calle</p>
      <h2 class="title" data-a style="--d:100">Negocios reales usando lo que hice</h2>
      <div class="cards">
        ${YEAR.clients.map((c, i) => `
          <article class="card" data-a style="--d:${260 + i * 160}">
            <div class="card__head"><h3 class="card__name">${c.name}</h3><span class="card__kind">${c.kind}</span></div>
            <p class="card__what">${c.what}</p>
            <p class="card__stat"><strong>${c.stat}</strong>${c.statLabel}</p>
          </article>`).join('')}
      </div>`,
  },
  {
    label: 'Apps propias',
    style: theme('var(--pine)', '#eafff4', 'var(--lime)'),
    html: `
      <p class="kicker" data-a>Hechas por mí, para mí</p>
      <h2 class="title" data-a style="--d:100">Me programé mis propias apps</h2>
      <div class="cards">
        ${YEAR.apps.map((a, i) => `
          <article class="card" data-a style="--d:${240 + i * 140}">
            <h3 class="card__name">${a.name}</h3>
            <p class="card__what">${a.what}</p>
            <p class="card__tag">${a.tag}</p>
          </article>`).join('')}
      </div>`,
  },
  {
    label: 'Stack',
    style: theme('var(--sun)', '#1a1300', 'var(--tape)'),
    html: `
      <p class="kicker" data-a>Mi top 5 del año</p>
      <h2 class="title" data-a style="--d:100">Lo que más sonó en mi teclado</h2>
      <ol class="rank">
        ${YEAR.stack.map((s, i) => `
          <li data-a style="--d:${240 + i * 110}"><span class="rank__n">${i + 1}</span><span class="rank__name">${s.name}<span class="rank__detail">${s.detail}</span></span></li>`).join('')}
      </ol>`,
  },
  {
    label: 'Detrás de escena',
    style: theme('var(--night)', 'var(--cream)', 'var(--pink)'),
    html: `
      <p class="kicker" data-a>Detrás de escena</p>
      <div class="stats">
        <div class="stat" data-a style="--d:120"><span class="stat__big" data-count="${YEAR.notes}">${YEAR.notes}</span><span class="stat__txt"><b>guardados en mi segundo cerebro</b>Cada avance quedó anotado. Nada se pierde.</span></div>
        <div class="stat" data-a style="--d:300"><span class="stat__big" data-count="${YEAR.videos}">${YEAR.videos}</span><span class="stat__txt"><b>videos editados</b>Mostrando proyectos en @tomasorelladev.</span></div>
        <div class="stat" data-a style="--d:480"><span class="stat__big">${YEAR.quality.lighthouse}</span><span class="stat__txt"><b>en Lighthouse</b>Rendimiento, accesibilidad, SEO y buenas prácticas de mi ${YEAR.quality.site}.</span></div>
      </div>`,
  },
  {
    label: 'Resumen',
    final: true,
    style: theme('var(--ink)', 'var(--cream)', 'var(--tape)'),
    html: `
      <p class="kicker" data-a>Mi ${YEAR.year}, en una</p>
      <div class="summary" data-a style="--d:100">
        <div><strong>${fmt(YEAR.commits)}</strong><span>commits</span></div>
        <div><strong>${YEAR.activeDays}</strong><span>días programando</span></div>
        <div><strong>${YEAR.clients.length}</strong><span>negocios reales</span></div>
        <div><strong>${YEAR.apps.length}</strong><span>apps propias</span></div>
      </div>
      <h2 class="title" data-a style="--d:260">¿Tu negocio en ${YEAR.year + 1}? Hablemos.</h2>
      <div class="actions" data-a style="--d:400">
        <a class="btn btn--main" href="${YEAR.links.services}" target="_blank" rel="noopener">Quiero mi web ▸</a>
        <div class="actions__row">
          <a class="btn" href="${YEAR.links.portfolio}" target="_blank" rel="noopener">Portfolio</a>
          <a class="btn" href="${YEAR.links.github}" target="_blank" rel="noopener">GitHub</a>
          <button class="btn" type="button" data-share>Compartir</button>
          <button class="btn" type="button" data-restart>◀◀ De nuevo</button>
        </div>
      </div>`,
  },
];

// ---------- armado ----------
const story = document.getElementById('story');
const slidesEl = document.getElementById('slides');
const progressEl = document.getElementById('progress');
const timecode = document.getElementById('timecode');
const pauseBtn = document.getElementById('pause');

slidesEl.innerHTML = SLIDES.map((s, i) => `
  <div class="slide" style="${s.style}" role="group" aria-roledescription="pantalla" aria-label="${i + 1} de ${SLIDES.length}: ${s.label}" aria-hidden="true">${s.html}</div>`).join('');
progressEl.innerHTML = SLIDES.map(() => '<span class="seg"><span class="seg__fill"></span></span>').join('');

const slideEls = [...slidesEl.children];
const segEls = [...progressEl.children];
let current = -1;
let paused = false;

function countUp(el) {
  const target = Number(el.dataset.count);
  if (reduceMotion || STATIC) { el.textContent = fmt(target); return; }
  const start = performance.now();
  const dur = 1100;
  const tick = (now) => {
    const t = Math.min((now - start) / dur, 1);
    el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function go(index) {
  const next = Math.max(0, Math.min(index, SLIDES.length - 1));
  if (next === current) return;
  current = next;

  slideEls.forEach((el, i) => {
    const on = i === current;
    el.classList.toggle('is-active', on);
    el.setAttribute('aria-hidden', String(!on));
    el.inert = !on;
  });
  segEls.forEach((seg, i) => {
    seg.classList.toggle('is-done', i < current);
    seg.classList.remove('is-current');
  });

  const seg = segEls[current];
  const isFinal = SLIDES[current].final;
  if (isFinal || STATIC) {
    seg.classList.add('is-done');
  } else {
    void seg.offsetWidth; // reinicia la animación de la barra
    seg.style.setProperty('--dur', `${DURATION}ms`);
    seg.classList.add('is-current');
  }

  const color = getComputedStyle(slideEls[current]).getPropertyValue('--fg');
  story.style.color = color;
  slideEls[current].querySelectorAll('[data-count]').forEach(countUp);
  timecode.textContent = `00:${String(current).padStart(2, '0')}:${String(SLIDES.length - 1).padStart(2, '0')}`;
  history.replaceState(null, '', `#${current + 1}`);
}

function setPaused(value) {
  paused = value;
  story.classList.toggle('is-paused', paused);
  pauseBtn.setAttribute('aria-label', paused ? 'Reanudar' : 'Pausar');
}

progressEl.addEventListener('animationend', (e) => {
  if (e.target.closest('.seg') === segEls[current]) go(current + 1);
});

// tocar = navegar, mantener = pausar
let downAt = 0;
let holdTimer;
story.addEventListener('pointerdown', (e) => {
  if (e.target.closest('a, button')) return;
  downAt = performance.now();
  holdTimer = setTimeout(() => setPaused(true), HOLD_MS);
});
story.addEventListener('pointerup', (e) => {
  if (e.target.closest('a, button') || !downAt) return;
  clearTimeout(holdTimer);
  const held = performance.now() - downAt;
  downAt = 0;
  if (held >= HOLD_MS) { setPaused(false); return; }
  const { left, width } = story.getBoundingClientRect();
  const goBack = e.clientX - left < width * 0.3;
  setPaused(false);
  go(current + (goBack ? -1 : 1));
});
story.addEventListener('pointerleave', () => {
  clearTimeout(holdTimer);
  if (downAt) { downAt = 0; setPaused(false); }
});
story.addEventListener('contextmenu', (e) => e.preventDefault());

pauseBtn.addEventListener('click', () => setPaused(!paused));

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') go(current + 1);
  else if (e.key === 'ArrowLeft') go(current - 1);
  else if (e.key === ' ' && !e.target.closest('a, button')) { e.preventDefault(); setPaused(!paused); }
});

document.addEventListener('visibilitychange', () => { if (document.hidden) setPaused(true); });

slidesEl.addEventListener('click', async (e) => {
  if (e.target.closest('[data-restart]')) { setPaused(false); go(0); return; }
  if (e.target.closest('[data-share]')) {
    const data = { title: `Rebobinado ${YEAR.year}`, text: `Mi ${YEAR.year} como dev, rebobinado.`, url: location.origin + location.pathname };
    const btn = e.target.closest('[data-share]');
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); btn.textContent = '¡Link copiado!'; }
    } catch { /* el usuario canceló */ }
  }
});

const fromHash = Number(location.hash.slice(1));
go(Number.isInteger(fromHash) && fromHash > 0 ? fromHash - 1 : 0);
