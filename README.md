# Ledger Web (Next.js + TypeScript)

Skeleton to build a web version of your TUI for the Rust Ledger project.

## What you get

- **Next.js 15 / App Router / React Server Components**
- **TypeScript**, strict config
- **Tailwind CSS** with a minimal dark theme
- Simple pages: **/ (dashboard)**, **/chain**, **/mempool**, **/mine**
- Typed helpers in `lib/api.ts` that call your Rust backend (Axum) at `BACKEND_URL`
- Example Next Route Handler proxy at `app/api/tip/route.ts` (optional pattern)

## Quick start

```bash
pnpm install    # or npm/yarn
cp .env.example .env
pnpm dev        # http://localhost:3000
```

Set `BACKEND_URL` to your Rust node (defaults to `http://localhost:8080`).

## Wiring to your endpoints

This assumes your node exposes endpoints such as:

- `GET /chain/tip -> { index: number, hash: string }`
- `GET /chain/blocks?limit=50 -> Block[]`
- `GET /mempool -> Transaction[]`
- `POST /mine { target: number } -> { accepted: true } | details`

Adjust `types/*` and `lib/api.ts` to match your exact JSON.

## Next steps

- Replace the simple components with richer UI (sorting/pagination, block details, Tx drill-down)
- Add forms for submitting transactions to `POST /tx`
- Consider moving all backend calls through `/app/api/*` if you need auth/cookies/CSRF, etc.
- Add e2e tests (Playwright) and unit tests (Vitest) as you grow
- Add Dockerfile and CI once ready
