# CEZIK CARE

Premium home-healthcare marketing site and care-request intake foundation.

## Run locally

1. Copy `.env.example` to `.env.local`.
2. Install dependencies with `npm install`.
3. Run `npm run dev`.

The form intentionally returns a configuration error until `SUPABASE_URL` and the server-only `SUPABASE_SERVICE_ROLE_KEY` are present. Apply the SQL migration in `supabase/migrations` to the target Supabase project first. The service-role key must never be prefixed with `NEXT_PUBLIC_`.

## Before launch

- Replace the art-directed Unsplash photography with licensed CEZIK CARE photography or approved campaign footage.
- Set the production canonical URL in `NEXT_PUBLIC_SITE_URL`.
- Add rate limiting / bot protection at the edge for the care request endpoint.
- Configure the Supabase project and restrict administrative access explicitly.

The emergency note deliberately does not present CEZIK CARE as an emergency response provider.
