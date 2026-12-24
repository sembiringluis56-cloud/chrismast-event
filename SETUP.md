# Christmas Letter — instalasi dan pesan balasan

## Isi paket
- `index.html`, `style.css`, `script.js`: website dua pengalaman (Orang Tua dan Adik).
- `worker.js`: endpoint aman yang menyimpan balasan sebagai **GitHub Issue privat** pada repository pilihan.
- `wrangler.toml.example`: contoh konfigurasi Cloudflare Worker.

## Penting: pengiriman belum aktif sampai endpoint dipasang
GitHub Pages hanya melayani file statis. Jangan pernah menaruh GitHub Personal Access Token di `script.js`, HTML, atau repository publik. Paket ini menggunakan Cloudflare Worker; token disimpan sebagai secret di Cloudflare.

### 1. Siapkan repository untuk menerima pesan
1. Buat repository GitHub khusus untuk pesan, sebaiknya **Private**.
2. Buat label issue bernama `christmas-reply` (opsional).
3. Buat Fine-grained Personal Access Token dengan akses hanya ke repository pesan tersebut dan izin **Issues: Read and write**.
4. Simpan token itu untuk langkah berikutnya. Jangan masukkan token ke file website.

### 2. Deploy Worker
1. Buat akun Cloudflare dan buka Workers & Pages.
2. Buat Worker baru, tempel isi `worker.js`, lalu deploy.
3. Di Worker Settings → Variables and Secrets, tambahkan:
   - `GITHUB_OWNER` = username/organisasi pemilik repository pesan
   - `GITHUB_REPO` = nama repository pesan
   - `GITHUB_TOKEN` = token GitHub (sebagai **Secret**, bukan Text)
   - `ALLOWED_ORIGIN` = URL website GitHub Pages, misalnya `https://USERNAME.github.io`
4. Salin URL Worker, misalnya `https://christmas-reply.NAMA.workers.dev`.

### 3. Sambungkan website ke Worker
Buka `script.js` dan ganti:
`let endpoint=window.MESSAGE_API_URL||"";`
menjadi:
`let endpoint="https://NAMA-WORKER.NAMA.workers.dev";`
Gunakan URL Worker milikmu sendiri.

### 4. Publikasikan website
Unggah `index.html`, `style.css`, dan `script.js` ke root repository GitHub Pages website. Jangan unggah token atau secret. Setelah deployment selesai, coba kirim pesan percobaan.

### Cara membaca balasan
Setiap balasan masuk sebagai GitHub Issue di repository pesan. Gunakan repository **Private** agar pesan personal tidak terlihat publik.

## Catatan keamanan
- Endpoint publik bisa menerima spam. Untuk pemakaian ramai, tambahkan Cloudflare Turnstile/rate limiting.
- Jangan gunakan token dengan akses ke seluruh akun; batasi ke satu repository dan Issues.
- Foto latar memakai Unsplash dan font memakai Google Fonts, sehingga koneksi internet dibutuhkan.
