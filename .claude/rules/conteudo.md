---
paths:
  - "marketing/conteudo/**"
  - "clientes/**/instagram/**"
  - "identidade/social/**"
  - "_memoria/conteudo/**"
  - "_biblioteca/carrosseis/**"
---
# Regras de post, carrossel, imagem e vídeo (carregam ao abrir um arquivo destas pastas)

## Trabalho de carrossel e post: leitura obrigatória

Antes da primeira linha de copy:
0. **Post da Horus é manual, no chat, desde 13/11/2026** (Marcelo: "quero que isso seja algo manual que eu faça"):
   `/pauta` traz 3 casos reais da semana → ele escolhe → `/carrossel` faz o esboço → ele aprova → imagens no ChatGPT,
   cópia slide a slide da V4 a partir do post modelo de 17/11 (`marketing/conteudo/midia/2026-11-16/o-cliente-ja-sabe-o-seu-preco/`),
   folha → ele aprova e entra agendado (`ferramentas/social/bin/agendar-post.mjs`). A pauta de quinta e a
   montagem pelo Farejador estão desligadas; nenhum slide nasce sem o esboço aprovado (regra de 28/10).
1. `_memoria/conteudo/00-formatos.md` — os nove formatos narrativos (os sete + print de tweet e antes/depois de fala, 07/10). **Escolher UM antes de escrever.**
2. `_memoria/conteudo/10-legibilidade.md` — pisos de fonte/contraste/densidade (corpo ≥ 34px, nada de leitura < 24px; renderiza a 1080px, lido num celular de 390px)
3. `_memoria/conteudo/90-antipadroes.md` — o que denuncia carrossel feito por IA
4. `_memoria/integridade.md` — dado que falta vira `[FALTA: ...]`
5. `_memoria/conteudo/20-direcao-de-arte.md` — 🔴 **post da Horus desde 13/11/2026: 100% @v4company** (§0 e
   `referencias/conteudo/2026-11-13-v4company.md`: caso real em capítulos, capa-manchete, sem a faixa do botão-ponte (17/11); azul da Horus; pessoa feita no
   ChatGPT vale, sem fala inventada). **Desde 23/11 a arte é pôster com metáfora** (objeto que mostra a ideia e toca o
   título, luz de cinema azul; `referencias/conteudo/2026-11-23-pinterest-nivel-de-arte.md`). Cliente: **nunca o visual do post anterior**, imagem que mostra a ideia, fala
   direta; olhar um carrossel de referência (pelo Playwright) e seguir a organização dele antes de montar. Imagem no
   ChatGPT: `25-imagem-no-chatgpt.md` (plano completo antes, conversa no projeto da marca). Origem: reprovação do
   post do cliente que volta, 20/10/2026.
6. `_memoria/conteudo/30-quem-faz-o-que.md` — quem faz cada etapa (desde 13/11 a pesquisa é a `/pauta`, no chat; Claude faz o
   esboço e confere, Agy em teste), rotas de imagem e vídeo. **Mapa de tudo que é Instagram:** `_memoria/conteudo/README.md`.

Antes de entregar, rodar `_memoria/conteudo/99-checklist.md` (vetos primeiro, rubrica
depois). **Correção do Marcelo vira linha em `_memoria/conteudo/90-antipadroes.md` com o
porquê**, mesma regra do site.

## Geração de mídia (imagem e vídeo)

- **Imagem = ChatGPT** (gera as melhores, Marcelo 29/10/2026). Posts da Horus: o Claude gera pelo Chrome do Marcelo
  (perfil social §8). Clientes: o Marcelo gera e traz, ou o Claude gera pelo Chrome com o ok dele. Outras rotas:
  `codex exec` no terminal (sem Chrome) e o Agy com Playwright num Chrome logado no ChatGPT (liberado em 29/10, em
  teste). Quando usar cada uma: `_memoria/conteudo/30-quem-faz-o-que.md` §3.
- **Vídeo curto = Google Flow** (modelos Veo do Google; o Marcelo tem acesso), pra Reels: mesmas travas da imagem.
- Para animação/3D no site, o caminho é **WebGL/canvas/SVG na mão**.
- ⚠️ **IA nunca no objeto que o cliente vende** (carro/dyno de oficina, rosto de profissional
  de saúde) — destrói credibilidade. IA só em elemento abstrato (fundo, textura). Em cliente
  regulado, a imagem passa pelo compliance.
- Higgsfield foi **abandonado** em 07/09/2026 (histórico em `_memoria/manual-horus.md`). Não
  reinstalar, não recomendar.
