-- Comptage anonyme des visites (appliqué le 12 décembre 2026).
-- Une ligne par jour, par source et par langue. Aucun identifiant, aucune IP.
create table if not exists public.kq_stats (
  day  date    not null,
  src  text    not null,
  lang text    not null default 'fr',
  n    integer not null default 0,
  primary key (day, src, lang)
);
alter table public.kq_stats enable row level security;
revoke all on public.kq_stats from anon, authenticated;

create or replace function public.kq_hit(p_src text, p_lang text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  s text := case when p_src in ('youtube','google','instagram','tiktok','facebook','linkedin','whatsapp','partage','direct','autre') then p_src else 'autre' end;
  l text := case when p_lang in ('fr','en','es') then p_lang else 'fr' end;
begin
  insert into public.kq_stats (day, src, lang, n)
  values ((now() at time zone 'Europe/Paris')::date, s, l, 1)
  on conflict (day, src, lang) do update set n = public.kq_stats.n + 1;
end $$;

revoke all on function public.kq_hit(text, text) from public;
grant execute on function public.kq_hit(text, text) to anon, authenticated;

-- Lire les chiffres (SQL Editor) :
-- select day, src, sum(n) as visites from kq_stats group by day, src order by day desc, visites desc;
