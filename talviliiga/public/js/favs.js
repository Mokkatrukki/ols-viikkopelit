// Saved teams ("omat joukkueet") live in localStorage; the server only
// answers /api/favorites with each one's next game day.
(function () {
  const KEY = 'talviliiga-favs';
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
  const save = list => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };
  const has = name => load().includes(name);
  const toggle = name => { const l = load(); const i = l.indexOf(name); if (i >= 0) l.splice(i, 1); else l.push(name); save(l); return i < 0; };

  // Star buttons: <button class="fav-star" data-fav="Team name">
  document.querySelectorAll('.fav-star').forEach(btn => {
    const name = btn.dataset.fav;
    const paint = () => {
      const on = has(name);
      btn.classList.toggle('on', on);
      btn.textContent = on ? '★ Etusivulla' : '☆ Muista etusivulle';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    };
    btn.addEventListener('click', () => { toggle(name); paint(); });
    paint();
  });

  // Front-page list: <div id="favs">
  const box = document.getElementById('favs');
  if (!box) return;
  const hint = '<p class="favs-hint">Vinkki: paina joukkueen sivulla ☆ Muista etusivulle, niin sen seuraava pelipäivä näkyy tässä.</p>';
  const list = load();
  if (!list.length) { box.innerHTML = hint; return; }
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const qs = list.map(n => 'n=' + encodeURIComponent(n)).join('&');
  fetch('/api/favorites?' + qs).then(r => r.json()).then(items => {
    box.innerHTML = '<div class="favs-title">Omat joukkueet</div>' + items.map(f => {
      let detail;
      if (!f.found) detail = 'Ei tällä kaudella';
      else if (!f.date) detail = 'Ei pelejä seuraavana turnauspäivänä';
      else {
        const head = esc(f.date) + (f.location ? ' · ' + esc(f.location) : '');
        const times = f.published
          ? f.times.map(t => (t.label ? esc(t.label) + ' ' : 'Eka peli ') + '<b>' + esc(t.first) + '</b>' + (t.lastEnd ? '–' + esc(t.lastEnd) : '')).join(' · ')
          : 'Otteluohjelma julkaistaan myöhemmin';
        detail = head + '<br>' + times;
      }
      const inner = '<span class="fav-name">' + esc(f.name) + '</span><span class="fav-detail">' + detail + '</span>';
      return '<div class="fav' + (f.found ? '' : ' gone') + '">' +
        (f.url ? '<a href="' + esc(f.url) + '">' + inner + '</a>' : '<div>' + inner + '</div>') +
        '<button class="fav-x" data-name="' + esc(f.name) + '" aria-label="Poista">×</button></div>';
    }).join('');
    box.querySelectorAll('.fav-x').forEach(b => b.addEventListener('click', () => {
      toggle(b.dataset.name);
      b.closest('.fav').remove();
      if (!box.querySelector('.fav')) box.innerHTML = hint;
    }));
  }).catch(() => {});
})();
