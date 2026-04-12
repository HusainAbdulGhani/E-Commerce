# ShopKu — Platform E-Commerce Full-Stack

Platform e-commerce modern berbasis **Laravel 11** (REST API) + **Next.js 15** (TypeScript), terinspirasi dari Tokopedia/Shopee. Dibangun dengan arsitektur terpisah antara backend dan frontend.

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| Backend | Laravel 11, PHP 8.2+, Laravel Sanctum |
| Database | Supabase (PostgreSQL) |
| Frontend | Next.js 15, TypeScript, Tailwind CSS |
| State Management | Zustand (cart), TanStack Query (server state) |
| HTTP Client | Axios |
| Testing | PHPUnit (backend), Vitest (frontend) |

---

## Fitur Utama

**Untuk Customer**
- Browse & search produk dengan filter kategori
- Halaman detail produk dengan info stok
- Keranjang belanja persisten (localStorage)
- Checkout & riwayat order
- Wishlist, voucher, dan halaman akun

**Untuk Admin**
- Dashboard manajemen produk & kategori
- Manajemen order & update status pengiriman
- Analytics, promosi, dan pengaturan toko

**Lainnya**
- Autentikasi JWT via Laravel Sanctum
- Role-based access control (admin / customer / seller)
- Halaman pulsa, top-up koin, food, live shopping

---

## Struktur Project

```
E-Commerce/
├── laravel-api/        # Backend Laravel 11 REST API
└── nextjs-frontend/    # Frontend Next.js 15 TypeScript
```

---

## Cara Menjalankan

### Prerequisites
- PHP 8.2+, Composer
- Node.js 18+, npm
- Akun Supabase (PostgreSQL)

### 1. Backend (Laravel)

```bash
cd laravel-api
composer install
cp .env.example .env
```

Isi `.env` dengan konfigurasi Supabase:

```env
DB_CONNECTION=pgsql
DB_HOST=db.xxxx.supabase.co
DB_PORT=5432
DB_DATABASE=postgres
DB_USERNAME=postgres
DB_PASSWORD=your-password

FRONTEND_URL=http://localhost:3000
```

```bash
php artisan key:generate
php artisan migrate
php artisan serve
```

API berjalan di `http://localhost:8000`

### 2. Frontend (Next.js)

```bash
cd nextjs-frontend
npm install
cp .env.local.example .env.local   # atau buat manual
```

Isi `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

```bash
npm run dev
```

Frontend berjalan di `http://localhost:3000`

---

## API Endpoints

| Method | Endpoint | Auth | Deskripsi |
|---|---|---|---|
| POST | `/api/auth/register` | — | Registrasi user |
| POST | `/api/auth/login` | — | Login |
| POST | `/api/auth/logout` | ✓ | Logout |
| GET | `/api/products` | — | Daftar produk (paginated) |
| GET | `/api/products/{id}` | — | Detail produk |
| GET | `/api/categories` | — | Semua kategori |
| POST | `/api/orders` | ✓ | Buat order |
| GET | `/api/orders` | ✓ | Riwayat order user |
| GET | `/api/admin/orders` | Admin | Semua order |
| POST | `/api/admin/products` | Admin | Tambah produk |
| PUT | `/api/admin/products/{id}` | Admin | Update produk |
| DELETE | `/api/admin/products/{id}` | Admin | Hapus produk |

---

## Menjalankan Tests

```bash
# Backend
cd laravel-api
php artisan test

# Frontend
cd nextjs-frontend
npm test
```

---

## Environment Variables

**Laravel (`laravel-api/.env`)**

| Key | Keterangan |
|---|---|
| `DB_CONNECTION` | `pgsql` |
| `DB_HOST` | Host Supabase |
| `DB_PASSWORD` | Password Supabase |
| `FRONTEND_URL` | URL frontend untuk CORS |

**Next.js (`nextjs-frontend/.env.local`)**

| Key | Keterangan |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL Laravel API |

---

## Developer

**Husain Abdul Ghani**
- GitHub: [@HusainAbdulGhani](https://github.com/HusainAbdulGhani)
- LinkedIn: [Husain Abdul Ghani](https://linkedin.com/in/husain-abdul-ghani)
