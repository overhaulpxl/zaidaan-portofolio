-- Visitors may read only the public settings row. The settings history and the
-- review rate-limit log stay private; the site's server uses the service role,
-- which is not affected by these policies.
begin;

alter table public.site_settings enable row level security;

do $$
declare p record;
begin
  for p in select policyname from pg_policies where schemaname = 'public' and tablename = 'site_settings' loop
    execute format('drop policy %I on public.site_settings', p.policyname);
  end loop;
end $$;

create policy "Public can read general settings"
  on public.site_settings for select
  to anon, authenticated
  using (key = 'general');

commit;
