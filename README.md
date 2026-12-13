# Kebun Kecilku

Mini Project 2 Back End BNCC TPM 38

Nama: Christian Andries
Kelas: BE-3

## Tema

Project ini lanjutan dari Mini Project 1, yaitu web untuk mencatat koleksi tanaman pot yang saya rawat di apartemen. Di Mini Project 1 data tanaman hanya disimpan di array, jadi setiap kali halaman di-refresh datanya ikut hilang.

Masalah itu yang diselesaikan di Mini Project 2. Saya membuat REST API memakai Express.js, MySQL, dan Prisma ORM, kemudian halaman web yang lama di sambungkan ke API tersebut supaya datanya tersimpan di database.

## Cara Menjalankan

1. MySQL dinyalakan dulu, misalnya lewat XAMPP.
2. Install semua package dengan `npm install`.
3. Salin `.env.example` menjadi `.env`, lalu username dan password MySQL di `DATABASE_URL` disesuaikan dengan punya masing masing.
4. Jalankan `npx prisma migrate dev --name init`. Database beserta tabelnya dibuat lewat perintah ini, Prisma Client juga sekaligus dibuat.
5. Isi data awal dengan `npx prisma db seed`.
6. Server dinyalakan dengan `npm run dev`, nantinya jalan di `http://localhost:3000`.
7. Terakhir buka VS Code, klik kanan `frontend/index.html` lalu pilih Open with Live Server.
