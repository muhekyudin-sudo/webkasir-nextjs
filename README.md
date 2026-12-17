# Saku Kasir

Aplikasi Point of Sale (POS) berbasis Next.js untuk mengelola penjualan, produk, persediaan, dan laporan toko.

## Fitur

- Login dengan email dan kata sandi melalui Supabase Auth.
- Dashboard dengan ringkasan penjualan, transaksi terbaru, grafik penjualan tujuh hari, dan produk terlaris.
- Halaman kasir dengan keranjang, diskon transaksi, dan metode pembayaran tunai, transfer, atau QRIS.
- Pengelolaan katalog produk dan penyesuaian stok dengan alasan.
- Riwayat transaksi dan laporan penjualan.
- Owner dan admin dapat memilih serta menghapus transaksi dari riwayat. Penghapusan memengaruhi angka dashboard dan laporan, tetapi tidak menghapus catatan perubahan stok atau mengembalikan stok.
- Tautan bantuan ke WhatsApp pada sidebar.

## Hak akses

| Halaman/fitur | Owner | Admin | Kasir |
| --- | :---: | :---: | :---: |
| Dashboard | Ya | Ya | Ya |
| Kasir | Ya | Ya | Ya |
| Katalog produk | Kelola | Kelola | Lihat |
| Persediaan | Ya | Ya | Tidak |
| Riwayat transaksi | Lihat dan hapus | Lihat dan hapus | Lihat |
| Laporan | Ya | Ya | Tidak |

Role diambil dari `app_metadata.role` pada klaim Supabase Auth. Nilai yang didukung: `owner`, `admin`, dan `cashier`.

## Teknologi

- Next.js 16 dengan App Router
- React 19 dan TypeScript
- Supabase Auth
- CSS

## Persiapan

- Node.js 20.9 atau lebih baru
- npm
- Proyek Supabase dengan Supabase Auth diaktifkan

Pasang dependency:

```bash
npm install
```

Buat file `.env.local` di root proyek dan isi konfigurasi Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

Jangan masukkan nilai rahasia ke Git. Khususnya, `SUPABASE_SERVICE_ROLE_KEY` bersifat rahasia dan tidak boleh digunakan di browser atau dimasukkan ke source code.

Buat akun pengguna di Supabase Auth, lalu tetapkan role menggunakan skrip administrator. Tambahkan `SUPABASE_SERVICE_ROLE_KEY` secara lokal ke `.env.local`, kemudian jalankan:

```powershell
node --env-file=.env.local .\scripts\set-role.mjs email@example.com owner
```

Ganti email dan `owner` sesuai akun serta role yang diinginkan (`owner`, `admin`, atau `cashier`). Skrip ini menggunakan service role key; jangan bagikan atau commit file environment.

## Menjalankan aplikasi

Jalankan server pengembangan:

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000), lalu masuk menggunakan akun Supabase yang sudah memiliki role.

Perintah lain:

```bash
npm run lint
npm run build
npm run start
```

## Penyimpanan data dan batasan

Supabase saat ini digunakan untuk autentikasi dan verifikasi role. Data produk, transaksi, serta catatan perubahan stok masih berupa data demo yang disimpan di `localStorage` browser, bukan database bersama. Isi keranjang hanya disimpan sementara di memori halaman.

Akibatnya:

- Data hanya tersedia pada profil browser/perangkat tempat data dibuat. Tab lain pada origin yang sama akan mengikuti perubahan, tetapi browser atau perangkat lain tidak tersinkron.
- Menghapus transaksi bersifat permanen pada penyimpanan browser tersebut. Ringkasan dan grafik yang dihitung dari transaksi tersimpan akan diperbarui, tetapi catatan pergerakan stok tetap ada dan stok tidak dikembalikan.
- Data contoh awal dan data demo bukan catatan penjualan produksi.
- Proteksi role pada halaman tidak menggantikan authorization untuk operasi database. Jangan gunakan penyimpanan demo ini sebagai sumber data produksi atau data keuangan resmi.

Penyimpanan server-side, database transaksi bersama, sinkronisasi antarperangkat, dan integrasi Google Sheets belum diimplementasikan.
