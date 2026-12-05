# Task 20 — Monorepo Root Build & CI

- **Tanggal:** 2026-12-05
- **Fase:** 4 — CI

## Tujuan

Jalankan build seluruh monorepo dari root (`turbo build`) dan verifikasi type-check serta lint.

## Langkah

- [ ] `bun run build` di root (`turbo build`)
- [ ] `turbo run check-types`
- [ ] `turbo run lint` (per package)

## Output

Semua package (api, web, packages/*) build lolos, type-check clean, lint tanpa warning.
