-- Close the tables Supabase flags as "Table publicly accessible"
-- (rls_disabled_in_public) and "Sensitive data publicly accessible"
-- (sensitive_columns_exposed).
--
-- Why this is safe for the site: northstar never uses Supabase's Data API
-- (no supabase-js, no anon or service key anywhere in the code). Every read
-- and write goes through Prisma on the server, over DATABASE_URL, as the
-- database owner role. Table owners and roles with BYPASSRLS are not affected
-- by row level security, so Prisma keeps working exactly as before.
--
-- What it blocks: the auto-generated REST/GraphQL API that Supabase exposes
-- for every table in the public schema. With RLS on and no policies, the
-- `anon` and `authenticated` roles see zero rows and cannot insert, update or
-- delete. That is the hole the advisor emails are about (users.password_hash,
-- sessions.token, password_reset_tokens.token were all reachable).
--
-- No policies are added on purpose: nothing outside Prisma should touch
-- these tables. FORCE ROW LEVEL SECURITY is NOT used, because that would
-- apply RLS to the owner too and break Prisma.
--
-- Before applying, confirm the Prisma role is unaffected (run in SQL Editor):
--   select tablename, tableowner from pg_tables where schemaname = 'public';
--   select rolname, rolbypassrls from pg_roles
--    where rolname in ('postgres', 'prisma');
-- The user in DATABASE_URL (postgres.<project-ref> means `postgres`) must be
-- the owner of the tables or have rolbypassrls = true.
--
-- Apply: paste this file into Supabase SQL Editor and run it. It is safe to
-- run more than once.
--
-- Undo (if anything breaks), run in SQL Editor:
--   do $$ declare t record; begin
--     for t in select tablename from pg_tables where schemaname = 'public' loop
--       execute format('alter table public.%I disable row level security', t.tablename);
--     end loop;
--   end $$;

do $$
declare
  t record;
begin
  -- Covers every table in public, including ones created outside these
  -- migrations by `prisma db push` and Prisma's own _prisma_migrations.
  for t in
    select tablename
    from pg_tables
    where schemaname = 'public'
      and rowsecurity = false
  loop
    execute format('alter table public.%I enable row level security', t.tablename);
    raise notice 'RLS enabled on public.%', t.tablename;
  end loop;
end
$$;

-- Check afterwards: every row should show rowsecurity = true.
--   select tablename, rowsecurity from pg_tables where schemaname = 'public'
--    order by tablename;
