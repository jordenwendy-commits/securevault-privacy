const nav = document.querySelector('#navigation');
const menu = document.querySelector('.menu');
const language = document.querySelector('.language');
const narrow = matchMedia('(max-width: 855px)');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  if (open) {
    language.open = false;
    nav.querySelector('a').focus({ preventScroll: true });
  }
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
narrow.addEventListener('change', () => setMenu(false));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
  if (!language.contains(event.target)) language.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (language.open) {
    language.open = false;
    language.querySelector('summary').focus();
  }
  if (nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!language.contains(event.target)) language.open = false;
  if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});

function keepAnchor() {
  for (const link of language.querySelectorAll('a')) link.hash = location.hash;
  // Reveal the linked answer on direct visits and after a language switch.
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches('.answers details')) target.open = true;
}
keepAnchor();
window.addEventListener('hashchange', keepAnchor);

const buttons = document.querySelectorAll('.switches button');
for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const tab of buttons) {
      const selected = tab === button;
      tab.setAttribute('aria-pressed', String(selected));
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    }
  });
}

const still = matchMedia('(prefers-reduced-motion: reduce)');
if (document.body.classList.contains('index')) {
  const picker = document.querySelector('.size-picker');
  const sample = document.querySelector('.sv-sizeSample-view');
  picker.hidden = false;
  for (const option of picker.children) {
    option.addEventListener('click', () => {
      sample.dataset.size = option.dataset.size;
      for (const button of picker.children) button.setAttribute('aria-pressed',String(button===option));
    });
  }
  // Make a specific preview shareable and preserve it when changing languages.
  function showFeature() {
    const tab = [...buttons].find(button => '#' + button.getAttribute('aria-controls') === location.hash);
    if (!tab) return;
    tab.click();
    document.getElementById(tab.getAttribute('aria-controls')).scrollIntoView({block:'center',behavior:'instant'});
  }
  showFeature();
  window.addEventListener('hashchange',showFeature);
  const links = [...document.querySelectorAll('.topbar [data-page]')].filter(link => document.getElementById(link.dataset.page));
  const sections = links.map(link => document.getElementById(link.dataset.page));
  let current;
  function highlight() {
    const line = document.querySelector('header').offsetHeight + 40;
    let active = 0;
    sections.forEach((el, i) => {
      if (el.getBoundingClientRect().top <= line) active = i;
    });
    if (current === active) return;
    current = active;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  highlight();
  document.addEventListener('scroll', highlight, { passive: true });
  window.addEventListener('resize', highlight);

  const controls = document.querySelector('.logo-controls');
  if (controls) {
    const art = document.getElementById('logo-art');
    const toggle = controls.querySelector('.logo-toggle');
    const play = controls.querySelector('.logo-play');
    const steps = [...document.querySelectorAll('.logo-layers li')];
    // The SVG paints the bottom first. Use the reading order of the text.
    const layers = [...art.querySelectorAll('.layer')].reverse();
    let timer;
    let seen = false;
    function assemble(value) {
      art.classList.toggle('assembled', value);
      toggle.querySelector('.assemble').hidden = value;
      toggle.querySelector('.separate').hidden = !value;
    }
    function showStep(index) {
      steps.forEach((step, i) => {
        step.classList.toggle('active', i === index);
        layers[i].classList.toggle('active', i === index);
      });
      if (index < steps.length) timer = setTimeout(() => showStep(index + 1), 1750);
      else art.classList.remove('playing');
    }
    function stop() {
      clearTimeout(timer);
      showStep(steps.length);
    }
    function start() {
      seen = true;
      const unfolding = art.classList.contains('assembled');
      assemble(false);
      art.classList.add('playing');
      timer = setTimeout(() => showStep(0), unfolding ? 850 : 0);
    }
    controls.hidden = false;
    play.addEventListener('click', () => {
      clearTimeout(timer);
      if (art.classList.contains('playing')) stop();
      else start();
    });
    toggle.addEventListener('click', () => {
      seen = true;
      stop();
      assemble(!art.classList.contains('assembled'));
    });
    still.addEventListener('change', () => {
      stop();
      if (still.matches) assemble(false);
    });
    if ('IntersectionObserver' in window && !still.matches) {
      assemble(true);
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= .55 && !seen && !still.matches) {
          seen = true;
          timer = setTimeout(start, 850);
        }
        if (!entry.isIntersecting && seen) stop();
      }, {threshold:[0,.55]});
      observer.observe(art);
    }
  }
}

// One short wave-packet animation when the closing quote scrolls into view.
const ending = document.querySelector('.farewell');
if (ending && !still.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    const canvas = ending.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx || still.matches) return;
    const points = Array.from({length:2400}, () => ({
      x: Math.random() * 800, depth: Math.random() - .5, radius: Math.random() * 1.4 + .4
    }));
    const start = performance.now();
    ending.classList.add('dissolving');
    function draw(now) {
      const t = Math.min((now - start) / 4200, 1);
      ctx.clearRect(0, 0, 800, 320);
      if (still.matches) {
        ending.classList.remove('dissolving');
        return;
      }
      const spread = Math.min(1, t * 1.6);
      const reveal = Math.sin(spread * Math.PI / 2) ** 2;
      ctx.globalCompositeOperation = 'lighter';
      for (const p of points) {
        const x = 400 + (p.x - 400) * (.29 + reveal * .71);
        const envelope = Math.exp(-(((x - 400) / 225) ** 2));
        const phase = x / 44 - t * 7 + p.depth * 3;
        const y = 162 + envelope * (Math.sin(phase) * 90 + Math.cos(phase * 2) * 12)
          + p.depth * (125 - reveal * 77);
        ctx.globalAlpha = Math.min(1, p.radius * envelope * reveal * .8);
        ctx.fillStyle = p.depth > 0 ? '#39cfff' : '#2a7dff';
        ctx.fillRect(x,y,p.radius,p.radius);
      }
      if (t < 1) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }, {threshold:.55});
  observer.observe(ending);
}
