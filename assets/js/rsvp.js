(() => {
  const form = document.getElementById('rsvpForm');
  const message = document.getElementById('formMessage');
  const storageKey = 'fithri-nawang-wishes';
  const whatsappNumber = '6281803318800';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const entry = {
      name: String(data.get('name')).trim(),
      attendance: String(data.get('attendance')),
      guests: String(data.get('guests')),
      wish: String(data.get('wish')).trim()
    };

    if (!entry.name || !entry.attendance) return;

    const whatsappText = [
      'Konfirmasi Kehadiran Pernikahan Fithri & Nawang',
      `Nama: ${entry.name}`,
      `Kehadiran: ${entry.attendance}`,
      `Jumlah tamu: ${entry.guests} orang`,
      `Ucapan & doa: ${entry.wish || '-'}`
    ].join('\n');
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    try {
      const entries = JSON.parse(localStorage.getItem(storageKey) || '[]');
      entries.push(entry);
      localStorage.setItem(storageKey, JSON.stringify(entries));
      window.dispatchEvent(new CustomEvent('wishes:updated'));
    } catch {
      // WhatsApp confirmation still opens when local storage is unavailable.
    }

    message.textContent = 'WhatsApp terbuka dengan pesan konfirmasi. Silakan tekan Kirim.';
    form.reset();
  });
})();