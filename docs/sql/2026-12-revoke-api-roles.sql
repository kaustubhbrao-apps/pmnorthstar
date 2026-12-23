-- Finish NorthStar's database lockdown (Dec 2026).
--
-- RLS is on for all 13 public tables with no policies, so Supabase's public
-- API roles can't read or write rows. But `anon` and `authenticated` still
-- hold table privileges, so every table (users, sessions,
-- password_reset_tokens...) is listed in the public GraphQL schema, and one
-- mistaken policy would open it. The app never uses those roles: all access
-- is server-side through Prisma as `postgres` (the table owner), which this
-- does not touch.
--
-- NOT A PRISMA MIGRATION. Apply once in the Supabase SQL editor (or via the
-- Supabase connector) after the owner's go-ahead.

begin;

revoke all on all tables    in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
revoke all on all functions in schema public from anon, authenticated;

-- Tables Prisma creates later shouldn't get API grants either.
alter default privileges for role postgres in schema public revoke all on tables    from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on sequences from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on functions from anon, authenticated;

commit;

-- After-check: every row should show false.
-- select c.relname, has_table_privilege('anon', c.oid, 'SELECT') anon_sel,
--        has_table_privilege('authenticated', c.oid, 'SELECT') auth_sel
-- from pg_class c join pg_namespace n on n.oid = c.relnamespace
-- where n.nspname = 'public' and c.relkind = 'r' order by 1;
--
-- Undo (restores Supabase's default grants):
-- grant all on all tables    in schema public to anon, authenticated;
-- grant all on all sequences in schema public to anon, authenticated;
-- grant all on all functions in schema public to anon, authenticated;
-- alter default privileges for role postgres in schema public grant all on tables    to anon, authenticated;
-- alter default privileges for role postgres in schema public grant all on sequences to anon, authenticated;
-- alter default privileges for role postgres in schema public grant all on functions to anon, authenticated;
