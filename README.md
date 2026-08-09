# Jokes4Bapak Frontend

Aplikasi web frontend untuk membaca, menjelajahi, dan menyimpan koleksi jokes "bapak-bapak" berbahasa Indonesia, dibangun dengan **React**, **TypeScript**, **Vite**, dan **Material UI**. Terhubung ke REST API [Jokes4Bapak Backend](https://github.com/AbiPasundan/jokes4bapak-backend).

---

## Fitur Utama

- **Random Jokes Generator** — Ambil jokes bapak-bapak secara acak langsung dari halaman utama, lengkap dengan aksi salin ke clipboard, bagikan (Web Share API dengan fallback clipboard), dan simpan ke favorit.
- **Trending Jokes** — Jelajahi jokes terpopuler berdasarkan rentang waktu (`Semua Waktu`, `Hari Ini`, `Minggu Ini`, `Bulan Ini`) beserta skor dan format waktu relatif berbahasa Indonesia.
- **Kategori & Detail Kategori** — Daftar kategori dinamis dari backend (ikon, warna, deskripsi, dan jumlah jokes) lengkap dengan halaman detail, navigasi kategori lainnya, pengurutan, dan tombol muat lebih banyak.
- **Favorit Tersinkron** — Simpan jokes favorit di `localStorage` dengan sinkronisasi otomatis antar komponen dan tab browser.
- **Mode Terang & Gelap (Light / Dark Mode)** — Mengikuti preferensi tema sistem secara default dan menyimpan pilihan pengguna secara lokal.
- **Responsif & Interaktif** — Dilengkapi navigasi atas untuk desktop, bottom navigation untuk mobile, animasi transisi dengan Framer Motion, dan notifikasi toast menggunakan Sonner.

---

## Tech Stack

| Komponen | Teknologi |
| :--- | :--- |
| Framework & Bahasa | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| Build Tool | [Vite 8](https://vite.dev/) |
| UI Library & Styling | [Material UI (MUI v9)](https://mui.com/) + Emotion + `@fontsource/roboto` |
| Routing | [React Router v7](https://reactrouter.com/) |
| Server State & Caching | [TanStack React Query v5](https://tanstack.com/query) + Devtools |
| HTTP Client | [Axios](https://axios-http.com/) |
| Animasi | [Framer Motion](https://www.framer.com/motion/) |
| Notifikasi | [Sonner](https://sonner.emilkowal.ski/) |
| Formatting Tanggal | [date-fns](https://date-fns.org/) (lokal `id`) |
| Linting | [ESLint 10](https://eslint.org/) + `typescript-eslint` |

---

## Struktur Proyek

```text
.
├── public/
├── src/
│   ├── animations/             # Preset animasi Framer Motion
│   ├── app/
│   │   ├── providers/          # QueryProvider, ThemeModeProvider, AppThemeProvider
│   │   └── router/             # Definisi rute React Router
│   ├── components/
│   │   ├── jokes/              # JokeCard & JokeActions
│   │   ├── layout/             # AppLayout, Navbar, MobileBottomNav, PageContainer
│   │   └── ui/                 # CategoryCard, TrendingCard, EmptyState, ThemeToggle, dll.
│   ├── constants/              # API_BASE_URL, ROUTES, STORAGE_KEYS
│   ├── hooks/                  # Custom hooks React Query & favorit
│   ├── pages/
│   │   ├── Home/               # Halaman utama random jokes
│   │   ├── Trending/           # Halaman trending jokes
│   │   ├── Categories/         # Daftar semua kategori
│   │   ├── CategoryDetail/     # Daftar jokes berdasarkan kategori
│   │   ├── Favorites/          # Daftar jokes favorit lokal
│   │   └── NotFound/           # Halaman 404
│   ├── services/api/           # Axios client & modul API (jokes, categories, trending)
│   ├── store/                  # Helper penyimpanan localStorage favorit
│   ├── theme/                  # Konfigurasi token desain MUI (light & dark)
│   ├── types/                  # Definisi interface TypeScript
│   ├── utils/                  # Utilitas bersama (shareJoke)
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Prasyarat

- **Node.js** (disarankan versi LTS terbaru) & **npm**
- Instance **[Jokes4Bapak Backend](https://github.com/AbiPasundan/jokes4bapak-backend)** yang sedang berjalan (default di `http://localhost:3003/api`)

---

## Memulai (Getting Started)

### 1. Clone Repository

```bash
git clone https://github.com/AbiPasundan/jokes4bapak.git
cd jokes4bapak
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Konfigurasi Environment

Salin file contoh environment lalu sesuaikan URL API backend jika berbeda:

```bash
cp .env.example .env
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Secara default (sesuai `vite.config.ts`), aplikasi berjalan di:

```text
http://localhost:3001
```

---

## Konfigurasi Environment

| Variabel | Wajib | Default | Keterangan |
| :--- | :---: | :--- | :--- |
| `VITE_API_URL` | Tidak | `http://localhost:3003/api` | Base URL REST API backend Jokes4Bapak |

---

## Skrip NPM

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Vite dengan HMR di port `3001` |
| `npm run build` | Menjalankan type-check TypeScript (`tsc -b`) dan build produksi ke folder `dist/` |
| `npm run preview` | Menjalankan preview lokal dari hasil build produksi |
| `npm run lint` | Menjalankan pemeriksaan kode dengan ESLint |

---

## Rute & Integrasi API

### Rute Halaman

| Path | Halaman | Deskripsi |
| :--- | :--- | :--- |
| `/` | `Home` | Generator random jokes |
| `/trending` | `Trending` | Daftar jokes populer berdasarkan periode waktu |
| `/categories` | `Categories` | Daftar seluruh kategori jokes |
| `/categories/:categoryId` | `CategoryDetail` | Daftar jokes dalam kategori tertentu |
| `/favorites` | `Favorites` | Daftar jokes favorit yang tersimpan di browser |
| `*` | `NotFound` | Halaman fallback 404 |

### Endpoint Backend yang Digunakan

Semua request dikirim melalui Axios client (`src/services/api/client.ts`) dengan timeout `10s` dan base URL `VITE_API_URL`:

| Method | Endpoint | Digunakan Oleh |
| :--- | :--- | :--- |
| `GET` | `/jokes/random` | `useRandomJoke` (Halaman `Home`) |
| `GET` | `/categories` | `useCategoriesJokesApi` (Halaman `Categories` & `CategoryDetail`) |
| `GET` | `/jokes/categories/:id` | `useJokesByCategory` (Halaman `CategoryDetail`) |
| `GET` | `/trending?type=<type>` | `useTrendingJokes` (`all`, `daily`, `weekly`, `monthly`) |

---

## Penyimpanan Lokal (`localStorage`)

| Key | Fungsi |
| :--- | :--- |
| `jokesbapak2_favorites` | Menyimpan daftar jokes favorit pengguna dalam format JSON |
| `jokesbapak2_theme` | Menyimpan preferensi mode tema (`light` atau `dark`) |
