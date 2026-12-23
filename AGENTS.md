<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": true` in the root `turbo.json` or `turbo.jsonc` to opt in; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

## Pengambilan Data Tajwid (Quran.com API v4 / Quran Foundation)

API publik tajwid dari Quran Foundation. **TIDAK memerlukan API Key** untuk endpoint publik `api.quran.com/api/v4`.

- **Tajwid per ayat:** `GET https://api.quran.com/api/v4/verses/by_key/{surah}:{ayah}?fields=text_uthmani_tajweed`
  - Contoh: `https://api.quran.com/api/v4/verses/by_key/78:1?fields=text_uthmani_tajweed`
- **Fallback per chapter** (bila field `text_uthmani_tajweed` tidak tersedia): `GET https://api.quran.com/api/v4/quran/verses/uthmani_tajweed?chapter_number={surah}`
  - Lalu filter ayat sesuai `verse_key`.
- **Proxy internal aplikasi:** `GET /api/tajwid/ayah/{surah}:{ayah}` di `apps/web` (cache 24 jam, menghindari CORS).
- **Kredensial opsional (jangan hardcode):** route proxy membaca env `QURAN_API_BASE_URL` dan `QURAN_API_TOKEN` bila diisi.

### Format respons & rendering

- `text_uthmani_tajweed` berisi teks Arab dengan tag `<tajweed class=...>` (class sering tanpa tanda kutip).
- Wajib sanitasi sebelum render: hanya `<tajweed class="...">` dan `<span class="end">` yang diizinkan (lihat `sanitizeTajweedHtml` di `apps/web/lib/tajwid.ts`).
- Kamus class → nama & penjelasan Bahasa Indonesia ada di `TAJWID_DICTIONARY` (`apps/web/lib/tajwid.ts`).

### Aturan penggunaan

- Gunakan terminal/`curl`, **bukan** fetch browser, untuk menghindari CORS.
  Contoh: `curl.exe -sS --max-time 30 -H "Accept: application/json" "<URL>"`
- Periksa HTTP status. Jika gagal, laporkan error apa adanya dan **jangan mengarang data**.
- Setelah data didapat, jelaskan dalam Bahasa Indonesia: nama hukum, teks/kata Arab, lokasi, dan penjelasan singkat.
- **Catatan PowerShell:** saat loop memanggil URL dengan query string, gunakan `${k}` bukan `$k?...`, karena PowerShell salah mem-parsing tanda tanya.
