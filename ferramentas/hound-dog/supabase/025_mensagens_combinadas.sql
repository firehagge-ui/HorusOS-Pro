-- 025 · Mensagens combinadas (16/11/2026, Marcelo: "dentro do próprio funil, tenha a mensagem que devemos enviar antes
-- de avançar para o próximo passo... enviar apertando um botão verde. Poder editar também. A mensagem é a mesma
-- sincronizada com o que havia sido combinado de enviar... As informações do Funil, ficha do Hounder e informações do
-- repositório sempre sincronizadas").
--
-- Um lugar só para o texto de cada mensagem a cliente: o cartão do Funil, a aba Mensagens da ficha e o arquivo
-- MENSAGENS.md da pasta do cliente leem esta tabela. Antes, o texto ficava copiado dentro do cartão (funis.cartoes) e
-- numa nota da ficha, e as duas cópias se desencontraram (Débora, 16/11: o cartão dizia "enviada" uma v4 que nunca saiu).
-- Idempotente.

create table if not exists public.mensagens_combinadas (
  id                   uuid primary key default gen_random_uuid(),
  empresa_id           uuid not null references public.empresas(id) on delete cascade,
  funil_id             uuid references public.funis(id) on delete set null,   -- o mapa e o cartão onde ela mora
  cartao               text,
  rotulo               text not null default 'Mensagem',
  texto                text not null default '',
  ordem                int  not null default 1,
  versao               int  not null default 1,
  status               text not null default 'rascunho' check (status in ('rascunho', 'enviada', 'substituida', 'descartada')),
  nota                 text,                 -- por quê, quando mandar, o que trocar antes (horário, nome)
  atividade_id         uuid references public.atividades(id) on delete set null,   -- a nota da ficha de onde veio
  whatsapp_mensagem_id uuid references public.whatsapp_mensagens(id) on delete set null,
  enviada_em           timestamptz,
  criado_por           text,
  criado_em            timestamptz not null default now(),
  atualizado_em        timestamptz not null default now(),
  atualizado_por       text
);
create index if not exists mensagens_combinadas_emp_idx on public.mensagens_combinadas (empresa_id, ordem);
create index if not exists mensagens_combinadas_cartao_idx on public.mensagens_combinadas (funil_id, cartao);

drop trigger if exists hd_atualizado on public.mensagens_combinadas;
create trigger hd_atualizado before update on public.mensagens_combinadas for each row execute function public.hd_tocar_atualizado();

alter table public.mensagens_combinadas enable row level security;
revoke all on public.mensagens_combinadas from anon;
grant select, insert, update, delete on public.mensagens_combinadas to authenticated;
drop policy if exists hd_operador on public.mensagens_combinadas;
create policy hd_operador on public.mensagens_combinadas for all to authenticated using (public.eh_operador()) with check (public.eh_operador());

do $$
begin
  execute 'alter publication supabase_realtime add table public.mensagens_combinadas';
exception when duplicate_object then null;
end $$;
