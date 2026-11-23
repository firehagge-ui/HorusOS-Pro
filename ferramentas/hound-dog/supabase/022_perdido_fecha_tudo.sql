-- 022 · Lead que vai pra Perdido fecha tudo na hora (15/11/2026)
-- Origem: limpeza de 15/11. Seis agentes seguiam ativos e dois rascunhos esperavam aprovação em leads perdidos; o
-- follow-up da Harmony apareceu como "sua vez" na Caixa do WhatsApp. Antes, mover a ficha pra Perdido não mudava o
-- agente (regra de 05/10 no CLAUDE.md do Hounder), e cada tela tinha que lembrar de esconder.
-- Vale pra qualquer caminho: painel, MCP (hd_mover_estagio), Farejador e script.
-- O que já está agendado NÃO é tocado aqui: agendada é decisão do Marcelo, e a Caixa mostra pra ele tirar.

create or replace function public.hd_perdido_fecha_tudo() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.estagio = 'perdido' and old.estagio is distinct from 'perdido' then
    update disparos set status = 'cancelado', erro = 'Lead foi pra Perdido'
      where empresa_id = new.id and status = 'rascunho';
    update agentes set status = 'encerrado', fase = 'perdido', precisa_de_voce = null, recomendacao = null, proximo_ciclo_em = null
      where empresa_id = new.id and status <> 'encerrado';
  end if;
  return new;
end $$;

drop trigger if exists hd_perdido_fecha_tudo on public.empresas;
create trigger hd_perdido_fecha_tudo after update of estagio on public.empresas
  for each row execute function public.hd_perdido_fecha_tudo();
