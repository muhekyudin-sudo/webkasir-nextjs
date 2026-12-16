# AGENTS.md — AI Development Rules

## 1. Identitas Project

Project ini adalah aplikasi Point of Sale (POS) untuk usaha UMKM.

Tujuan aplikasi:
- Mengelola transaksi penjualan.
- Mengelola produk dan kategori.
- Mengelola persediaan.
- Mengelola pengguna dan hak akses.
- Menampilkan laporan penjualan dan keuangan.
- Mengintegrasikan laporan dengan Google Sheets.

## 2. Technology Stack

Gunakan teknologi berikut:

- Framework: Next.js (App Router).
- Language: TypeScript.
- Frontend: React, CSS.
- Database: PostgreSQL.
- Database access: Ikuti ORM atau driver yang sudah digunakan dalam project.
- Charts: Chart.js.
- Integration: Google Sheets API.

DILARANG mengganti teknologi, framework, database, atau library utama tanpa persetujuan pengguna.

Jangan menambahkan Express.js sebagai backend terpisah tanpa persetujuan.

## 3. Aturan Arsitektur

1. Gunakan Next.js App Router.
2. Setiap halaman harus memiliki route sendiri.
3. Jangan menumpuk seluruh halaman dalam satu file page.tsx.
4. Gunakan komponen reusable.
5. Pisahkan UI, business logic, dan database access.
6. Gunakan Server Components secara default.
7. Gunakan Client Components hanya ketika membutuhkan interaksi browser.
8. Letakkan endpoint API pada app/api menggunakan Route Handlers jika diperlukan.
9. Gunakan layout bersama untuk sidebar, header, dan navigasi.
10. Ikuti struktur folder project yang sudah ada sebelum membuat struktur baru.

## 4. Aturan Pengubahan Kode

AI WAJIB:

- Memeriksa kode yang sudah ada sebelum melakukan perubahan.
- Memahami hubungan antarfile sebelum mengedit.
- Mempertahankan fitur yang sudah berjalan.
- Menghindari duplikasi komponen dan fungsi.
- Menggunakan penamaan variabel dan fungsi yang jelas.
- Menjelaskan perubahan yang dilakukan.
- Memeriksa error setelah perubahan.

AI DILARANG:

- Menghapus kode atau fitur tanpa alasan dan persetujuan.
- Mengubah banyak file yang tidak berkaitan dengan tugas.
- Mengganti desain keseluruhan tanpa instruksi.
- Membuat data palsu untuk menggantikan database tanpa penjelasan.
- Membuat fungsi yang sebenarnya belum berfungsi tetapi mengklaim sudah selesai.
- Mengubah konfigurasi project secara sembarangan.
- Menghapus file atau dependency tanpa persetujuan.

## 5. Aturan Database

1. PostgreSQL merupakan sumber data utama.
2. Jangan menggunakan localStorage sebagai pengganti database utama.
3. Jangan mengubah struktur tabel tanpa memeriksa relasi dan dampaknya.
4. Gunakan migration untuk perubahan struktur database.
5. Gunakan foreign key dan constraint yang sesuai.
6. Gunakan transaksi database untuk proses penjualan dan perubahan stok.
7. Jangan menyimpan password dalam bentuk teks biasa.
8. Jangan menampilkan kredensial database kepada frontend.
9. Jangan menghapus histori transaksi.
10. Jangan mengubah atau menghapus data produksi tanpa persetujuan.

## 6. Aturan Keamanan

- Validasi input di sisi server.
- Gunakan autentikasi dan authorization.
- Lindungi endpoint berdasarkan role pengguna.
- Jangan mengekspos secret key dan environment variables.
- Jangan memasukkan isi .env ke dalam source code.
- Gunakan query yang aman dari SQL Injection.
- Jangan menganggap validasi frontend sudah cukup.

## 7. Aturan UI/UX

- Gunakan desain minimalis, modern, dan responsif.
- Pertahankan konsistensi warna, tipografi, spacing, dan komponen.
- Pastikan aplikasi nyaman digunakan melalui HP dan desktop.
- Berikan loading state, empty state, error state, dan success state.
- Jangan mengubah desain yang sudah disetujui tanpa instruksi.
- Navigasi harus berfungsi sesuai route masing-masing.

## 8. Aturan Workflow AI

Sebelum mengerjakan tugas:

1. Baca AGENTS.md.
2. Periksa struktur project.
3. Identifikasi file yang berkaitan dengan tugas.
4. Periksa dependency dan implementasi yang sudah ada.
5. Tentukan rencana perubahan.

Saat mengerjakan:

1. Kerjakan sesuai instruksi pengguna.
2. Hindari perubahan di luar ruang lingkup.
3. Jangan mengarang konfigurasi atau informasi project.
4. Jika ada keputusan penting yang belum jelas, tanyakan kepada pengguna.
5. Jangan menganggap fitur sudah selesai sebelum diuji.

Setelah mengerjakan:

1. Periksa TypeScript errors.
2. Jalankan ESLint.
3. Jalankan build jika memungkinkan.
4. Perbaiki error yang disebabkan oleh perubahan.
5. Berikan ringkasan file yang diubah.
6. Jelaskan fitur yang sudah dan belum berfungsi.

## 9. Aturan Persetujuan

AI wajib meminta persetujuan sebelum:

- Menghapus file atau fitur penting.
- Mengganti framework atau database.
- Mengubah autentikasi secara menyeluruh.
- Mengubah struktur database yang sudah digunakan.
- Menambahkan layanan berbayar.
- Melakukan perubahan besar pada desain.
- Mengubah konfigurasi deployment.

## 10. Prinsip Utama

Prioritaskan stabilitas, keamanan, konsistensi, dan kemudahan pemeliharaan.

Jangan mengejar banyaknya kode.

Lebih baik menghasilkan perubahan kecil yang benar, teruji, dan sesuai kebutuhan daripada perubahan besar yang berisiko merusak project.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
