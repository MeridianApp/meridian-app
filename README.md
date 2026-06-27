# Meridian App

Vue 3 + Ionic + Capacitor frontend for the Meridian investment tracker.  
See [`../SPEC.md`](../SPEC.md) for the full project specification.

## Requirements

- Node.js 20+
- npm 10+
- Android Studio (for Android builds)

## Bootstrap

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.example .env.local
# Then edit .env.local and set:
#   VITE_API_URL=https://<backend-host>
```

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server (`http://localhost:5173`) |
| `npm run build` | Type-check and build for production (`dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run build:android` | Build and package the Android APK |
| `npm run lint` | Type-check and lint the codebase |
| `npm run test:unit` | Run unit tests with Vitest |
| `npm run test:coverage` | Run unit tests with coverage report |

## Notes

- The app uses `CapacitorHttp` to bypass CORS on native builds — no proxy needed.
- For web dev, the backend must allow `http://localhost:5173` via CORS (already configured in `meridian-api`).
- Run the backend with `symfony serve --no-tls` to avoid TLS redirect issues in the browser.
