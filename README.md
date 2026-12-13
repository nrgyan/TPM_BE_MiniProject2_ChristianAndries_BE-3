# Kebun Kecilku

Mini Project 2 Back End BNCC TPM 38

Nama: Christian Andries
Kelas: BE-3

## Tema

Project ini lanjutan dari Mini Project 1, yaitu web untuk mencatat koleksi tanaman pot yang saya rawat di apartemen. Di Mini Project 1 data tanaman hanya disimpan di array, jadi setiap kali halaman di-refresh datanya ikut hilang.

Masalah itu yang diselesaikan di Mini Project 2. Saya membuat REST API memakai Express.js, MySQL, dan Prisma ORM, kemudian halaman web yang lama di sambungkan ke API tersebut supaya datanya tersimpan di database.

## Fitur

- Database nya terdiri dari dua tabel, `Jenis` dan `Tanaman`, dengan relasi one to many. Satu jenis bisa dimiliki banyak tanaman.
- CRUD lengkap lewat REST API tersedia untuk jenis maupun tanaman.
- Sebelum diproses input divalidasi lebih dulu, sedangkan semua error ditangani oleh satu error handler global. Status code yang dipakai yaitu 200, 201, 204, 400, 404, dan 500.
- Seeder berisi 4 jenis dan 20 data tanaman.
- Di halaman web, data diambil dan disimpan dengan `fetch()` dan async/await. Selama prosesnya berjalan muncul pesan loading, setelah itu pesan berhasil atau error.
- Semua endpoint sudah saya tes di Postman, file collection-nya ada di `postman_collection.json`.

## Endpoint

Base URL: `http://localhost:3000/api`

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/jenis` | Ambil semua jenis beserta tanamannya |
| GET | `/jenis/:id` | Ambil detail satu jenis |
| POST | `/jenis` | Tambah jenis baru |
| PUT | `/jenis/:id` | Ubah jenis |
| DELETE | `/jenis/:id` | Hapus jenis (tidak bisa kalau masih dipakai tanaman) |
| GET | `/tanaman` | Ambil semua tanaman beserta jenisnya |
| GET | `/tanaman/:id` | Ambil detail satu tanaman |
| POST | `/tanaman` | Tambah tanaman baru |
| PUT | `/tanaman/:id` | Ubah tanaman |
| DELETE | `/tanaman/:id` | Hapus tanaman |

Contoh body untuk POST dan PUT tanaman kurang lebih seperti ini.

```json
{
  "nama": "Monstera",
  "jumlah": 2,
  "jenisId": 1
}
```

## Isi Folder

- `prisma/` berisi schema, migration, dan seeder
- `src/config/` pengaturan port dan database dari file `.env`
- `src/controllers/` logika CRUD jenis dan tanaman
- `src/routes/` daftar route API
- `src/middlewares/` validasi input dan error handler
- `src/utils/` Prisma Client serta format response
- `frontend/` halaman web Mini Project 1 yang sekarang sudah tersambung ke API
- `app.js` dan `server.js` file utama Express
- `postman_collection.json` hasil export dari Postman

## Cara Menjalankan

1. MySQL dinyalakan dulu, misalnya lewat XAMPP.
2. Install semua package dengan `npm install`.
3. Salin `.env.example` menjadi `.env`, lalu username dan password MySQL di `DATABASE_URL` disesuaikan dengan punya masing masing.
4. Jalankan `npx prisma migrate dev --name init`. Database beserta tabelnya dibuat lewat perintah ini, Prisma Client juga sekaligus dibuat.
5. Isi data awal dengan `npx prisma db seed`.
6. Server dinyalakan dengan `npm run dev`, nantinya jalan di `http://localhost:3000`.
7. Terakhir buka VS Code, klik kanan `frontend/index.html` lalu pilih Open with Live Server.

## Pengujian API

Setelah seeder dijalankan import `postman_collection.json` ke Postman, kemudian jalankan collection-nya berurutan dari atas sampai bawah. Isinya 24 request yang mencakup kasus berhasil dan kasus gagal (data tidak ditemukan, nama kosong, jumlah pot lebih dari 20, sampai JSON yang formatnya salah).
