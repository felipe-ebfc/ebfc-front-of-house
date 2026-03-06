# EBFC AI Platform — Front of House

Brand assets, static CDN layer, and front-of-house configuration for the EBFC AI Platform.

## What This Is

This repo serves as the **branded frontend layer** for the EBFC AI Platform. It sits in front of the [OpenClaw](https://openclaw.ai) AI gateway and applies EBFC's visual identity (navy/gold theme, custom logo, welcome overlay).

```
Browser → nginx proxy → OpenClaw (AI gateway)
               ↑
    (CSS/JS injected from this repo via Vercel CDN)
```

## Live URL

Deployed on Vercel: https://ebfc-front-of-house.vercel.app

## Asset Paths

Once deployed, these assets are available at:

| Asset | URL |
|-------|-----|
| Brand CSS | `/brand/ebfc.css` |
| Brand JS (welcome overlay, title/favicon) | `/brand/ebfc-init.js` |
| Square logo (80px) | `/brand/img/logo-square.png` |
| Horizontal logo | `/brand/img/logo-horizontal.png` |
| Square logo (300px HQ) | `/brand/img/logo-square-300.png` |
| Horizontal logo (600px HQ) | `/brand/img/logo-horizontal-600.png` |
| Health check | `/api/health` |

## Repo Structure

```
ebfc-front-of-house/
├── public/
│   ├── brand/
│   │   ├── ebfc.css          ← Full CSS brand layer (navy/gold theme)
│   │   ├── ebfc-init.js      ← Welcome overlay, title/favicon replacement
│   │   └── img/              ← Logo assets
│   │       ├── logo-square.png
│   │       ├── logo-square-300.png
│   │       ├── logo-horizontal.png
│   │       └── logo-horizontal-600.png
│   └── index.html            ← Platform status/landing page
├── api/
│   └── health.js             ← Health endpoint → { status: "ok" }
├── vercel.json               ← Vercel routing + CORS headers
├── package.json
└── README.md
```

## How It Connects to Docker Containers

The EBFC AI Platform runs a Docker stack (`ebfc-ai-platform`):

```
docker/
└── frontend/
    ├── nginx.conf            ← Nginx reverse proxy config
    ├── nginx-entrypoint.sh   ← Runtime token injection
    └── brand/                ← Local copies (this repo is the canonical source)
```

The nginx container:
1. Proxies all traffic to `openclaw:18789`
2. Uses `sub_filter` to inject `<link rel="stylesheet" href="/brand/ebfc.css">` and `<script src="/brand/ebfc-init.js">` into every HTML response
3. Serves `/brand/` assets locally (from this repo)

### Future CDN Integration

Currently the nginx container serves brand assets locally. The goal is to reference them from Vercel CDN instead:

```nginx
# nginx.conf — future improvement
sub_filter '</head>' '<link rel="stylesheet" href="https://ebfc-front-of-house.vercel.app/brand/ebfc.css"><script src="https://ebfc-front-of-house.vercel.app/brand/ebfc-init.js"></script></head>';
```

This would allow brand updates without redeploying Docker containers.

## Branches

| Branch | Purpose |
|--------|---------|
| `main` | Production (auto-deploys to Vercel) |
| `dev` | Development / staging |

## Local Dev

```bash
npm install
npm run dev          # Vercel dev server
npm run deploy       # Push to production
```

## Deployment

Auto-deploys via Vercel GitHub integration on push to `main`.

Manual deploy:
```bash
vercel --prod
```

## Brand Colors

| Role | Hex | Usage |
|------|-----|-------|
| Navy Blue | `#004AAD` | Primary, borders, user bubbles |
| Gold | `#D4A827` | Accent, buttons, status dot, headings |
| Background | `#0D0D0F` | Page background |
| Card | `#141416` | Card surfaces |
| Text | `#e4e4e7` | Body text |

---

*Maintained by EBFC Engineering. Questions → Felipe.*
