(() => {
  const list = document.getElementById('wishesList');
  const storageKey = 'fithri-nawang-wishes';

  function escapeHTML(value) {
    const element = document.createElement('span');
    element.textContent = value;
    return element.innerHTML;
  }

  function renderWishes() {
    let entries = [];
    try {
      entries = JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch {
      entries = [];
    }

    entries = entries.filter((entry) => !(String(entry.name || '').trim().toLowerCase() === 'adit' && entry.attendance === 'Tidak hadir'));
    localStorage.setItem(storageKey, JSON.stringify(entries));

    if (!entries.length) {
      list.innerHTML = '<p class="wishes__empty">Jadilah yang pertama mengirimkan doa untuk kami.</p>';
      return;
    }

    list.innerHTML = entries.slice().reverse().map((entry) => {
      const attendance = escapeHTML(entry.attendance);
      const guestCount = entry.attendance === 'Hadir'
        ? ` · ${escapeHTML(entry.guests)} tamu`
        : '';
      const wish = entry.wish
        ? `<p>${escapeHTML(entry.wish)}</p>`
        : '';

      return `<article class="wish-card"><strong>${escapeHTML(entry.name)}</strong><span>${attendance}${guestCount}</span>${wish}</article>`;
    }).join('');
  }

  renderWishes();
  window.addEventListener('wishes:updated', renderWishes);
})();
