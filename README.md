# TACSHOP — Tactical Gear E-Shop (Mini E-Commerce)

Proyek website toko online sederhana berbasis **HTML, CSS, dan JavaScript murni (vanilla)** tanpa framework eksternal sesuai petunjuk praktikum pemrograman web.

## Tema & Konsep
TACSHOP adalah simulasi etalase perlengkapan taktis dengan palet gelap (charcoal, olive, dan gold aksen). Seluruh harga, keranjang belanja, dan checkout bersifat simulasi tanpa backend atau pembayaran nyata.

## Fitur Utama
- Header sticky dengan logo, navigasi lengkap (`Beranda`, `Produk`, `Tentang Kami`, `Kontak`), tombol keranjang, dan menu hamburger untuk tampilan mobile.
- Banner utama (Hero) dengan tombol aksi menuju katalog.
- **8 kategori** dan **35 produk** yang dirender dinamis melalui DOM JavaScript.
- Pencarian produk berdasarkan nama, kategori, spesifikasi, atau SKU.
- Filter kategori dengan jumlah produk otomatis dan tombol reset ketika hasil kosong.
- Keranjang belanja (drawer) dengan penyimpanan `localStorage`, tampil harga satuan, subtotal per item, tombol tambah/kurang jumlah, hapus item, kosongkan keranjang, dan total belanja.
- Formulir checkout dengan validasi nama, nomor HP/WhatsApp (menerima format spasi, tanda hubung, atau `+62`), alamat pengiriman, ringkasan pesanan, serta layar konfirmasi pesanan di dalam modal.
- Desain responsif: 4 kolom (desktop), 2 kolom (tablet), dan 1 kolom (smartphone), termasuk perbaikan tampilan landscape.
- Fallback otomatis jika gambar belum termuat atau gagal dimuat, serta notifikasi toast non-blocking pengganti `alert()`.

## Struktur Folder
```text
NIM_NAMA_TOKOONLINE/
├── index.html
├── style.css
├── products.js
├── app.js
├── README.md
└── aset/          (salin folder aset gambar asli Anda ke sini)
```

## Cara Mengumpulkan Proyek
1. Salin seluruh file hasil perbaikan (`index.html`, `style.css`, `products.js`, `app.js`, `README.md`) ke dalam folder proyek yang sudah berisi folder `aset/`.
2. Buka `index.html` di browser untuk menguji pencarian, filter, keranjang, dan checkout.
3. Ambil screenshot: halaman utama, pencarian & filter, keranjang belanja, dan modal checkout.
4. Kompres folder menjadi ZIP dengan format: `NIM_NAMA_TOKOONLINE.zip`.
