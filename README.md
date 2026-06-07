# Sistem Absensi Karyawan

Admin dashboard sederhana untuk mengelola data kehadiran karyawan
menggunakan template BackStrap dan Vanilla JavaScript.

---

## Fitur

- **Tambah** data kehadiran karyawan melalui form input
- **Lihat** daftar kehadiran dalam bentuk tabel
- **Edit** data kehadiran yang sudah tersimpan
- **Hapus** data kehadiran dengan konfirmasi
- **Urutkan** data berdasarkan nama, tanggal, atau jenis kelamin
- **Pagination** — menampilkan 5 data per halaman
- **Validasi form** — semua field wajib diisi sebelum data tersimpan

---

## Tech stack

- [BackStrap](https://github.com/DigitallyHappy/BackStrap) (CoreUI + Bootstrap 4)
- Vanilla JavaScript
- localStorage (penyimpanan data di sisi browser)

---

## Cara Menjalankan

Tidak perlu instalasi atau build step apapun.

1. Clone repositori ini:
   ```bash
   git clone https://github.com/Daffahel/admin-dashboard.git
   ```
2. Buka folder `admin dashboard`
3. Buka file `daftar-kehadiran.html` langsung di browser

   > Atau gunakan ekstensi **Live Server** di VS Code.

---

## Struktur Proyek

```
Admin Dashboard/
├── template-backstrap
├── app.js                   # Seluruh logika CRUD, validasi, dan render tabel
├── daftar-kehadiran.html    # Halaman daftar kehadiran (list, sort, pagination)
├── dashboard                # Halaman dashboard
├── form-absensi.html        # Halaman form input & edit data kehadiran
└── Readme.md

```

---

## Cara Penggunaan

1. Buka halaman **Daftar Kehadiran** untuk melihat seluruh data
2. Klik tombol **Tambah** untuk menambah data baru
3. Isi form dengan lengkap lalu klik **Submit**
4. Untuk mengubah data, klik tombol **Edit** pada baris yang diinginkan
5. Untuk menghapus data, klik tombol **Hapus** dan konfirmasi penghapusan
6. Gunakan dropdown **Urutkan** untuk mengurutkan data di tabel

---

## Catatan

Data disimpan menggunakan `localStorage` di browser, sehingga data akan tetap ada meskipun halaman di-refresh. Data akan hilang jika cache browser dibersihkan.
