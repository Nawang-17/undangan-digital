# Fithri & Nawang - Champagne Luxury

Undangan pernikahan satu halaman berbahasa Indonesia, dibuat dengan HTML, CSS, dan JavaScript tanpa framework. Struktur folder mengikuti rancangan proyek.

## Menjalankan

Buka `index.html` di browser. Untuk pengalaman terbaik, jalankan melalui server lokal atau hosting statis.

## Personalisasi

- Ubah nama, tanggal, keluarga, lokasi, dan rekening di `index.html`.
- Sesuaikan tanggal hitung mundur di `assets/js/countdown.js` (format ISO dengan zona waktu `+07:00`).
- Ganti foto di `assets/images/` dan musik di `assets/music/`.
- Tautan undangan personal mendukung `?to=Nama%20Tamu` atau `?guest=Nama%20Tamu`.

RSVP dan ucapan disimpan di `localStorage` browser pengunjung, belum terkirim ke pemilik undangan. Hubungkan form ke backend atau layanan formulir sebelum digunakan untuk menerima konfirmasi sungguhan. Musik dapat diputar melalui tombol karena browser dapat membatasi autoplay.

## Struktur proyek

```text
FITHRI-NAWANG/
|-- index.html
|-- assets/
|   |-- css/       style.css, responsive.css, animation.css
|   |-- js/        main.js, countdown.js, music.js, gallery.js, rsvp.js, wishes.js
|   |-- images/    cover.jpg, couple.jpg, gallery-1.jpg, gallery-2.jpg, gallery-3.jpg, background.jpg
|   |-- music/     wedding-song.mp3
|   `-- icons/     location.svg, calendar.svg, gift.svg
`-- README.md
```

`gallery-3.jpg` saat ini merupakan salinan foto mempelai pria yang tersedia. Ganti dengan foto ketiga pilihan Anda saat aset final siap.
