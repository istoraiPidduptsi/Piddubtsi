const MUSEUM_EMAIL = ''; // впишіть пошту музею
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const burger = $('.burger'), menu = $('.menu');
const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
burger.onclick = () => setMenu(!menu.classList.contains('open'));
menu.onclick = () => setMenu(false);

function applySources() {
  const k = $('[data-filter="#srcs"] .on').dataset.k, q = $('#q').value.trim().toLowerCase();
  const items = $$('#srcs > *');
  items.forEach(i => i.hidden = !((k === 'all' || i.dataset.k === k) && i.textContent.toLowerCase().includes(q)));
  $('#count').textContent = `ПОКАЗАНО ${items.filter(i => !i.hidden).length} ІЗ ${items.length} ДЖЕРЕЛ`;
}
$$('.filters').forEach(row => row.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  row.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  if (row.dataset.filter === '#srcs') return applySources();
  $$(row.dataset.filter + ' > *').forEach(i => i.hidden = b.dataset.k !== 'all' && i.dataset.k !== b.dataset.k);
}));
$('#q').oninput = applySources;
// Швидкий перехід: спочатку скидаємо фільтр, щоб подія була видима
$('.jump').addEventListener('click', e => { if (e.target.closest('a')) $('[data-filter="#timeline"] [data-k="all"]').click(); });
$('#openAll').onclick = () => $$('#timeline details').forEach(d => d.open = true);
$('#openPeople').onclick = () => $('#dossier').scrollIntoView();

$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const text = [...new FormData(e.target)].filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`).join('\n');
  const status = $('#status');
  if (MUSEUM_EMAIL) {
    location.href = `mailto:${MUSEUM_EMAIL}?subject=${encodeURIComponent('Матеріал для музею')}&body=${encodeURIComponent(text)}`;
    status.textContent = 'Відкриваємо поштову програму. Надішліть підготовлений лист.';
    return;
  }
  try { await navigator.clipboard.writeText(text); status.textContent = 'Пошту музею ще не вказано, тому текст скопійовано. Надішліть його упорядникам.'; }
  catch { status.textContent = 'Пошту музею ще не вказано. Скопіюйте свій текст і надішліть упорядникам.'; }
});
