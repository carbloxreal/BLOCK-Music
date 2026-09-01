# BLOCK Music — Base44 Dev Environment

## What this app is
A single static `index.html` page — a music upload/player UI that stores songs as Base64 in `localStorage`. No backend, no build step, no dependencies.

## How it runs here
- Served by `nginx:alpine` via `docker-compose.base44.yml`, bind-mounting the repo root to `/usr/share/nginx/html` (read-only).
- Custom `nginx.base44.conf` runs nginx workers as `root` because the repo directory has `0700` permissions that the default `nginx` worker user cannot traverse (causes 403).
- Web entry point: host port 3000 → container port 80.

## No secrets required
The app is fully client-side; no external credentials are needed.

## Editing
- Changes to `index.html` are served immediately (static files), but there is no live-reload dev server — call `reload_preview` after edits so the preview iframe refreshes.

## Verify it works
```
docker compose -f docker-compose.base44.yml up -d
curl -sf -H "Host: external-preview.example.com" http://localhost:3000/ | head -5
```
