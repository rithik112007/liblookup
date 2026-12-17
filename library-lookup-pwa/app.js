'use strict';
const $ = id => document.getElementById(id);
const FAV_KEY = 'liblookup.favs';
let books = [], showFav = false;
let favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function load() {
  try {
    const res = await fetch('books.json');          // served from cache when offline
    books = await res.json();
  } catch (e) {
    $('results').innerHTML = '<p class="empty">Could not load catalogue. Connect once to download it.</p>';
    return;
  }
  [...new Set(books.map(b => b.category))].sort()
    .forEach(c => $('cat').insertAdjacentHTML('beforeend', `<option>${esc(c)}</option>`));
  render();
}

function render() {
  const q = $('q').value.trim().toLowerCase(), cat = $('cat').value, av = $('avail').value;
  const list = books.filter(b =>
    (!showFav || favs.has(b.id)) &&
    (!cat || b.category === cat) &&
    (!av || (av === 'yes') === b.available) &&
    (!q || (b.title + ' ' + b.author).toLowerCase().includes(q)));
  $('count').textContent = list.length + ' book(s) found';
  $('favCount').textContent = favs.size;
  $('results').innerHTML = list.length ? list.map(b => `
    <li>
      <div>
        <h3>${esc(b.title)}</h3>
        <p>${esc(b.author)}</p>
        <span class="tag">${esc(b.category)}</span>
        <span class="tag">Shelf ${esc(b.shelf)}</span>
        <span class="${b.available ? 'ok' : 'no'}">${b.available ? '● Available' : '● Issued'}</span>
      </div>
      <button class="star" data-id="${b.id}" aria-label="Save book">${favs.has(b.id) ? '⭐' : '☆'}</button>
    </li>`).join('') : '<p class="empty">No books match your search.</p>';
}

$('q').addEventListener('input', render);
$('cat').addEventListener('change', render);
$('avail').addEventListener('change', render);
$('tabAll').addEventListener('click', () => setTab(false));
$('tabFav').addEventListener('click', () => setTab(true));
function setTab(f) { showFav = f; $('tabAll').classList.toggle('on', !f); $('tabFav').classList.toggle('on', f); render(); }

$('results').addEventListener('click', e => {
  const b = e.target.closest('.star'); if (!b) return;
  const id = Number(b.dataset.id);
  favs.has(id) ? favs.delete(id) : favs.add(id);
  localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
  render();
});

function netStatus() { const s = $('status'); s.textContent = navigator.onLine ? 'Online' : 'Offline'; s.classList.toggle('off', !navigator.onLine); }
addEventListener('online', netStatus); addEventListener('offline', netStatus); netStatus();

let deferred;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('installBtn').hidden = false; });
$('installBtn').addEventListener('click', async () => { deferred.prompt(); await deferred.userChoice; deferred = null; $('installBtn').hidden = true; });
addEventListener('appinstalled', () => $('installBtn').hidden = true);

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(console.error));
load();
