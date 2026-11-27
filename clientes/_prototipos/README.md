# Protótipos

Site feito **antes** do cliente fechar, para mostrar na reunião de venda (o modo "esboço para reunião" da `/criar-site`).
Cada pasta aqui é um lead, não um cliente. O estado comercial de cada um vive no Hounder, e a lista de quem está aqui é a
tabela de `clientes/README.md`, a única.

## O ciclo de vida

1. **Protótipo:** montado com o material público do lead (Instagram, Google, portais), para a reunião. Privado:
   `noindex`, link só para o Marcelo mostrar.
2. **Vendeu:** a pasta sai daqui para `clientes/<nome>/`, a linha da tabela muda e o `pasta_repo` do Hounder muda no
   mesmo dia. O protótipo vira a base do site de verdade.
3. **Não vendeu:** a pasta vai para "Arquivadas", em `clientes/README.md`. Se o site serve a outros do segmento, ele
   vira **template** em `templates/sites/` antes de sair. Para virar template:
   - **Tirar todas as fotos do lead.** A foto é dele (e dos fotógrafos que ele marcou), não nossa. Template vai com
     espaço de foto marcado, nunca com a foto de outro cliente.
   - Trocar nome, endereço, telefone, depoimentos e o texto que só vale para ele.
   - Manter a estrutura, os tokens, a assinatura e o que o estudo do segmento ensinou.

## O que cada pasta tem

`CLAUDE.md` (estado e regras), `briefing.md` (o que se sabe, com fonte), `marca.md` (a marca dele, observada),
`PLANO.md` (passe duplo), `fotos/` (material baixado + `FONTES.md`) e `site/`.

## Quem já passou por aqui

Casa Verona (recusou em 24/09) virou `templates/sites/espaco-eventos/`. A Débora Reis virou
`templates/sites/arquitetura-interiores/` em 15/10, depois fechou e mora em `clientes/debora-reis/`. O esboço da Spaço
Saúde (recusou em 15/10) não virou template e volta com a pasta. A Jubarte Projetos (o Wagner parou de responder em
26/11) tinha só a proposta, sem site. Casa Verona, Spaço Saúde e Jubarte estão em "Arquivadas".
