-- 024 · Painel do cliente (16/11/2026, Marcelo: "Eu gostaria que a gente fizesse [o painel] para a Débora... Não precisa
-- ser tão complexo, eu só gostaria que a gente já adiantasse algumas coisas, como por exemplo o contador do site").
--
-- 1. O contador de visitas do site do cliente, nosso, sem cookie e sem dado pessoal: cada página aberta e cada clique
--    no WhatsApp, Instagram, telefone ou Google vira uma linha agregada (página, origem, celular ou computador). Não se
--    grava IP, navegador nem nada que identifique a pessoa. O site chama a função site_evento() com a chave dele; a
--    tabela em si só o operador lê.
-- 2. As medidas que se anotam com data (nota e avaliações do Google, seguidores do Instagram, contatos, propostas e
--    projetos fechados que ela conta), pra ver a evolução contra o marco zero.
-- Idempotente.

create table if not exists public.sites (
  chave       text primary key,                     -- vai no script do site; não é segredo, só diz de quem é a visita
  empresa_id  uuid not null references public.empresas(id) on delete cascade,
  dominio     text not null,
  ativo       boolean not null default true,
  criado_em   timestamptz not null default now()
);

create table if not exists public.site_eventos (
  id          bigint generated always as identity primary key,
  site        text not null references public.sites(chave) on delete cascade,
  empresa_id  uuid not null references public.empresas(id) on delete cascade,
  tipo        text not null check (tipo in ('visita', 'whatsapp', 'instagram', 'telefone', 'email', 'google', 'formulario')),
  caminho     text,               -- /projetos, /projeto-graca
  origem      text,               -- só na primeira página da visita: google, instagram, direto, o domínio de onde veio
  dispositivo text check (dispositivo in ('celular', 'computador')),
  nova        boolean not null default false,   -- primeira página desta visita (conta "visitas"; o resto conta "páginas")
  criado_em   timestamptz not null default now()
);
create index if not exists site_eventos_empresa_idx on public.site_eventos (empresa_id, criado_em desc);

create table if not exists public.cliente_medidas (
  id          uuid primary key default gen_random_uuid(),
  empresa_id  uuid not null references public.empresas(id) on delete cascade,
  metrica     text not null,      -- google_nota, google_avaliacoes, google_visualizacoes, instagram_seguidores, contatos...
  valor       numeric not null,
  medido_em   date not null default (now() at time zone 'America/Bahia')::date,
  fonte       text,               -- de onde veio o número (ficha do Google, conta dela, contado pelo Marcelo)
  nota        text,
  criado_por  text,
  criado_em   timestamptz not null default now()
);
create index if not exists cliente_medidas_idx on public.cliente_medidas (empresa_id, metrica, medido_em desc);

-- Leitura e escrita só de operador (o mesmo padrão do resto do Hounder)
do $$
declare t text;
begin
  foreach t in array array['sites', 'site_eventos', 'cliente_medidas'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('drop policy if exists hd_operador on public.%I', t);
    execute format('create policy hd_operador on public.%I for all to authenticated using (public.eh_operador()) with check (public.eh_operador())', t);
  end loop;
end $$;

-- A única porta do público: grava um evento de um site cadastrado e ativo. Corta texto comprido, aceita só os tipos da
-- lista e para de gravar se o site passar de 600 eventos no mesmo minuto (proteção contra enxurrada; o normal é < 10).
create or replace function public.site_evento(p_site text, p_tipo text, p_caminho text default null,
  p_origem text default null, p_dispositivo text default null, p_nova boolean default false)
returns void language plpgsql security definer set search_path = public as $$
declare emp uuid;
begin
  select empresa_id into emp from public.sites where chave = p_site and ativo;
  if emp is null then return; end if;
  if p_tipo not in ('visita', 'whatsapp', 'instagram', 'telefone', 'email', 'google', 'formulario') then return; end if;
  if (select count(*) from public.site_eventos where site = p_site and criado_em > now() - interval '1 minute') >= 600 then return; end if;
  insert into public.site_eventos (site, empresa_id, tipo, caminho, origem, dispositivo, nova)
  values (p_site, emp, p_tipo, left(p_caminho, 120), left(lower(p_origem), 80),
          case when p_dispositivo in ('celular', 'computador') then p_dispositivo end, coalesce(p_nova, false));
end $$;
revoke all on function public.site_evento(text, text, text, text, text, boolean) from public;
grant execute on function public.site_evento(text, text, text, text, text, boolean) to anon, authenticated;

do $$
begin
  execute 'alter publication supabase_realtime add table public.site_eventos';
exception when duplicate_object then null;
end $$;
do $$
begin
  execute 'alter publication supabase_realtime add table public.cliente_medidas';
exception when duplicate_object then null;
end $$;

-- Débora Reis: o site e o marco zero que já estava anotado (dossiê dela e tarefas do Hounder)
insert into public.sites (chave, empresa_id, dominio)
values ('deborareis', '95fc7889-3564-4d15-beca-dc9a042dcf13', 'deborareisarquitetura.com.br')
on conflict (chave) do nothing;

insert into public.cliente_medidas (empresa_id, metrica, valor, medido_em, fonte, criado_por)
select '95fc7889-3564-4d15-beca-dc9a042dcf13'::uuid, m, v, d::date, f, 'Claude'
from (values
  ('google_avaliacoes',     4,    '2026-11-10', 'Ficha do Google (marco zero)'),
  ('google_visualizacoes',  392,  '2026-11-10', 'Ficha do Google, aba Desempenho (marco zero)'),
  ('google_interacoes',     244,  '2026-11-10', 'Ficha do Google, aba Desempenho (marco zero)'),
  ('google_avaliacoes',     13,   '2026-11-11', 'Ficha do Google'),
  ('google_nota',           5.0,  '2026-11-11', 'Ficha do Google'),
  ('instagram_seguidores',  2595, '2026-11-13', 'Pesquisa de mercado de 13/11'),
  ('instagram_engajamento', 1.58, '2026-11-13', 'Pesquisa de mercado de 13/11 (% por post)')
) as x(m, v, d, f)
where not exists (select 1 from public.cliente_medidas c where c.empresa_id = '95fc7889-3564-4d15-beca-dc9a042dcf13' and c.metrica = x.m and c.medido_em = x.d::date);
