# SBA2 Sales Pipeline — Deploy di GitHub Pages (PWA)

Frontend ini di-host di **GitHub Pages**, sedangkan "mesin" di belakang tetap **Google Apps Script** (data di Google Sheet). Aplikasi juga bisa **di-install di HP** seperti aplikasi biasa (layar penuh).

## Isi paket
- `index.html` — aplikasi SBA2 (frontend)
- `config.js` — **satu-satunya file yang perlu Anda edit** (URL backend)
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` — berkas PWA (agar bisa di-install)

---

## Langkah 1 — Siapkan backend Apps Script
1. Buka proyek Apps Script Anda (yang berisi `Code.gs` + `Index.html`). Pastikan `Code.gs` sudah versi **2.19.0** atau lebih baru.
2. Menu **Deploy → New deployment**.
3. Pilih jenis **Web app**.
4. Atur:
   - **Execute as:** *Me*
   - **Who has access:** *Anyone*
5. Klik **Deploy**, lalu **salin URL** yang diakhiri **`/exec`**.
   Contoh: `https://script.google.com/macros/s/AKfy....../exec`

> Setiap kali Anda mengubah `Code.gs`, buat **New version** pada deployment agar URL `/exec` memakai kode terbaru.

## Langkah 2 — Masukkan URL ke config.js
Buka `config.js`, ganti isinya:
```js
window.SBA2_API_URL = "https://script.google.com/macros/s/AKfy....../exec";
```

## Langkah 3 — Upload ke GitHub & aktifkan Pages
1. Buat repository baru (mis. `sba2`) di GitHub.
2. Upload **semua** file paket ini ke repo (jangan di dalam subfolder, taruh di root repo).
3. Repo → **Settings → Pages**.
4. **Source:** *Deploy from a branch* → Branch **main** → folder **/ (root)** → **Save**.
5. Tunggu 1–2 menit. Alamat aplikasi muncul, mis. `https://namaanda.github.io/sba2/`.

## Langkah 4 — Install di HP
- **Android (Chrome):** buka alamat di atas → menu ⋮ → **Add to Home screen / Install app**.
- **iPhone (Safari):** buka alamat → tombol **Share** → **Add to Home Screen**.

Ikon SBA2 akan muncul di layar HP dan terbuka layar penuh seperti aplikasi.

---

## Catatan penting
- **HTTPS wajib** — GitHub Pages sudah otomatis HTTPS, jadi aman.
- **Login** tetap pakai akun di sheet User (sama seperti versi Apps Script).
- URL Apps Script versi lama (`/exec` yang menampilkan aplikasi langsung) **tetap berfungsi** — Anda punya dua pintu masuk: via Apps Script, dan via GitHub Pages.
- Jika setelah update **Code.gs** fungsi terasa tidak berubah: pastikan sudah membuat **New version** pada deployment Web app.
- Jika halaman tampil tapi login gagal / "API_URL belum diatur": cek kembali `config.js` (URL harus diakhiri `/exec`).
- Setelah mengubah `index.html`/`sw.js`, pengguna mungkin perlu menutup & membuka ulang app (service worker meng-cache tampilan; data selalu diambil baru dari server).
