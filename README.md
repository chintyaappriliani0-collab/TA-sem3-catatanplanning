# Tugas Akhir Semester 3 - Backend API Catatan Planning & Validasi Zod

Repositori tugas praktikum dan proyek akhir Pemrograman Web menggunakan **Hono**, **TypeScript**, dan **Zod**.

## Struktur Direktori
- **`project-1/`** — Backend REST API validasi registrasi akun & pengelolaan catatan planning (*to-do list*).

## Teknologi yang Digunakan
- **Runtime:** Node.js
- **Framework:** Hono (`@hono/node-server`)
- **Validasi:** Zod & `@hono/zod-validator`
- **Bahasa:** TypeScript (`tsx`)

## Cara Menjalankan Proyek (`project-1`)

1. **Clone repositori ini dan masuk ke folder `project-1`:**
   ```bash
   git clone [https://github.com/chintyaappriliani0-collab/Tugas-Akhir-sem-3.git](https://github.com/chintyaappriliani0-collab/Tugas-Akhir-sem-3.git)
   cd Tugas-Akhir-sem-3/project-1
   ```

2. **Instal dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan server development:**
   ```bash
   npm run dev
   ```
   Server akan berjalan di `http://localhost:3000`.

## Daftar Endpoint & Validasi

### 1. Status Server & Autentikasi
- **`GET /`** — Mengecek status server berjalan.
- **`POST /api/auth/register`** — Validasi pendaftaran akun baru dengan ketentuan:
  - `nama`: string, minimal 3 karakter
  - `email`: string, format email valid
  - `password`: string, minimal 8 karakter
  - `umur`: number, minimal 17 tahun

### 2. Catatan Planning (To-Do List)
- **`GET /api/todos`** — Menampilkan seluruh daftar catatan planning.
- **`POST /api/todos`** — Menambahkan catatan planning baru dengan validasi Zod:
  - `judul`: string, minimal 3 karakter
  - `kategori`: pilihan `'Kuliah'`, `'Pribadi'`, atau `'Kerja'`
  - `prioritas`: pilihan `'Rendah'`, `'Sedang'`, atau `'Tinggi'` (default: `'Sedang'`)
  - `deadline`: string, tanggal target penyelesaian (contoh: `'2026-12-10'`)
- **`PATCH /api/todos/:id/toggle`** — Mengubah status selesai / belum selesai pada catatan berdasarkan ID.
- **`DELETE /api/todos/:id`** — Menghapus catatan planning berdasarkan ID.

## Pengujian API
Pengujian seluruh endpoint dapat dilakukan langsung menggunakan file `project-1/test.http` melalui ekstensi **REST Client** di VS Code.