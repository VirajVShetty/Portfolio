/* Shared content + scroll engine for the v2 concepts. Each concept page supplies
   theme tokens and a draw(ctx, state) function via VS.setGraphic(). */
(() => {
const DATA = {
  roles: [
    { years: '2026 —', start: 'Sep 2026', end: 'Present', org: 'Apex Informatics', title: 'Data Scientist', place: 'Dallas, TX',
      points: [
        'Develop a logistic win-probability model on price-to-market ratio, with a guardrailed optimizer that recommends client bill rates and consultant pay rates to maximize expected gross profit.',
        'Built a Power BI dashboard tracking <b>20+ operational KPIs</b> across delivery, utilization, client performance and finance, cutting reporting effort <b>35%</b>.',
        'Consolidated SQL and ETL across <b>5+ internal sources</b> and built an AI text-to-SQL tool, regression-tested on <b>350 queries at 87% accuracy</b>.'
      ], tags: ['Pricing', 'Optimization', 'Power BI', 'Text-to-SQL'] },
    { years: '2023 — 2026', start: 'Aug 2023', end: 'Jul 2026', org: 'Elevate', title: 'MRM Data Scientist II', place: 'Dallas, TX',
      points: [
        'Owned inventory lifecycle management for <b>12 active credit models</b>, with updates to stakeholders and bank partners within 24 hours of any change.',
        'Automated PSI, AUC, KS and lift tracking for 10 models through a Snowflake-to-Power BI pipeline, cutting execution time <b>95%</b>.',
        'Coordinated third-party replication validation (SR 11-7, OCC 2011-12) and fair lending reviews (redlining, BISG); assessed SR 26-2 for policy updates.',
        'Replaced email reviews with leadership alignment meetings, cutting turnaround <b>75%</b>; decommissioned two underperforming models in a single review.',
        'Built charge-off benchmarking and roll-rate views that cut the delinquent population <b>15%</b> over six months.'
      ], tags: ['Model risk', 'Monitoring', 'Snowflake', 'Fair lending'] },
    { years: '2022', start: 'Jun 2022', end: 'Dec 2022', org: 'Loopback Analytics', title: 'Data Analyst Intern', place: 'Dallas, TX',
      points: [
        'Wrote Snowflake stored procedures cutting execution time and storage <b>25%</b>; restructured Power BI data, cutting load time <b>30%</b>.',
        'Ran hypothesis tests on patient data across five business metrics, improving treatment success rate <b>10%</b>.',
        'Maintained PySpark NLP pipelines for EHR data; cleaned Census API data in Databricks and R, cutting nulls <b>30%</b>.'
      ], tags: ['Snowflake', 'PySpark', 'Statistics'] }
  ],
  education: [
    ['The University of Texas at Dallas', 'MS, Information Technology Management', '2021 — 2023'],
    ['University of Mumbai', 'BE, Computer Engineering', '2016 — 2020']
  ],
  projects: [
    { name: 'Charge-off prediction', kind: 'Credit risk · XGBoost', line: 'XGBoost on 2.3M+ Lending Club loans with reject inference over 27M+ declined applications. 0.709 AUC / 0.303 KS under stratified 5-fold CV, with segment analysis by grade, DTI and FICO.', links: [['Code', 'https://github.com/VirajVShetty/LendingClubXGBoost']] },
    { name: 'Credit risk reporting', kind: 'Power BI · SQL · DAX', line: 'A six-page Power BI report on UCI credit card data covering delinquency entry, roll rates and repayment behaviour.', links: [['Demo video', 'https://youtu.be/3HmcbXrCRhY?si=6QilZxkKIXyLfJ7E']] },
    { name: 'QueryCraft', kind: 'NLP · Text-to-SQL', line: 'A natural-language processor that turns plain-English questions into SQL queries.', links: [['Code', 'https://github.com/VirajVShetty/QueryCraft']] },
    { name: 'Financial data analytics', kind: 'Streamlit · Time series', line: 'Historical financial and revolving-debt data from the Federal Reserve, analysed and published as an interactive Streamlit app.', links: [['Live app', 'https://financial-data-analytics-viraj.streamlit.app/'], ['Code', 'https://github.com/VirajVShetty/FinancialDataAnalytics']] },
    { name: 'Primary care deserts', kind: 'Tableau · Public health', line: 'A county-level map of where high health need meets poor access to primary care: 376 care desert counties, four in five of them in the South, home to 6.3M people. Built on CDC, Census and Medicare data.', links: [['Dashboard', 'https://public.tableau.com/app/profile/virajshetty47/viz/PrimaryCareDesertsintheU_S_/CareDeserts']] },
    { name: 'Chicago crime overview', kind: 'Tableau · Geospatial', line: 'Reported crime in Chicago from 2012 to 2016, by location, year and type. Reports fell 21% citywide, and theft and battery made up 41% of them.', links: [['Dashboard', 'https://public.tableau.com/app/profile/virajshetty47/viz/ChicagoCrimeOverview_17981486599260/ChicagoCrimeOverview']] },
    { name: 'sliceguard', kind: 'Fairness · Statistics', line: 'A fairness slice auditor using Wilson intervals, Benjamini-Hochberg correction and minimum detectable effect, so tiny slices stop producing false alarms.', links: [['Code', 'https://github.com/VirajVShetty/sliceguard']] },
    { name: 'purgedcv', kind: 'Time series · Validation', line: 'Purged, embargoed walk-forward cross-validation that reports how much of a backtest’s skill was leakage, using a known-zero-signal series as a control.', links: [['Code', 'https://github.com/VirajVShetty/purgedcv']] },
    { name: 'agentguard', kind: 'LLM agents · Security', line: 'A capability-based permission engine for LLM agent tool calls: YAML policies, argument constraints, taint tracking, human approvals and a hash-chained audit log.', links: [['Code', 'https://github.com/VirajVShetty/agentguard']] },
    { name: 'picklescope', kind: 'ML security · Static analysis', line: 'Scans pickle, PyTorch, Keras, safetensors, GGUF and ONNX model files without deserializing them, with text, JSON and SARIF output.', links: [['Code', 'https://github.com/VirajVShetty/picklescope']] }
  ],
  skills: [
    ['Languages', 'Python · R · SQL · PostgreSQL'],
    ['Modeling', 'XGBoost · scikit-learn · PyTorch · TensorFlow · Keras · LangGraph'],
    ['Model risk', 'Inventory · PSI / AUC / KS / lift · Roll-rate · Fair lending · BISG · SR 11-7 · SR 26-2'],
    ['Data & cloud', 'Snowflake · Databricks · AWS · Azure · GCP BigQuery · Docker'],
    ['Reporting', 'Power BI · Tableau · Excel (VBA)'],
    ['AI tools', 'Claude · GitHub Copilot · ChatGPT · Databricks Genie']
  ],
  certs: [
    ['Databricks', 'Generative AI Fundamentals', '2026', 'https://credentials.databricks.com/bce813e0-1310-4656-8576-08bbfb48b354#acc.juzPptcw'],
    ['Databricks', 'Databricks Fundamentals', '2026', 'https://credentials.databricks.com/bce813e0-1310-4656-8576-08bbfb48b354#acc.xHuna90z'],
    ['Snowflake', 'Hands-on Essentials', '2022', 'https://www.credly.com/badges/20655581-e3ef-4203-9865-d984122410d4'],
    ['Tableau', 'Analyst', '2021', 'https://www.credly.com/badges/86cccdf5-249c-4765-a455-6a5014a1f61c'],
    ['Tableau', 'Data Scientist', '2020', 'https://www.credly.com/badges/b491de61-e748-49ac-a5d2-0507d019a08f'],
    ['Tableau', 'Author', '2020', 'https://www.credly.com/badges/29da9bba-c8f8-45ae-b931-89d0852295a0'],
    ['Tableau', 'Consumer', '2020', 'https://www.credly.com/badges/557180a9-0c84-4fc0-b945-63eec5d663f9']
  ],
  credProfiles: [
    ['Credly', 'https://www.credly.com/users/viraj-shetty.d917c426/badges'],
    ['Credential.net', 'https://www.credential.net/profile/virajshetty655837/wallet']
  ],
  profiles: [
    ['LinkedIn', 'https://www.linkedin.com/in/virajshetty47/'],
    ['GitHub', 'https://github.com/VirajVShetty'],
    ['Kaggle', 'https://www.kaggle.com/virajvshetty'],
    ['Tableau Public', 'https://public.tableau.com/profile/virajshetty47'],
    ['HackerRank', 'https://www.hackerrank.com/viraj_shetty'],
    ['LeetCode', 'https://leetcode.com/u/virajvshetty/'],
    ['X', 'https://x.com/virajcodes']
  ]
};

const ext = 'target="_blank" rel="noopener"';
const SECTIONS = ['Intro', 'Approach', 'Experience', 'Projects', 'Toolkit', 'Contact'];

function render(cfg) {
  const main = document.getElementById('main');
  const words = cfg.manifesto.split(' ').map(w => `<span>${w}</span>`).join(' ');
  main.innerHTML = `
  <section class="s hero" id="intro" data-sec="0">
    <div class="wrap">
      ${cfg.heroKicker ? `<p class="hero-note">${cfg.heroKicker}</p>` : ''}
      <h1 class="hero-h">${cfg.headline.map((l, i) => `<span class="line"><span style="--i:${i}">${l}</span></span>`).join('')}</h1>
      <div class="hero-foot">
        <p class="lede">${cfg.lede}</p>
        <div class="cta"><a class="btn primary" href="#projects">See the work</a><a class="btn ghost" href="resume.pdf" ${ext}>Résumé (PDF)</a></div>
      </div>
      <p class="cue" aria-hidden="true">Scroll</p>
    </div>
  </section>
  ${cfg.ticker ? `<div class="ticker" aria-label="Selected results"><div class="ticker-track">${[0, 1].map(k => `<span class="ticker-set"${k ? ' aria-hidden="true"' : ''}>${cfg.ticker.map(i => `<span>${i[0]}<b>${i[1]}</b>${i[2] ? `<em>${i[2]}</em>` : ''}</span>`).join('')}</span>`).join('')}</div></div>` : ''}
  <section class="s manifesto" id="approach" data-sec="1">
    <div class="sticky"><div class="wrap"><p class="m-text" id="mtext">${words}</p></div></div>
  </section>
  <section class="s" id="experience" data-sec="2">
    <div class="wrap">
      <h2 class="sec-h" data-reveal>Experience</h2>
      ${DATA.roles.map(r => `
      <article class="role" data-reveal>
        <div class="role-side"><p class="role-years">${r.years}</p><p class="role-org">${r.org}</p><p class="role-meta">${r.start} – ${r.end} · ${r.place}</p></div>
        <div class="role-main"><h3>${r.title}</h3><ul>${r.points.map(p => `<li>${p}</li>`).join('')}</ul>
        <p class="tags">${r.tags.map(t => `<span>${t}</span>`).join('')}</p></div>
      </article>`).join('')}
      <div class="edu" data-reveal>
        ${DATA.education.map(e => `<div><p class="role-org">${e[0]}</p><p class="role-meta">${e[1]} · ${e[2]}</p></div>`).join('')}
      </div>
    </div>
  </section>
  <section class="s" id="projects" data-sec="3">
    <div class="wrap">
      <h2 class="sec-h" data-reveal>Selected projects</h2>
      <ol class="plist">
      ${DATA.projects.map((p, i) => `
        <li class="proj" data-reveal>
          <span class="p-i">${String(i + 1).padStart(2, '0')}</span>
          <div class="p-body"><h3>${p.name}</h3><p class="p-line">${p.line}</p></div>
          <span class="p-kind">${p.kind}</span>
          <span class="p-links">${p.links.map(l => `<a href="${l[1]}" ${ext}>${l[0]} <span aria-hidden="true">↗</span></a>`).join('')}</span>
        </li>`).join('')}
      </ol>
      <p class="more" data-reveal><a href="https://github.com/VirajVShetty" ${ext}>All repositories on GitHub ↗</a></p>
    </div>
  </section>
  <section class="s" id="toolkit" data-sec="4">
    <div class="wrap tk">
      <div><h2 class="sec-h" data-reveal>Toolkit</h2>
        <dl class="skills">${DATA.skills.map(s => `<div data-reveal><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join('')}</dl></div>
      <div><h2 class="sec-h" data-reveal>Certifications</h2>
        <ul class="certs">${DATA.certs.map(c => `<li data-reveal><a href="${c[3]}" ${ext}><span>${c[0]}</span><b>${c[1]}</b><span>${c[2]} ↗</span></a></li>`).join('')}</ul>
        <p class="cred-profiles" data-reveal>Verify all badges on ${DATA.credProfiles.map(p => `<a href="${p[1]}" ${ext}>${p[0]} ↗</a>`).join(' and ')}</p></div>
    </div>
  </section>
  <section class="s contact" id="contact" data-sec="5">
    <div class="wrap">
      <h2 class="c-h" data-reveal>${cfg.closing}</h2>
      <a class="mail" href="mailto:virajvshetty47@gmail.com" data-reveal>virajvshetty47@gmail.com</a>
      <p class="c-links" data-reveal>${DATA.profiles.map(p => `<a href="${p[1]}" ${ext}>${p[0]} ↗</a>`).join('')}<a href="resume.pdf" ${ext}>Résumé ↗</a></p>
      <footer><span>© 2026 Viraj Shetty</span><span>Dallas, TX</span></footer>
    </div>
  </section>`;
}

// ---------- scroll + frame engine ----------
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const state = { t: 0, p: 0, pRaw: 0, vel: 0, sec: 0, secP: 0, secs: [], W: 0, H: 0, dpr: 1, mx: -1, my: -1, reduce };
let draw = null, canvas, ctx, tickerW = 0, tickerX = 0;

function measure() {
  state.secs = [...document.querySelectorAll('[data-sec]')].map(el => ({ top: el.offsetTop, h: el.offsetHeight }));
  state.dpr = Math.min(devicePixelRatio || 1, 2);
  state.W = innerWidth; state.H = innerHeight;
  const hn = document.querySelector('.hero-note') || document.querySelector('.hero-h');
  state.heroTop = hn ? hn.getBoundingClientRect().top + scrollY : innerHeight * .4;
  const col = document.querySelector('#experience .sec-h');
  state.colRight = col ? col.getBoundingClientRect().right : innerWidth * .55;
  const tt = document.querySelector('.ticker-set'); tickerW = tt ? tt.offsetWidth : 0;
  canvas.width = state.W * state.dpr; canvas.height = state.H * state.dpr;
  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
}

function readScroll() {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  state.pRaw = max > 0 ? y / max : 0;
  const mid = y + innerHeight * .5;
  let s = 0; state.secs.forEach((r, i) => { if (mid >= r.top) s = i; });
  state.sec = s;
  // continuous section position from the viewport top: 0 at page top, 2.4 = 40% through Experience
  let k = 0; state.secs.forEach((r, i) => { if (y >= r.top) k = i; });
  const rk = state.secs[k] || { top: 0, h: 1 };
  state.secP = Math.min(1, Math.max(0, (y - rk.top) / rk.h));
  state.secF = k + state.secP;
}

function manifesto() {
  const el = document.getElementById('approach'); if (!el) return;
  const r = el.getBoundingClientRect();
  const k = Math.min(1, Math.max(0, (-r.top + innerHeight * .25) / (r.height - innerHeight * .6)));
  const spans = document.querySelectorAll('#mtext span');
  const n = Math.round(k * spans.length);
  spans.forEach((s, i) => { s.classList.toggle('on', i < n); s.classList.toggle('cur', i === n - 1 && n < spans.length); });
}

function hud() {
  const h = document.getElementById('hud-sec');
  if (h) h.textContent = `${String(state.sec + 1).padStart(2, '0')} / ${SECTIONS[state.sec]}`;
  const bar = document.getElementById('hud-bar'); if (bar) bar.style.transform = `scaleX(${state.pRaw})`;
  document.body.classList.toggle('scrolled', scrollY > 40);
}

function loop(ts) {
  const prev = state.p;
  state.t = ts;
  state.p += (state.pRaw - state.p) * (reduce ? 1 : .12);
  state.vel += ((state.p - prev) * 60 - state.vel) * .2;
  if (draw) { ctx.clearRect(0, 0, state.W, state.H); draw(ctx, state); }
  const tk = document.querySelector('.ticker-track');
  if (tk && tickerW && !reduce) {
    if (!tk.matches(':hover')) tickerX -= .45 + Math.min(10, Math.abs(state.vel) * 45);
    if (tickerX <= -tickerW) tickerX += tickerW;
    tk.style.transform = `translate3d(${tickerX}px,0,0)`;
  }
  if (!reduce) requestAnimationFrame(loop);
}

function init(cfg) {
  render(cfg);
  canvas = document.getElementById('bg'); ctx = canvas.getContext('2d');
  measure(); readScroll(); manifesto(); hud();
  addEventListener('resize', () => { measure(); readScroll(); if (reduce) loop(0); });
  addEventListener('scroll', () => { readScroll(); manifesto(); hud(); if (reduce) loop(0); }, { passive: true });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { state.mx = e.clientX; state.my = e.clientY; } }, { passive: true });
  document.addEventListener('pointerleave', () => { state.mx = state.my = -1; });
  // reveals: rest state is visible; JS only adds the pre-state when motion is allowed
  if (!reduce) {
    document.documentElement.classList.add('motion');
    const countUp = el => el.querySelectorAll('b').forEach(b => {
      const final = b.textContent; if (!/\d/.test(final)) return;
      b.setAttribute('aria-label', final); b.style.fontVariantNumeric = 'tabular-nums';
      const t0 = performance.now(), dur = 1100;
      const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        b.textContent = final.replace(/\d+(\.\d+)?/g, m => { const v = parseFloat(m) * e, dp = (m.split('.')[1] || '').length; return v.toFixed(dp); });
        if (k < 1) requestAnimationFrame(step); else b.textContent = final; };
      requestAnimationFrame(step);
    });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); countUp(e.target); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
    requestAnimationFrame(() => document.body.classList.add('ready'));
  } else document.body.classList.add('ready');
  document.fonts?.ready.then(measure);
  requestAnimationFrame(loop);
}

window.VS = { init, setGraphic: fn => { draw = fn; }, state, DATA };
})();
