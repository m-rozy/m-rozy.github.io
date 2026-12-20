# Template Tryout CBT

Template ini dibuat dari **Tryout CBT — OMSI Final Matematika (Level SD) — Tryout 4**
(`static/cbt/tryout-omsi11-sd-4/index.html`). Tampilan dan fiturnya sama persis:
font IBM Plex Sans, warna biru navy, lembar jawaban di halaman awal, navigasi soal,
tandai soal, jeda, simpan progres, perbesar gambar, mode gelap, hasil per topik,
pembahasan, tabel sumber konsep, dan unduh PDF.

Folder `_templates` tidak ikut tampil di situs.

## Cara membuat tryout baru

1. Salin `index.html` ini ke folder baru, misalnya `static/cbt/tryout-nama-lomba/index.html`.
2. Ganti semua penanda `{{...}}` di bawah ini (cari dan ganti semua).
3. Isi daftar `QUESTIONS` dengan soal. Contoh soal nomor 1 sudah ada sebagai format.
4. Kalau perlu, ubah baris info di halaman awal (Bahasa soal, Jawaban).

| Penanda | Arti | Contoh (Tryout 4) |
|---|---|---|
| `{{UJIAN}}` | Nama ujian lengkap | `OMSI Final Matematika (Level SD)` |
| `{{UJIAN_SINGKAT}}` | Nama ujian pendek untuk header | `OMSI Final` |
| `{{NOMOR}}` | Nomor tryout | `Tryout 4` |
| `{{PENYELENGGARA}}` | Nama lomba untuk catatan dan tabel sumber | `OMSI` |
| `{{LEMBAR}}` | Label kecil di lembar jawaban | `OMSI Final SD 4` |
| `{{LEVEL}}` | Isi kelas jika peserta mengosongkannya | `Level SD` |
| `{{KODE}}` | Kode unik, huruf kecil tanpa spasi (untuk simpan progres dan nama file PDF) | `omsi_final_sd_to4` |
| `{{JUMLAH_SOAL}}` | Jumlah soal | `10` |
| `{{DURASI_MENIT}}` | Lama ujian dalam menit | `40` |
| `{{NILAI_SALAH}}` | Poin jawaban salah, angka JavaScript | `0` atau `-1` |
| `{{LABEL_SALAH}}` | Poin jawaban salah untuk tampilan | `0` atau `−1` |
| `{{ATURAN_NILAI}}` | Teks aturan nilai di halaman awal | `Benar +4, salah atau kosong 0` |

Nilai benar tetap +4 dan kosong tetap 0. Lembar jawaban, hitungan soal, dan nilai maksimal
otomatis mengikuti jumlah soal di `QUESTIONS`.
