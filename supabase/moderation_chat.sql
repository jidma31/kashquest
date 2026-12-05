-- Kash Quest : modération du chat côté serveur (filtre, signalements, mise en sourdine, effacement)

-- 1. Normalisation et filtre (mêmes règles que msgOK dans l'app)
create or replace function public.kq_norm(t text) returns text language sql immutable set search_path = public as $$
  select regexp_replace(
    translate(lower(t), 'àâäáãåçéèêëíìîïñóòôöõúùûüýÿ013457@$!|', 'aaaaaaceeeeiiiinooooouuuuyyoieastasii'),
    '(.)\1+', '\1', 'g')
$$;

create or replace function public.kq_txt_bad(t text) returns text language plpgsql immutable set search_path = public as $$
declare
  n text := kq_norm(coalesce(t, ''));
  toks text[]; runs text[] := '{}'; cur text := ''; x text; w text;
  bad_sub text[] := array['merde','putain','salope','connard','connasse','encule','niquer','nique ta','batard','pedophile','pedo','bougnoul','negre','youpin','nazi','hitler','tarlouze','tapette','gouine','branleur','branler','couille','sexe','porn','fuck','shit','bitch','asshole','cunt','nigg','faggot','whore','slut','bastard','penis','vagina','pussy','retard','daech','terroriste','suicide','ordure','enfoire','trouduc','fiotte','mongol','cretin','debile','ntm','fdp'];
  bad_tok text[] := array['con','cons','cul','culs','bite','zob','pute','putes','salop','pd','tg','nique','niques','chier','chiasse','pisse','sex','dick','cock','ass','rape','isis'];
  apps text[] := array['snap','snapchat','insta','instagram','whatsapp','tiktok','discord','telegram','facebook','skype','kik','wechat','signal','youtube'];
begin
  -- mal-être : pas publié, l'app affiche une carte d'aide (3114, Fil Santé Jeunes)
  if (' ' || regexp_replace(n, '[^a-z]+', ' ', 'g') || ' ') ~ '(suicid| veux mourir | envie de mourir | me tuer | me foutre en l air | envie d en finir | veux en finir | metre fin a mes jours | me pendre | plus envie de vivre |scarifi| me faire du mal | kil myself | want to die | end my life | self harm | hurt myself | cut myself | quiero morir |matarme| no quiero vivir | quitarme la vida | hacerme dano )' or regexp_replace(n, '[^a-z]', '', 'g') ~ '(suicid|scarifi|matarme)' then return 'aide'; end if;
  if t ~ '[<>]' then return 'caracteres'; end if;
  if t ~* '(@|https?:|www\.|\.(com|fr|net|org|io|gg)\M)' or t ~ '(\d[\s.\-]*){6,}' then return 'lien'; end if;
  toks := array_remove(regexp_split_to_array(n, '[^a-z]+'), '');
  foreach x in array coalesce(toks, '{}') loop
    if length(x) = 1 then cur := cur || x; else if length(cur) > 2 then runs := runs || kq_norm(cur); end if; cur := ''; end if;
  end loop;
  if length(cur) > 2 then runs := runs || kq_norm(cur); end if;
  foreach x in array coalesce(toks, '{}') || runs loop
    foreach w in array bad_sub loop
      if position(regexp_replace(kq_norm(w), '[^a-z]', '', 'g') in x) > 0 then return 'grossier'; end if;
    end loop;
    if x = any (select kq_norm(b) from unnest(bad_tok) b) then return 'grossier'; end if;
    if x = any (select kq_norm(a) from unnest(apps) a) then return 'appli'; end if;
  end loop;
  return null;
end $$;

-- 2. Signalements : qui a signalé quoi (pour la sourdine et pour Majid)
create table if not exists public.kq_reports (
  msg_id bigint not null references public.kq_msgs(id) on delete cascade,
  reporter text not null,
  at timestamptz not null default now(),
  primary key (msg_id, reporter)
);
alter table public.kq_reports enable row level security;
revoke all on public.kq_reports from anon, authenticated;

-- 3. Sourdine : 3 messages signalés par au moins 2 joueurs différents en 7 jours
create or replace function public.kq_muted(p_id text) returns boolean language sql stable security definer set search_path = public as $$
  select count(distinct m.id) >= 3 and count(distinct r.reporter) >= 2
  from kq_msgs m join kq_reports r on r.msg_id = m.id
  where m.pid = p_id and r.at > now() - interval '7 days'
$$;
revoke execute on function public.kq_muted(text) from public, anon, authenticated;

-- 4. Envoi : joueur vérifié, filtre, sourdine, ménage des vieux messages
create or replace function public.kq_chat_post2(p_code text, p_id text, p_tok text, p_txt text)
returns void language plpgsql security definer set search_path = public as $$
declare pl record; why text;
begin
  if p_code !~ '^[A-HJ-NP-Z2-9]{10}$' or char_length(p_txt) not between 1 and 140 then raise exception 'invalide'; end if;
  select name, col into pl from kq_players where id = p_id and tok = md5(p_tok) order by updated desc nulls last limit 1;
  if not found then raise exception 'joueur'; end if;
  if kq_muted(p_id) then raise exception 'muet'; end if;
  why := kq_txt_bad(p_txt);
  if why is not null then raise exception 'filtre:%', why; end if;
  if exists (select 1 from kq_msgs where pid = p_id and at > now() - interval '2 seconds') then raise exception 'trop vite'; end if;
  if (select count(*) from kq_msgs where pid = p_id and at > now() - interval '1 hour') >= 120 then raise exception 'pause'; end if;
  insert into kq_msgs (code, pid, name, col, txt) values (p_code, p_id, left(pl.name, 30), pl.col, p_txt);
  delete from kq_msgs where at < now() - interval '30 days' and not reported;
  delete from kq_msgs where at < now() - interval '90 days';
end $$;

-- 5. Signaler en étant identifié (nouvelle version) ; l'ancienne reste pour les apps pas encore à jour
create or replace function public.kq_chat_report2(p_code text, p_id bigint, p_rid text, p_tok text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from kq_players where id = p_rid and tok = md5(p_tok)) then raise exception 'joueur'; end if;
  if not exists (select 1 from kq_msgs where id = p_id and code = p_code and pid <> p_rid) then return; end if;
  update kq_msgs set reported = true where id = p_id and code = p_code;
  insert into kq_reports (msg_id, reporter) values (p_id, p_rid) on conflict do nothing;
end $$;
create or replace function public.kq_chat_report(p_code text, p_id bigint)
returns void language sql security definer set search_path = public as $$
  update kq_msgs set reported = true where id = p_id and code = p_code;
$$;

-- 6 bis. Le pseudo passe le même filtre quand le joueur rejoint la ligue
create or replace function public.kq_lg_push(p_id text, p_tok text, p_cyc integer, p_tier integer, p_name text, p_col text, p_xp integer)
returns void language plpgsql security definer set search_path = public as $$
declare
  cur int := floor(extract(epoch from now()) / 86400 / 4)::int;
  h text := md5(p_tok);
  known text;
  old_xp int;
begin
  if p_id !~ '^[0-9a-f]{24}$' or p_tok !~ '^[0-9a-f]{32}$' then raise exception 'identifiant'; end if;
  if char_length(p_name) not between 3 and 30 or p_col !~ '^#[0-9a-fA-F]{6}$' or kq_txt_bad(p_name) is not null then raise exception 'profil'; end if;
  if p_tier not between 0 and 6 or abs(p_cyc - cur) > 1 then raise exception 'cycle'; end if;
  if p_xp < 0 or p_xp > 3000 then raise exception 'xp'; end if;
  select tok into known from kq_players where id = p_id and tok is not null limit 1;
  if known is not null and known <> h then raise exception 'jeton'; end if;
  select xp into old_xp from kq_players where id = p_id and cyc = p_cyc;
  if old_xp is not null and p_xp > old_xp + 600 then raise exception 'trop'; end if;
  insert into kq_players (id, cyc, tier, name, col, xp, tok, updated)
  values (p_id, p_cyc, p_tier, p_name, p_col, p_xp, h, now())
  on conflict (id, cyc) do update set tier = excluded.tier, name = excluded.name, col = excluded.col,
    xp = greatest(kq_players.xp, excluded.xp), tok = excluded.tok, updated = now();
end $$;

-- 7. Fermer l'ancienne porte d'envoi sans contrôle
drop function if exists public.kq_chat_post(text, text, text, text, text);

-- 8. Droits : rien de plus que ce que l'app appelle
revoke execute on function public.kq_norm(text), public.kq_txt_bad(text) from public, anon, authenticated;
grant execute on function public.kq_chat_post2(text, text, text, text), public.kq_chat_report2(text, bigint, text, text), public.kq_chat_report(text, bigint) to anon;

-- 9. Pour Majid : les messages signalés, à lire dans le tableau de bord Supabase (SQL Editor)
create or replace view public.kq_moderation with (security_invoker = true) as
  select m.id, m.at, m.code, m.pid, m.name, m.txt, count(r.reporter) as signalements, kq_muted(m.pid) as en_sourdine
  from kq_msgs m left join kq_reports r on r.msg_id = m.id
  where m.reported
  group by m.id
  order by m.at desc;
revoke all on public.kq_moderation from anon, authenticated;
