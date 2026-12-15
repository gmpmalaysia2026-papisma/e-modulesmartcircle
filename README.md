# e-Module Smart Circle 1 — PWA E-Modul Interaktif

E-modul usrah Smart Circle 1 (Fasa 1) dalam Bahasa Melayu, dibina sebagai **Progressive Web App (PWA)**:
boleh dipasang di telefon, berfungsi **luar talian**, dan menghantar markah kuiz ke **Google Sheets** melalui **Google Apps Script**. Dihoskan percuma di **GitHub Pages**.

## Kandungan

| Modul | Tajuk | Seksyen | Kuiz |
|---|---|---|---|
| 1 | Pengenalan Usrah | 8 | 10 soalan |
| 2 | Islam sebagai Cara Hidup | 7 | 10 soalan |
| 3 | Aqidah Islamiyyah | 8 | 10 soalan |
| 3i | Syahadah & Tuntutannya | 7 | 10 soalan |
| 3ii | Iman | 9 | 10 soalan |
| 5 | Ibadah & Syariat dalam Islam | 7 | 10 soalan |
| 6 | Akhlak Islamiyyah | 6 | 10 soalan |

Setiap modul mempunyai seksyen **🩺 Info Perubatan** yang mengaitkan tajuk dengan ilmu perubatan, termasuk satu kes klinikal, dan soalan ke-10 setiap kuiz ialah soalan aplikasi perubatan.

**Elemen interaktif:** kad imbas (flip card), akordion, tab, aktiviti padanan, rajah hab, garis masa, rajah pokok aqidah, binaan 5 tiang Islam, semak faham, kes klinikal, senarai semak adab, ruang muhasabah, kuiz dengan maklum balas segera, papan markah, dan sijil apabila lulus semua kuiz.

## Struktur fail

```
index.html              Laman utama aplikasi
manifest.webmanifest    Manifest PWA
sw.js                   Service worker (luar talian)
css/style.css           Gaya
js/config.js            ⚙️ Tetapan (API_URL, API_KEY, markah lulus)
js/content-1.js         Kandungan modul 1, 2, 3
js/content-2.js         Kandungan modul 3i, 3ii
js/content-3.js         Kandungan modul 5, 6
js/app.js               Logik aplikasi
js/vendor/              Firebase JS SDK 13.4.0 (app + auth, versi compat)
icons/                  Ikon aplikasi
apps-script/Code.gs     Backend Google Apps Script
```

---

## Log masuk & pendaftaran (emel + kata laluan)

- **Log Masuk**: emel + kata laluan. Pautan **Lupa kata laluan?** menghantar emel tetapan semula (Firebase).
- **Daftar** (kali pertama): emel, kata laluan (min. 8 aksara) + sahkan, nama, kos pengajian, tahun pengajian, universiti, no. telefon. Firebase menghantar emel pengesahan secara automatik.
- Selepas log masuk di peranti baharu, profil dan markah terbaik dipulihkan daripada Google Sheets.
- **Profil**: kemas kini maklumat & **Log keluar**.
- Kata laluan diurus sepenuhnya oleh **Firebase Authentication**; ia tidak pernah disimpan dalam Google Sheet.
- Jika Firebase belum ditetapkan, aplikasi guna **mod luar talian**: akaun disimpan dalam pelayar itu sahaja (kata laluan dicincang PBKDF2). Demo HTML sentiasa guna mod ini.

## Langkah 0 — Sediakan Firebase Authentication

1. Pergi ke <https://console.firebase.google.com> → **Add project** (cth: `smart-circle-1`). Google Analytics boleh dimatikan.
2. Menu **Build → Authentication → Get started** → tab **Sign-in method** → pilih **Email/Password** → **Enable** → Save.
3. Tab **Settings → Authorized domains** → **Add domain** → masukkan domain GitHub Pages anda, cth: `NAMA_ANDA.github.io`.
4. (Pilihan) Tab **Templates** → ubah bahasa emel kepada Bahasa Melayu dan sesuaikan teks emel pengesahan/tetapan semula kata laluan.
5. **Project settings (⚙️) → General → Your apps → ikon `</>` (Web)** → daftar aplikasi → salin objek `firebaseConfig`.
6. Tampal nilai `apiKey`, `authDomain`, `projectId`, `appId` ke dalam `FIREBASE` dalam `js/config.js`.
7. Salin `apiKey` yang sama ke `FIREBASE_WEB_API_KEY` dalam `apps-script/Code.gs`. Ini membolehkan Apps Script **mengesahkan token Firebase**, jadi tiada siapa boleh menghantar atau membaca markah orang lain tanpa log masuk.

> `apiKey` Firebase bukan rahsia (ia memang berada dalam kod pelayar); keselamatan datang daripada token log masuk yang disahkan.

## Langkah 1 — Sediakan Google Sheet + Apps Script

1. Buka <https://sheets.new> dan namakan, cth: **e-Module Smart Circle 1 — Rekod**.
2. Menu **Extensions → Apps Script**.
3. Padam kod asal, tampal seluruh isi `apps-script/Code.gs`, klik **Save**.
4. (Disyorkan) Tukar `API_KEY` di baris atas kepada kata kunci anda sendiri.
5. Pilih fungsi **`setup`** di toolbar → **Run** → benarkan kebenaran (Review permissions → pilih akaun → Advanced → Go to project → Allow).
   Helaian **Pengguna, Keputusan, Kemajuan, Ringkasan** akan dicipta.
6. **Deploy → New deployment** → ikon ⚙️ pilih **Web app**:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
7. Klik **Deploy**, salin **Web app URL** (berakhir dengan `/exec`).

> Setiap kali anda mengubah `Code.gs`, buat **Deploy → Manage deployments → Edit → Version: New version** supaya URL sama dikekalkan.

## Langkah 2 — Sambungkan aplikasi

Buka `js/config.js` dan isi:

```js
API_URL: "https://script.google.com/macros/s/XXXX/exec",
API_KEY: "usrah-fasa1",   // sama seperti dalam Code.gs
```

Jika `API_URL` dibiarkan kosong, aplikasi tetap berfungsi sepenuhnya; cuma kemajuan disimpan dalam peranti sahaja dan papan markah tidak aktif.

## Langkah 3 — Hos di GitHub Pages

1. Cipta repositori baharu di GitHub (cth: `smart-circle-1`). GitHub Pages percuma memerlukan repo **Public** (repo Private memerlukan pelan berbayar).
2. Muat naik semua fail dalam folder ini ke repo (**Add file → Upload files**, seret semua fail & folder), atau guna git:
   ```bash
   git init && git add . && git commit -m "e-Module Smart Circle 1"
   git branch -M main
   git remote add origin https://github.com/NAMA_ANDA/smart-circle-1.git
   git push -u origin main
   ```
3. Di repo: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)`** → Save.
4. Selepas 1–2 minit, aplikasi tersedia di `https://NAMA_ANDA.github.io/smart-circle-1/`.
5. Kongsi pautan kepada ahli usrah. Di telefon: Chrome → menu ⋮ → **Install app / Add to Home screen**; iPhone Safari → Share → **Add to Home Screen**.

## Mengemas kini kandungan

- Edit teks/soalan dalam `js/content-*.js`. Format soalan kuiz:
  ```js
  { q: "Soalan?", o: ["A", "B", "C", "D"], a: 1, e: "Penerangan jawapan" }  // a = indeks jawapan betul (0 = A)
  ```
- **Penting:** selepas mengubah mana-mana fail, tukar nombor versi `CACHE` dalam `sw.js` (cth: `v1.0.1`) supaya telefon pengguna memuat turun versi baharu.

## Data di Google Sheets

| Helaian | Isi |
|---|---|
| Pengguna | Emel, nama, kos pengajian, tahun pengajian, universiti, no. telefon, tarikh daftar, log masuk terakhir |
| Keputusan | Setiap cubaan kuiz: markah, peratus, lulus, masa, soalan yang salah |
| Kemajuan | Bilangan seksyen dibaca bagi setiap modul |
| Ringkasan | Purata/tertinggi/terendah mengikut modul dan universiti (auto) |

## Nota keselamatan

- `API_KEY` hanya menapis permintaan rawak; ia boleh dilihat dalam kod sumber. Jangan simpan data sensitif.
- Input dibersihkan daripada suntikan formula (`=`, `+`, `-`, `@`).
- Nota muhasabah kekal dalam peranti pengguna. Papan markah hanya memaparkan nama, universiti dan markah (bukan emel/telefon).
- Apabila `FIREBASE_WEB_API_KEY` diisi dalam Code.gs, setiap permintaan mesti membawa ID token Firebase yang sah; emel pengguna diambil daripada token. Tanpanya, backend hanya dilindungi `API_KEY` (lemah).

## Uji secara tempatan

```bash
npx http-server -p 8080    # kemudian buka http://localhost:8080
```
(Service worker tidak berfungsi jika fail dibuka terus dengan `file://`.)

## Rujukan kandungan

Diolah daripada nota Usrah Fasa 1 (Pengenalan Usrah; Islam sebagai Cara Hidup; Aqidah Islamiyyah; Syahadah & Tuntutannya; Iman; Ibadah & Syariat; Akhlak Islamiyyah). Seksyen *Jambatan Perubatan* ialah tambahan; sila semak bersama fasilitator/pensyarah sebelum digunakan secara rasmi.
