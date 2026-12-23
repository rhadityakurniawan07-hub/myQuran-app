<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": true` in the root `turbo.json` or `turbo.jsonc` to opt in; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

## Pengambilan Data Tajwid (API qurani.ai)

API publik tajwid dari qurani.ai. **TIDAK memerlukan API Key.**

- **Base URL:** `https://api.qurani.ai/gw/qh`
- **Tajwid per ayat:** `GET /v1/ayah/{reference}/tajweed?tajweedLevel=advanced`
  - Format `{reference}`: `surah:ayah` (contoh: `1:1` atau `2:255`)
- **Tajwid per kata:** `GET /v1/word/tajweed?location={surah}:{ayah}:{posisi}&level=advanced`
  - Contoh `location`: `1:1:3`
- **Penjelasan aturan:** `GET /v1/tajweed/rules/{rule_key}?lang=id`
  - Contoh `rule_key`: `noon_ghunnah`

### Aturan penggunaan

- Gunakan terminal/`curl`, **bukan** fetch browser, untuk menghindari CORS.
  Contoh: `curl.exe -sS --max-time 30 -H "Accept: application/json" "<URL>"`
- Periksa HTTP status. Jika gagal, laporkan error apa adanya dan **jangan mengarang data**.
- Setelah data didapat, jelaskan dalam Bahasa Indonesia: nama hukum, teks/kata Arab, lokasi, dan penjelasan singkat.
- **Catatan PowerShell:** saat loop memanggil endpoint rules, gunakan `${k}` bukan `$k?lang=id`, karena PowerShell salah mem-parsing tanda tanya.
  Contoh: `foreach ($k in @('tarqeeq','laam_shamsiyah')) { curl.exe -sS "https://api.qurani.ai/gw/qh/v1/tajweed/rules/${k}?lang=id" }`
- Jika muncul error 404 dengan pesan seperti `Tajweed rule '=id' not found`, itu tanda variabel terpotong; perbaiki dengan `${k}`.
