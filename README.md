# CI/CD Flow

Small Express + TypeScript app for practicing GitHub Actions CI.

**Node 22+**

```bash
npm ci
npm run dev      # http://localhost:3000
npm run verify   # typecheck, test, build
```

Optional env: `PORT` (default `3000`), `APP_VERSION` (default `development`). See `.env.example`.

- `GET /` — simple HTML page  
- `GET /api/health` — JSON health payload  
- Anything else — `404` JSON  

**GitHub:** push or open a PR to `main`, then check **Actions** → **CI** (`npm ci`, typecheck, test, build, smoke test on `dist/`).