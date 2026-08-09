# Deployment

## Environments

| Environment | URL |
|---|---|
| Local | `http://localhost:3000` |
| Preview | Netlify Deploy Preview |
| Production | `https://compress.alexjungean.com` |

## Netlify

- Link this repository as a separate Netlify site.
- Build with `npm ci --ignore-scripts && npm run build`.
- Use Node 22 unless the installed Next.js version requires a documented change.
- Configure environment variables in Netlify, never in committed files.
- Verify the Next.js adapter/build behavior against current Netlify documentation.

## Supabase

Not required for the anonymous MVP. Reserve it for future auth, presets, quotas, and API metadata.

Use one Supabase project per product initially. Keep migrations in `supabase/migrations`.
Before applying remote schema changes, inspect the target project, enable RLS, run
advisors, and obtain explicit authorization for the remote change.

## Cloudflare R2

Do not provision a bucket for the MVP unless the implementation plan explicitly activates it.

Not required for the MVP. Reserve it for explicitly disclosed premium PDF/video jobs.

## DNS

Add the `compress` subdomain in Cloudflare only after the
Netlify production site is ready. Follow Netlify's current custom-domain target;
do not guess a CNAME. Verify TLS and canonical redirects after DNS propagation.

## SSH repository

```text
git@github.com:AlexandruJungean/tool-compression.git
```

In a fresh WSL session, unlock the existing passphrase-protected key before Git:

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Do not replace the saved `origin` URL with HTTPS.
