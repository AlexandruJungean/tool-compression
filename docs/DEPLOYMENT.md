# Deployment

## Environments

| Env | URL | Notes |
|---|---|---|
| Local | `http://localhost:3000` | WSL `~/projects/tools-compression` |
| Preview | Netlify Deploy Preview | Per PR |
| Production | `https://compress.alexjungean.com` | Cloudflare DNS CNAME → Netlify |

## DNS (Cloudflare)

1. Add CNAME `compress` → Netlify site hostname
2. Enable proxied/orange-cloud only if you accept Cloudflare SSL mode compatible with Netlify
3. Alternative: Cloudflare DNS-only (grey cloud) + Netlify TLS

## Netlify

- Build command: `npm ci --ignore-scripts && npm run build`
- Node 22
- Configure env vars from `.env.example`
- Attach custom domain `compress.alexjungean.com`

## Supabase

- One project per tool initially (avoid premature shared multi-tenant platform)
- Enable Email + Google auth only when premium/account features start
- RLS on from day one for any user-owned rows

## Cloudflare R2

- Create bucket per environment (`tools-compression-dev`, `tools-compression-prod`)
- Private by default; public only for intentionally public assets
- Lifecycle rules to expire temporary objects (recommended: 24h for transient converts)

## Git

Remote must remain SSH:

```bash
git remote -v
# origin  git@github.com:AlexandruJungean/tools-compression.git
```

If SSH agent lacks the key in a fresh WSL session:

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```
