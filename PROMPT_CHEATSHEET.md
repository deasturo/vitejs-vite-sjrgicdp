# Prompt Cheat Sheet — Panduan Prompting Trial Class

Gunakan panduan ini untuk membangun aplikasi **Habit Tracker** dari kanvas kosong (`src/App.jsx`). Tetap gunakan **satu ruang chat yang sama** dari awal sampai akhir agar AI mengingat konteks aplikasimu.

---

## Pola Prompting Modern (Spec-Driven Prompting)

Model AI generasi terbaru tidak lagi membutuhkan kalimat basa-basi atau *roleplay* berlebihan. Hasil terbaik didapat ketika kamu memberi spesifikasi layaknya pemilik produk:

```text
[Konteks Aplikasi] + [Fitur yang Diminta] + [Kriteria Perilaku] + [Batasan]
```

---

## Urutan Prompt Pengerjaan

### Prompt 1 — Bangun Aplikasi & Fitur Inti (Menit 15–30)
> *"Saya sedang membuat aplikasi web **Habit Tracker**, yaitu pencatat kebiasaan harian agar pengguna bisa memantau dan mencentang rutinitas mereka setiap hari.
>
> Bangun aplikasinya di file `src/App.jsx` dengan ketentuan berikut:
> 1. Tampilan modern bertema gelap (dark mode) yang rapi dibuka di HP maupun laptop, berisi judul dan subjudul singkat.
> 2. Form input untuk menambah kebiasaan baru lewat tombol 'Tambah' atau tombol Enter (tolak jika teks kosong atau hanya spasi).
> 3. Daftar kebiasaan dengan penanda centang selesai (teks otomatis tercoret saat selesai), diawali 2 contoh kebiasaan harian.
>
> Batasan: gunakan hanya React, Tailwind CSS, dan ikon dari `lucide-react` tanpa library tambahan lain, serta simpan datanya sementara di memori halaman saja. Tuliskan kode lengkap satu file `src/App.jsx` dari awal sampai akhir agar siap saya tempel."*

---

### Prompt 2 — Tambah Progress Harian & Hapus Item (Menit 30–45)
> *"Lanjutkan pada `src/App.jsx` dengan mempertahankan semua fitur sebelumnya:
> 1. Tambahkan progress bar di atas daftar yang otomatis menghitung capaian hari ini (contoh tampilan: '1 dari 2 selesai • 50%').
> 2. Tambahkan tombol hapus berikon tempat sampah pada setiap kebiasaan.
> 3. Jika seluruh kebiasaan dihapus, tampilkan pesan ramah bahwa daftar masih kosong dan pastikan persentase tetap tampil 0%."*

---

### Prompt 3 — Iterasi Kenyamanan Pakai di HP (Menit 45–55)
> *"Mari rapikan pengalaman pakainya di layar HP:
> 1. Buat seluruh baris kebiasaan bisa diklik langsung untuk mencentang selesai, jadi pengguna tidak harus mengincar lingkaran kecilnya saja.
> 2. Pastikan tombol hapus punya ukuran yang nyaman disentuh jari, tidak terlalu mepet dengan teks, dan saat diklik hanya menghapus item tanpa ikut memicu centang."*

---

### Prompt 4 — Personalisasi & Sentuhan Akhir (Menit 55–60)
> *"Berikan sentuhan akhir agar aplikasi ini terasa lebih hidup:
> 1. Ubah warna aksen utamanya menjadi [pilih: Hijau Emerald / Ungu Indigo / Biru Langit / Oranye Hangat].
> 2. Munculkan kartu apresiasi singkat ('Target hari ini tuntas! 🎉') secara otomatis ketika semua kebiasaan sudah dicentang.
> 3. Sediakan tombol 'Reset Hari Ini' di bagian bawah untuk mengosongkan semua centang sekaligus tanpa menghapus daftar kebiasaannya."*

---

## Tantangan Eksplorasi (Opsional — Bagi yang Selesai Lebih Cepat)

Coba tulis prompt dengan kalimatmu sendiri untuk menambahkan **salah satu** ide ini:
- Tombol filter **Semua / Belum Selesai / Selesai** di atas daftar.
- Pilihan kategori waktu (**Pagi / Siang / Malam**) saat menambah kebiasaan baru.

---

## Teknik Debugging: Cara Melaporkan Masalah ke AI

Hindari menulis *"masih salah"* atau *"tidak jalan"*. Sebutkan **aksi + gejala + hasil yang seharusnya**:

> *"Saat saya [jelaskan aksi, misal: menghapus semua kebiasaan], yang terjadi di layar adalah [jelaskan masalah atau tempel pesan error], padahal seharusnya [jelaskan perilaku yang benar].
>
> Jelaskan singkat penyebabnya dengan bahasa awam, lalu perbaiki `src/App.jsx`."*

---

## Tips Jaga-Jaga saat Copy-Paste

Jika di tengah percakapan AI mulai menyingkat jawaban (misalnya menulis `// ... kode lainnya sama ...`), balas singkat:

> *"Tulis ulang kode lengkap satu file `src/App.jsx` dari baris pertama sampai terakhir tanpa ada bagian yang disingkat."*
