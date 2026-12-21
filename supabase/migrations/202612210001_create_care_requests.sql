-- Public visitors never receive table privileges. Requests are inserted only by the server route.
create extension if not exists pgcrypto;

create table if not exists public.care_requests (
  id uuid primary key default gen_random_uuid(),
  reference_number text not null default ('CC-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  full_name text not null check (char_length(full_name) between 2 and 120),
  phone text not null check (char_length(phone) between 5 and 40),
  email text check (email is null or char_length(email) <= 254),
  state text not null check (char_length(state) <= 80),
  city text not null check (char_length(city) between 2 and 100),
  care_type text not null check (char_length(care_type) <= 100),
  preferred_contact_method text not null check (char_length(preferred_contact_method) <= 40),
  preferred_timeframe text not null check (char_length(preferred_timeframe) between 2 and 160),
  enquiry text check (enquiry is null or char_length(enquiry) <= 1500),
  consent_at timestamptz not null,
  status text not null default 'new' check (status in ('new', 'reviewing', 'contacted', 'closed')),
  created_at timestamptz not null default now(),
  unique(reference_number)
);
create index if not exists care_requests_created_at_idx on public.care_requests (created_at desc);
create index if not exists care_requests_status_idx on public.care_requests (status);
alter table public.care_requests enable row level security;
-- No public SELECT/INSERT policies: use the service role from a protected server-only endpoint.
revoke all on public.care_requests from anon, authenticated;
