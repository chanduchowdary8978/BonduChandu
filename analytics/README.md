# BonduChandu privacy-first analytics

The analytics service is a Cloudflare Worker + D1 database. It does not store IP addresses, names, emails, or full user-agent strings. It stores random anonymous visitor/session IDs, page/event names, referrer host, coarse device type, Cloudflare country code, and timestamps.

## One-time Cloudflare setup

1. Create a Cloudflare account (Workers & Pages free plan).
2. Create a D1 database named `bonduchandu-analytics`.
3. Run `schema.sql` against that database.
4. Copy the database UUID into `worker/wrangler.toml` replacing `REPLACE_WITH_D1_DATABASE_ID`.
5. From `analytics/worker`, run `npx wrangler secret put ADMIN_PASSWORD` and enter a strong unique password.
6. Run `npx wrangler secret put SESSION_SECRET` and enter a long random secret (at least 32 random characters).
7. Deploy with `npx wrangler deploy`.
8. Set the resulting Worker URL as `VITE_ANALYTICS_API_URL` in the GitHub Actions repository variable (Settings → Secrets and variables → Actions → Variables). Do not put passwords or tokens in frontend variables.

## Endpoints

- `GET /health`
- `POST /collect`
- `POST /login`
- `GET /stats?days=7|30|90` (Bearer token required)

## Notes

Unique visitors are approximate anonymous browser identifiers, not verified people. Live visitors, average engagement time, bounce rate and IP-based geolocation are intentionally not claimed by this first version. The dashboard reports only metrics actually collected. A visitor can clear browser storage or use another browser/device and be counted again.
