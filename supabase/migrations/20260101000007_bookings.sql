-- =============================================================================
-- Bookings — 30-minute introductory calls booked from /booking
--
-- Written only by the server action (service role) on behalf of an anonymous
-- visitor, and read only by the admin console. Like `leads`, anon and
-- authenticated have no grants and no policies.
-- =============================================================================

begin;

create table public.bookings (
  id                uuid primary key default gen_random_uuid(),
  starts_at         timestamptz not null,
  duration_minutes  smallint not null default 30 check (duration_minutes between 15 and 120),
  name              text not null check (char_length(name) between 1 and 120),
  email             text not null check (char_length(email) between 3 and 200),
  company           text check (company is null or char_length(company) <= 160),
  notes             text check (notes is null or char_length(notes) <= 2000),
  -- The visitor's IANA time zone, so a reply can quote the time they saw.
  timezone          text check (timezone is null or char_length(timezone) <= 64),
  status            text not null default 'confirmed'
                    check (status in ('confirmed', 'cancelled')),
  created_at        timestamptz not null default now()
);

-- One confirmed call per slot. Cancelling a booking frees its slot. This is
-- what makes two visitors racing for the same time safe: the second insert
-- fails with a unique violation instead of double-booking.
create unique index bookings_starts_at_confirmed_uq
  on public.bookings (starts_at)
  where status = 'confirmed';

create index bookings_created_at_idx on public.bookings (created_at desc);

alter table public.bookings enable row level security;
alter table public.bookings force row level security;
revoke all on table public.bookings from public, anon, authenticated;

comment on table public.bookings is
  'Introductory calls booked from the public /booking page. Service-role only.';

commit;
