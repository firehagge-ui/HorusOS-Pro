# Modo A: a primeira mensagem (abertura e corpo)

> Veio da antiga `/revisar-mensagem` (29/09/2026), aglutinada na `/prospeccao` em 03/11/2026. Serve pra escrever do
> zero ou revisar um rascunho (meu, do Marcelo ou do Farejador). Base: `blader/humanizer` com a nota da
> `hardikpandya/stop-slop` (`_memoria/prospeccao/91-o-que-veio-do-benchmark.md`), presas à pesquisa de 09/10.

## O que já está decidido

- **Dois passos.** Passo 1 (17/11, aprovado): o nome de quem decide, quem você é e o que faz ("Bom dia, Valma! Aqui é o
  Marcelo. Faço site e Google Ads pra clínica de estética aqui em Salvador."). Com dentista, entra "Me formei em
  odontologia esse ano e hoje faço...". Sem Google Ads quando a ficha do lead veta anúncio (compliance). Passo 2, o
  corpo: sai em até 1 hora depois da resposta humana.
- **O corpo:** fato que ele confere → o que ele perde → "Eu monto o site..." com os substantivos do negócio dele →
  "Posso te mostrar como ficaria?". Não repete o que a abertura já disse. Uma mensagem, de 35 a 60 palavras. Direto ao
  ponto vence o longo: o corpo do Marcelo ganhou do meu três vezes (Michele 03/11, Débora 09/11, Vida e Beleza 17/11).
  Modelo dele: "Percebi que vocês não têm site. Quem pesquisa criolipólise no Google não encontra uma página de vocês. Eu
  monto o site mostrando os 12 anos de clínica e a criolipólise. Posso te mostrar como ficaria?" (`exemplos.md`).
- **Recepção de clínica:** só pede o horário de quem decide, sem oferta e sem nome da agência.
- **Sem sinal verificável, não escreva.** Diga ao Marcelo que falta sinal.

## O processo

1. **Pesquisa:** as 14 regras de `_memoria/prospeccao/15-o-que-deu-certo.md`. Corrija o que quebra antes do resto.
2. **Revisor mecânico** (veto se corrige; aviso pede segundo olhar):
   ```
   node -e "import('./ferramentas/hound-dog/app/js/revisor.js').then(m=>console.log(JSON.stringify(m.revisar(process.argv[1],{passo:2,empresa:'NOME'}),null,1)))" "TEXTO"
   ```
3. **Integridade** (Parte 2 de `99-checklist.md`): toda frase de fato tem fonte e foi conferida. Frase sem fonte vira
   "pra evitar que" ou sai. Revisar nunca acrescenta fato. Dado que falta vira `[FALTA: ...]`.
4. **Os quatro testes:** troca de nome, remoção, oferta nas palavras dele, resposta mais fácil.
5. **Fala humana:** `references/fala-humana.md`.
6. **Duas lentes rápidas** (`_conselho/mentes/`):
   - **Cialdini:** o achado é o presente que vem antes do pedido? Tem prova social negativa, escassez ou urgência falsa?
   - **Voss:** tem "por quê?"? Troque por "o que" ou "como".
7. **Nota de 0 a 50** (direta, ritmo, confiança, gente, enxuta). Abaixo de 35, reescreva. Rode o revisor na final.

## Gravar no Hounder

Primeiro contato vai por `hd_preparar_disparo`, com a tabela de verificação (frase, fonte, como conferiu) e o
telefone confirmado, sem presumir dígito. Versão nova substitui a mesma variante do mesmo passo. Diga qual versão ela
substitui. Agendar só com ordem do Marcelo.
