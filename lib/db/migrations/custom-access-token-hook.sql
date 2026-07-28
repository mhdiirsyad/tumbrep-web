-- Custom Access Token Hook: inject role dari public.user ke JWT claims.
-- Aktifkan di Dashboard: Authentication -> Hooks -> Custom Access Token.
create or replace function public.custom_access_token_hook(event jsonb)
returns jsonb
language plpgsql
stable
as $$
declare
  claims jsonb;
  v_role text;
begin
  select role into v_role
  from public."user"
  where id = (event->>'user_id')::uuid;

  claims := event->'claims';
  claims := jsonb_set(claims, '{user_role}', to_jsonb(coalesce(v_role, 'merchant')));
  event := jsonb_set(event, '{claims}', claims);
  return event;
end;
$$;

-- Izin untuk service auth Supabase
grant usage on schema public to supabase_auth_admin;
grant execute on function public.custom_access_token_hook(jsonb) to supabase_auth_admin;
grant select on table public."user" to supabase_auth_admin;

-- Jangan bisa dipanggil client
revoke execute on function public.custom_access_token_hook(jsonb) from authenticated, anon, public;
