# Website Kejutan Romantis ❤️

Website kejutan romantis statis (HTML, CSS, dan JavaScript) yang dioptimalkan untuk mobile (Android & iPhone) serta siap dipublikasikan menggunakan **GitHub Pages**.

## Struktur File

```text
.
├── index.html
├── .nojekyll
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── heart-animation.js
└── assets/
    ├── images/
    │   └── her-photo.jpg
    └── music/
        └── romantic-melody.wav
```

## Cara Mengubah Pesan Romantis

1. Buka file `js/app.js`.
2. Ubah teks pada bagian `PERSONAL_MESSAGE` sesuai pesan pribadi Anda.
3. Anda juga bisa mengirim pesan khusus lewat link dengan menambahkan parameter `?pesan=...` di akhir URL.

---

## Panduan Publikasi ke GitHub Pages

### Cara 1: Upload Langsung lewat Website GitHub (Paling Mudah)

1. Buka [github.com](https://github.com) dan login ke akun Anda.
2. Klik tombol **+** di pojok kanan atas, lalu pilih **New repository**.
3. Isi nama repository (misalnya `kejutan-romantis`), pilih **Public**, lalu klik **Create repository**.
4. Di halaman repository baru, klik **uploading an existing file**.
5. Drag & drop seluruh isi folder project ini (`index.html`, `.nojekyll`, `README.md`, folder `css`, `js`, dan `assets`), lalu klik **Commit changes**.
6. Buka menu **Settings** di repository tersebut, lalu pilih **Pages** di sidebar kiri.
7. Pada bagian **Build and deployment** → **Source**, pilih **Deploy from a branch**.
8. Pada bagian **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
9. Tunggu 1–2 menit, lalu refresh halaman **Settings → Pages**. Link publik website Anda (contoh: `https://username.github.io/kejutan-romantis/`) akan muncul di bagian atas dan siap dibagikan!

### Cara 2: Upload Menggunakan Git CLI

Jalankan perintah berikut di terminal dari dalam folder project ini:

```bash
git init
git add .
git commit -m "Initial commit: website kejutan romantis"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

Setelah di-push, aktifkan **GitHub Pages** melalui **Settings → Pages → Branch: `main` (`/root`) → Save**.
