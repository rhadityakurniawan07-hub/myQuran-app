# Product Requirements Document (PRD)
# myQuran-app

## 1. Overview & Tujuan

Aplikasi web platform untuk membaca Al-Qur'an yang mengedepankan pengalaman membaca yang bersih, modern, dan minim distraksi. Aplikasi ini menyediakan:

- Pencarian surah
- Kustomisasi tampilan bacaan (font, terjemahan, transliterasi)
- Pemutar audio murottal yang persisten (global)
- Tema gelap (dark mode) default dengan opsi terang
- Antarmuka yang responsif (desktop & mobile)

---

## 2. Desain Sistem & Tema

| Aspek | Spesifikasi |
|-------|-------------|
| **Tema Default** | Dark Mode (gelap) |
| **Opsi Tema** | Light Mode (terang) |
| **Background** | Dark Grey / Black |
| **Warna Aksen & Tombol Utama** | Hijau Tosca / Emerald (`#20b27e` atau mirip) |
| **Teks Utama** | Putih |
| **Teks Sekunder** | Abu-abu |
| **Border Radius** | `rounded-lg` / `rounded-xl` (besar, modern) |
| **Font UI** | Sans-serif modern |
| **Font Arab** | Khusus Al-Qur'an (Uthmanic atau KFGQPC) |
| **Ikon** | Lucide React |

## 3. Spesifikasi Halaman & Fitur

### 3.1 Global Header (Navigasi Atas)

Tersedia di seluruh halaman.

- **Logo:** Ikon buku hijau + nama aplikasi
- **Tombol Tengah:**
  - *Pilih Surah* — Aktif, background hijau
  - *Niyyah* — Tidak aktif
- **Tombol Kanan:**
  - *Mode Terang* — Ikon matahari + teks, berfungsi toggle tema terang/gelap

---

### 3.2 Halaman Utama (Dashboard / Daftar Surah)

Berdasarkan Gambar 1.

**Hero Section (Kartu Sambutan):**

- Teks sapaan: "Assalamu'alaikum"
- Info statistik kecil: Ikon api + "7 Hari Tersisa", "114 Surah • 30 Juz"
- Kutipan ayat: *"Dan Kami turunkan dari Al-Qur'an suatu yang menjadi penawar dan rahmat bagi orang-orang yang beriman."* — QS. Al-Insan: 82
  - Catatan: Teks di gambar menyebut Al-Insan:82, namun isi terjemahan adalah Ar-Rahman. UI harus mengikuti teks gambar.

**Card Terakhir Dibaca (Kanan):**

- Tombol hijau dengan teks "Terakhir Dibaca", "Al-Fatihah • Ayat 1", dan ikon panah kanan.

**Surah Pilihan (Quick Links):**

- Deretan tombol pill kecil: Al-Kahfi, Yasin, Ar-Rahman, Al-Waqi'ah, Al-Mulk.

**Search & Filter Bar:**

- Kolom input pencarian dengan ikon kaca pembesar
- Placeholder: "Cari nama surah, nomor, atau arti..."
- Dropdown urutan di kanan: "Urutkan: Nomor (1-114)"

**Kategori / Tab Filter:**

- Semua (114) — Aktif, background hijau
- Makkiyah
- Madaniyah
- Surah Pendek (120 Ayat)
- Favorit (3)

**Grid Daftar Surah (3 Kolom):**

Setiap kartu surah memiliki elemen berikut:

- **Kiri atas:** Nomor Surah (contoh: 1)
- **Kanan atas:** Ikon Hati (Favorite/Love)
- **Kiri bawah:** Nama Surah Latin (contoh: Al-Fatihah), Arti (contoh: Pembukaan)
- **Kanan bawah:** Nama Surah Arab (contoh: الفاتحة)
- **Footer Kartu:** Jenis Wahyu (Makkiyah/Madaniyah) & Jumlah Ayat (contoh: 7 Ayat)

Catatan Layout: Grid menampilkan 3 kolom. Terlihat surah dari nomor 1 hingga 15 (dan sebagian 16, 17, 18 di bawah).

---

### 3.3 Halaman Baca Surah (Reading View)

Berdasarkan Gambar 2.

**Top Control Bar (Di bawah Header):**

- Tombol Kembali: ← Daftar Surah
- Dropdown Pemutar Audio: Qari: Misyari Rasyid
- Pengatur Ukuran Teks: A-, A, A+
- Toggle/Tombol: Latin: Aktif, Terjemah: Aktif, Mode Fokus

**Surah Info Card (Header Surah):**

- Badge: "Makkiyah • 7 Ayat"
- Teks Arab besar: (الفاتحة)
- Nama Latin & Nomor: 1. Al-Fatihah
- Arti: Pembukaan
- Tombol Utama: Putar Murottal Surah (dengan ikon play)

**Ayah Card (Daftar Ayat):**

Setiap ayat dibungkus dalam kartu terpisah dengan background abu-abu gelap.

- **Header Ayah:** Nomor Ayat (contoh: 1:1) di kiri. Di kanan terdapat tombol: Tafsir, Catatan, dan Ikon Bookmark/Play (ikon kotak hijau)
- **Konten Ayah:**
  - Teks Arab — Rata kanan, font besar
  - Teks Latin/Transliterasi — Miring, rata kiri, warna agak pudar
  - Teks Terjemahan — Rata kiri, bahasa Indonesia

---

### 3.4 Global Audio Player (Floating Mini Player)

Muncul di bagian bawah tengah pada kedua halaman (desktop dan mobile).

Elemen:

- Ikon Logo (kiri)
- Info Lagu: "Al-Fatihah • Ayat 1" (teks tebal), "Misyari Rasyid" (teks kecil)
- Tombol X (Close player)
- Ikon Hati (Favorite)
- Ikon Play/Pause / Next/Prev (tergantung state, di gambar terlihat ikon tutup dan hati)

Catatan Mobile: Floating player menempel di atas navigasi bawah saat di mobile.

---

## 4. User Flow

1. **Membuka Web:** Pengguna langsung diarahkan ke Dashboard (Gambar 1). Header menunjukkan tema gelap.
2. **Mencari Surah:** Pengguna dapat scroll di grid, menggunakan search bar, atau menekan surah pilihan.
3. **Memilih Surah:** Pengguna mengklik card "Al-Fatihah" di grid.
4. **Membaca:** Layar berpindah ke Reading View (Gambar 2).
5. **Kustomisasi:** Pengguna dapat memperbesar font (A+) atau mematikan terjemahan.
6. **Memutar Audio:** Pengguna mengklik "Putar Murottal Surah" atau ikon play di ayat tertentu. Mini player muncul di bawah.

---

## 5. Spesifikasi Teknis & Non-Fungsional

### 5.1 State Management

- **"Terakhir dibaca":** Disimpan di local storage (bisa sinkronisasi ke database user jika ada auth)
- **Audio player:** Global (berjalan di background meski user pindah halaman)
- **Toggle tema (Light/Dark mode):** Disimpan di local storage / state global

### 5.2 API & Data

- Membutuhkan API Al-Qur'an untuk fetch data: surah, ayat, terjemahan (Kemenag), dan audio (Misyari Rasyid)

### 5.3 Responsivitas

- **Desain di gambar:** Versi Desktop
- **Mobile:** Grid 3 kolom harus berubah menjadi 1 atau 2 kolom (stacking)
- **Floating player:** Harus menempel di atas navigasi bawah saat di mobile

### 5.4 Design System

- **Border Radius:** `rounded-lg` / `rounded-xl` untuk card dan tombol
- **Warna Aksen:** Hijau (`#20b27e` atau mirip) untuk tombol utama, status aktif, highlight
- **Font:** Sans-serif modern untuk UI; font khusus Arab (Uthmanic/KFGQPC) untuk teks Al-Qur'an

---

## 6. Stack yang Direkomendasikan

Monorepo Turborepo sudah tersedia di root. Struktur berikut diimplementasikan:

### 6.1 Frontend (apps/web)

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** `@repo/ui` (berbasis shadcn/ui, sudah ada di packages/ui)
- **State Management:** Zustand + localStorage
- **Audio:** HTML5 Audio
- **Arab Font:** Amiri / Scheherazade New (self-hosted atau Google Fonts)
- **Icons:** Lucide React
- **Deployment:** Vercel / Netlify

### 6.2 Backend (apps/api)

- **Framework:** NestJS (TypeScript)
- **Runtime:** Node.js / Bun
- **Database:** PostgreSQL (via Prisma ORM — Supabase / Neon / lokal)
- **Auth:** opsional untuk MVP (cukup localStorage untuk state "terakhir dibaca")
- **Cache:** Redis (opsional)
- **API Eksternal:** Al-Quran Cloud API / API Kemenag / Al-Quran.id API

### 6.3 Package Shared

- `packages/ui` — Shared UI components (button, card, code)
- `packages/eslint-config` — Shared ESLint config
- `packages/typescript-config` — Shared TypeScript config

### 6.4 DevOps & Tooling

- Package Manager: Bun
- Monorepo: Turborepo
- Lint: ESLint + `@repo/eslint-config`
- Format: Prettier
- Type Check: `turbo run check-types`
- CI/CD: GitHub Actions

---

## 7. Struktur Folder (Monorepo)

```
myQuran-app/
├── packages/
│   ├── ui/                   # Shared UI components (@repo/ui)
│   │   └── src/
│   │       ├── code.tsx
│   │       ├── card.tsx
│   │       └── button.tsx
│   ├── eslint-config/        # Shared ESLint config
│   └── typescript-config/    # Shared TS config
├── apps/
│   ├── web/                  # Frontend Next.js 14 (App Router)
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── next.config.js
│   │   ├── postcss.config.js
│   │   ├── tailwind.config.ts
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── globals.css
│   │   │   ├── page.tsx
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   └── surah/
│   │   │       └── [id]/
│   │   │           └── page.tsx
│   │   ├── components/
│   │   │   └── layout/
│   │   │       └── global-header.tsx
│   │   ├── lib/
│   │   │   └── quran-api.ts
│   │   └── store/
│   │       └── use-audio-store.ts
│   └── api/                  # Backend NestJS
│       ├── package.json
│       ├── tsconfig.json
│       ├── prisma/
│       │   └── schema.prisma
│       └── src/
│           ├── main.ts
│           ├── app.module.ts
│           ├── modules/
│           │   ├── surahs/
│           │   │   ├── surahs.controller.ts
│           │   │   ├── surahs.module.ts
│           │   │   └── surahs.service.ts
│           │   └── ayahs/
│           │       ├── ayahs.controller.ts
│           │       ├── ayahs.module.ts
│           │       └── ayahs.service.ts
│           ├── audio/        # (kosong, siap untuk implementasi audio)
│           ├── users/        # (kosong, siap untuk implementasi user)
│           └── common/       # (kosong, siap untuk reusable code)
├── PRD.md
├── turbo.json
├── package.json
└── bun.lock
```

**Penjelasan struktur:**
- `apps/web/` = frontend Next.js 14 (App Router) — `app/`, `components/`, `lib/`, `store/`.
- `apps/api/` = backend NestJS — `src/`, `prisma/`, modul `surahs` & `ayahs`.
- `apps/web/` **tidak** berisi folder `api/`; backend terpisah di `apps/api/`.
- `packages/ui`, `packages/eslint-config`, `packages/typescript-config` = shared packages.
- `turbo.json` dan `package.json` root mencakup workspaces `apps/*`, `packages/*`.

---

## 8. Kriteria Penerimaan (MVP)

- [ ] Dashboard menampilkan grid 114 surah dengan filter kategori dan pencarian
- [ ] Klik surah membuka halaman baca dengan teks Arab, Latin, dan terjemahan
- [ ] Tombol Putar Murottal memutar audio surah penuh
- [ ] Floating mini player muncul di bawah layar dan persists antar halaman
- [ ] Toggle Light/Dark mode bekerja
- [ ] Pengaturan ukuran teks (A-, A, A+) berfungsi
- [ ] Responsif di mobile (grid 1–2 kolom, player di atas nav bawah)
- [ ] "Terakhir dibaca" tersimpan di localStorage
- [ ] Dark mode default dengan aksen hijau (#20b27e)

---

## 9. Endpoint API (Backend NestJS)

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/api/surahs` | Daftar semua surah |
| `GET` | `/api/surahs/:id` | Detail surah beserta ayat |
| `GET` | `/api/surahs/:id/audio` | Info audio murottal (Qori, URL audio) |
| `POST` | `/api/users/me/last-read` | Simpan surah terakhir dibaca user |
| `GET` | `/api/users/me/favorites` | Ambil daftar favorit user |

*Catatan: Favorit dan audio info perlu implementasi lebih lanjut.*

---
