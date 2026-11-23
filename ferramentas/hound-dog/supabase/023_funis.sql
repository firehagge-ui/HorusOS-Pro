-- 023 · Funis: os mapas de cartões (16/11/2026, pedido do Marcelo: "Se gostar pode aplicar imediatamente e já levantar
-- no Hounder"). Um mapa é um canvas de cartões ligados: o plano da conta do cliente, o funil de vendas com upsell e
-- downsell e as automações penduradas no passo em que disparam. Os números do negócio do cliente (site, tráfego,
-- Google, Instagram) não moram aqui: vão para o painel de cada cliente, que nasce quando a operação dele começar.
-- Desenho e decisões em ferramentas/hound-dog/PLANO-FUNIS.md. Idempotente.

create table if not exists public.funis (
  id             uuid primary key default gen_random_uuid(),
  empresa_id     uuid references public.empresas(id) on delete cascade,   -- vazio = mapa da própria Horus
  nome           text not null,
  modelo         text not null default 'cliente'
                 check (modelo in ('cliente', 'aquisicao', 'vendas', 'recuperacao', 'campanha', 'livre')),
  descricao      text,
  faixas         jsonb not null default '[]'::jsonb,   -- rótulos grandes do fundo: [{nome, x, y}]
  cartoes        jsonb not null default '[]'::jsonb,   -- [{id, tipo, estado, x, y, titulo, canal, ...}]
  ligacoes       jsonb not null default '[]'::jsonb,   -- [[de, para]] ou [[de, para, saida]] (saida 2 = "não comprou")
  ordem          int  not null default 0,
  arquivado      boolean not null default false,
  criado_em      timestamptz not null default now(),
  atualizado_em  timestamptz not null default now(),
  atualizado_por text
);

create index if not exists funis_empresa_idx on public.funis (empresa_id);

drop trigger if exists hd_atualizado on public.funis;
create trigger hd_atualizado before update on public.funis for each row execute function public.hd_tocar_atualizado();

alter table public.funis enable row level security;
revoke all on public.funis from anon;
grant select, insert, update, delete on public.funis to authenticated;
drop policy if exists hd_operador on public.funis;
create policy hd_operador on public.funis for all to authenticated using (public.eh_operador()) with check (public.eh_operador());

do $$
begin
  execute 'alter publication supabase_realtime add table public.funis';
exception when duplicate_object then null;
end $$;
