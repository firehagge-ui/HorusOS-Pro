# Estratégia

> O que importa agora para a agência: foco, prioridades e prazos. A estratégia de cada cliente vive na pasta dele, e o
> estado do dia de cada lead, no Hounder. O plano de negócio (`_gestao/plano-de-negocio.md`, v2) diz para onde e por
> quê; o quê, quem e até quando moram na tela Tarefas do Hounder.
>
> Reescrita em 25/11/2026, na reorganização. As fotos de cada semana desde 26/07 (carteira, ondas de prospecção, rodadas
> de design) e as seções dos clientes que saíram estão no Git: `git show a291f22:_memoria/estrategia.md`.

## Onde a casa está (25/11/2026)

- **Caixa.** Custo fixo de cerca de R$ 153 por mês (Claude, ChatGPT Go e domínio, contado pelo Marcelo em 16/10). Os
  dois sócios moram com os pais e o pró-labore necessário é zero: o gargalo é crescer, não sobreviver. Nenhum cliente paga
  mensalidade hoje. O Instagram da Débora, por R$ 350, parou antes de começar em 24/11, e a proposta do Wagner (R$ 400 ou
  R$ 990 por mês) parou quando ele deixou de responder, em 26/11.
- **Carteira, pelo Hounder em 25/11, com as saídas de 26/11:**
  - Débora Reis, em negociação: site e Google sem custo e 10% dos honorários do primeiro projeto de cada cliente que vier
    pelo site, por 12 meses. Contrato ainda não assinado.
  - Grão da Serra: trabalho concluído em 21/10, primeiro case, com avaliação no Google da Horus.
  - Follow-up com data: Aion (revisão em 01/12) e MB Barbearia (reabrir em 14/12, com o número da campanha da própria
    Horus). Sem data: Paralela Film.
  - Saíram em 26/11: Jubarte Projetos (o Wagner parou de responder) e Remox Brasil (nunca chamou), as duas em Perdido, e
    as pastas paradas da Mayara e da Permita-se.
  - Esteira: 1 abordado, 6 qualificados e 15 novos.
- **Contrato padrão** aprovado em 16/10 (`templates/contrato-padrao.md`); falta a revisão do advogado.

## O que importa agora

Tirado da proposta de 23/11 e das tarefas do Marco 1; o Marcelo confirma ou corrige na próxima varredura.

1. **A primeira mensalidade.** Continua em aberto: o caminho mais curto era a proposta do Wagner (R$ 990 por mês, quase
   R$ 12 mil por ano), que parou em 26/11. A estrutura dela, setup mais mensalidade com 3 meses de estreia, está no Git
   (`git show 3dd43f4:clientes/_prototipos/wagner-antunes/PROPOSTA.md`) e serve de ponto de partida na próxima `/reuniao`.
2. **O primeiro número de anúncio.** É o que falta para reabrir a MB Barbearia e a Paralela, que pararam porque a casa não
   tinha prova de tráfego. A campanha da própria Horus está no projeto Tráfego, no Hounder.
3. **A esteira diária de prospecção**, medida por segmento: a taxa de resposta decide o nicho (plano v2).
4. **O Marco 1 (26/12/2026):** a sociedade e o CNPJ (a sociedade vem antes), a presença Google pronta para vender e as
   páginas por serviço no site.

**Regra do Conselho de 09/10, confirmada pelo Marcelo em 15/10:** nenhum trabalho grátis novo até a primeira entrada cair.

## Posicionamento (declarado em 26/07/2026)

A Horus vende high ticket, não pacote barato de agência. A faixa de preço depende do negócio, dos serviços e do nível do
trabalho. O risco de uma decisão se mede em proporção ao contrato daquele cliente (`_conselho/DINAMICA-E-LIMITES.md`).
As mentes do Conselho são doutrina de venda high ticket com número americano: benchmark, nunca meta. A oferta em fases e
os preços de referência estão em `_memoria/comercial.md` e no network.

## Plano de negócio (v2, 27/09/2026), em execução

A v2 em `_gestao/plano-de-negocio.md` (a v1 ficou em `plano-de-negocio-v1.md`) organizou o plano
em 7 objetivos (O1 Caixa, O2 Originação, O3 Oferta, O4 Prova, O5 Operação, O6 Time e sociedade,
O7 Fábrica) e 3 ondas até o Marco 1 (26/12/2026). **As tarefas moram no Hounder** (tela Tarefas,
70 carregadas em 27/09). **Todos os serviços são construídos** (correção do Marcelo, 27/09: "não
ter o Icarus agora não tira ele do plano; montar é tarefa nossa"): a fábrica de serviços (plano,
seção 4.4) tem meta semanal e demo do Icarus em 31/10. Sem horário fixo, vale o prazo; semana
abaixo da meta de abordagens pausa a fábrica na seguinte. Pontos que a revisão mudou: recebido real é R$ 0; metas de 6 e 12 meses
viram hipótese até 11/11; o nicho se decide com a taxa de resposta por segmento (06/11); CNPJ com
dois sócios não é MEI, então a decisão de sociedade vem antes do CNPJ; avaliação no Google só de
quem recebeu serviço real (meta do Marco 1 caiu para 5).

## Pendências abertas

- **Segurança (desde 25/09):** verificação em duas etapas na Netlify, no Registro.br, no GitHub e no Google da agência;
  as chaves do Pronto (Supabase e token da Vercel), coladas em chat em 08/09, se trocam antes de qualquer dado real de
  cliente (`produtos/crm-hospedavel/pronto.md`).
- **Marca da Horus (desde 05/08):** a assinatura verbal do manual ("Estratégia que transforma") usa verbo de folheto, que
  a casa proíbe em copy. Restringir à peça institucional ou reescrever é decisão do Marcelo.
- **Site da Horus:** a fonte de tráfego segue sendo a pendência; o estado atual está em `site/CLAUDE.md`.
- **A revisão das regras de 23/11:** os itens de mensagem e de post esperam a decisão do Marcelo
  (`_memoria/revisao-das-regras-2026-11.md`).

## Regra que atravessa tudo

Cliente de setor regulado segue o compliance do conselho dele, e a tabela de `clientes/README.md` diz quem é de qual
conselho: hoje a Aion (CFP), a Débora (CAU) e a Clínica Michele (CRBM). A régua de
cada conselho fica em `_conselho/cargos/compliance.md`; conselho que ainda não tem régua lá se pesquisa antes da
primeira peça.
