# Tugas Akhir Semester 3 - Validasi Input Zod & Hono

Proyek backend REST API sederhana menggunakan **Hono**, **TypeScript**, dan **Zod** untuk melakukan validasi data registrasi pengguna.

## Teknologi yang Digunakan
- **Runtime:** Node.js
- **Framework:** Hono (`@hono/node-server`)
- **Validasi:** Zod & `@hono/zod-validator`
- **Bahasa:** TypeScript (`tsx`)

## Cara Menjalankan Proyek

1. **Clone repositori ini:**
   ```bash
   git clone [https://github.com/chintyaappriliani0-collab/Tugas-Akhir-sem-3.git](https://github.com/chintyaappriliani0-collab/Tugas-Akhir-sem-3.git)
   cd Tugas-Akhir-sem-3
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

## Daftar Endpoint & Pengujian

- **`GET /`** — Mengecek status server berjalan.
- **`POST /api/auth/register`** — Melakukan validasi input registrasi dengan ketentuan:
  - `nama`: minimal 3 karakter
  - `email`: format email valid
  - `password`: minimal 6 karakter
  - `umur`: angka minimal 17 tahun

Pengujian endpoint dapat langsung dilakukan menggunakan file `test.http` melalui ekstensi **REST Client** di VS Code.
