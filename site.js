const get = id => document.getElementById(id);

const menu = document.querySelector('.menu');
function showNav(open) {
  get('nav').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.querySelector('use').setAttribute('href', open ? '#x' : '#menu');
}
menu.onclick = () => showNav(!get('nav').classList.contains('open'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) showNav(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && get('nav').classList.contains('open')) {
    showNav(false);
    menu.focus();
  }
});

const descriptions = {
  calendar: 'The December calendar with logged period days and a check-in on the 27th.',
  log: 'Daily check-in fields for sleep, water, flow and mood.',
  insights: 'Cycle length across six months and patterns in logged symptoms.',
  companion: get('sample').alt
};
const panels = [...document.querySelectorAll('[data-view]')];
const screenNames = ['Companion','Calendar','Check-in','Insights'];
const sample = get('sample');
function showPanel(name) {
  panels.forEach(panel => panel.open = panel.dataset.view === name);
  sample.src = 'assets/' + name + '.webp';
  sample.alt = descriptions[name];
  sample.parentElement.dataset.show = name;
  const index = panels.findIndex(panel => panel.open);
  document.querySelector('figcaption span').textContent = screenNames[index] + ' · ' + (index+1) + ' of ' + panels.length;
}
document.querySelectorAll('[data-move]').forEach(button => {
  button.onclick = () => {
    const index = panels.findIndex(panel => panel.dataset.view === sample.parentElement.dataset.show);
    const next = (index + Number(button.dataset.move) + panels.length) % panels.length;
    showPanel(panels[next].dataset.view);
  };
});
panels.forEach(panel => {
  panel.querySelector('summary').onclick = e => {
    if (panel.open) return;
    e.preventDefault();
    showPanel(panel.dataset.view);
    if (matchMedia('(max-width: 780px)').matches && sample.getBoundingClientRect().top < 0)
      sample.parentElement.scrollIntoView({block:'start'});
  };
});
document.querySelectorAll('[data-panel]').forEach(link => {
  link.onclick = () => showPanel(link.dataset.panel);
});

const movie = get('movie');
const video = movie.querySelector('video');
get('watch').addEventListener('click', event => {
  if (typeof movie.showModal !== 'function') return;
  event.preventDefault();
  movie.showModal();
  video.play().catch(() => video.focus());
});
movie.querySelector('.dismiss').onclick = () => movie.close();
movie.addEventListener('click', event => {
  const box = movie.getBoundingClientRect();
  if (event.target === movie && (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom)) movie.close();
});
movie.addEventListener('close', () => { video.pause(); video.currentTime = 0; });
