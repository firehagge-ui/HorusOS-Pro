---
name: salvar
description: >
  Salva o trabalho do Horus OS no GitHub (commit + push). Na primeira vez configura o repositório
  remoto. Use quando o usuário disser "salvar", "salva no github", "commit", "push", "/salvar"
  ou pedir backup do trabalho.
---

# /salvar — Salvar no GitHub

Skill de uma função só: garantir que o trabalho do usuário está no GitHub. Fácil pra quem nunca usou git.

## Workflow

### Primeira vez (repositório não inicializado)

Detectar com `git rev-parse --is-inside-work-tree`. Se falhar:

1. Perguntar:
   > "Esse é o primeiro syncar. Você já tem um repositório criado no GitHub pra esse workspace?
   > 1. Sim, me passa a URL (ex: https://github.com/usuario/nome.git)
   > 2. Não, vou criar agora — me dá um nome pro repositório (ex: meu-mazyos)"

2. **Se opção 1:** rodar `git init`, `git add .`, `git commit -m "Setup inicial do Horus OS"`, `git branch -M main`, `git remote add origin <URL>`, `git push -u origin main`.

3. **Se opção 2:** verificar se o `gh` CLI está instalado (`gh --version`). 
   - Se sim: rodar `git init`, criar commit inicial, e `gh repo create <nome> --private --source=. --push`.
   - Se não: instruir o usuário a instalar `gh` (https://cli.github.com/) ou criar o repo manualmente em github.com/new e voltar com a URL.

### Commits seguintes (já configurado)

0. Rodar `npm run organizacao`. Erro (arquivo solto na raiz, lixo no Git, pasta de cliente fora da tabela, skill sem
   linha no índice, link quebrado numa instrução, skill citada que não existe mais, espelho do Codex fora de sincronia)
   se corrige antes do commit, ou se
   diz ao Marcelo por que fica. Aviso se conta em uma linha.

1. Rodar `git status`. Se não tiver mudanças, responder "Tá tudo sincronizado, sem mudança nova" e parar.

2. Mostrar o `git status` curto pro usuário e perguntar:
   > "Vou comitar tudo isso. Quer descrever a mudança em uma frase ou usa o resumo automático?"

3. Se o usuário fornecer mensagem, usar. Se não, gerar uma mensagem baseada nos arquivos alterados (1 linha, formato: "Atualiza X" ou "Adiciona Y" ou "Cria proposta pra cliente Z").

4. `git add .` → `git commit -m "<mensagem>"` → `git push`.

5. Confirmar com link do repositório (extrair de `git remote get-url origin`):
   > "Sincronizado. Ver no GitHub: <URL>"

## Regras

- **Trabalho de outra sessão no mesmo repositório (12/11/2026):** antes do `git add .`, ver se o `git status` traz pastas
  que esta conversa não tocou (outro cliente, outra frente). Nesse caso, commitar só as pastas desta sessão
  (`git add -A -- <pastas>`) e listar na resposta o que ficou de fora, com a contagem. O `git add .` de tudo foi barrado
  pela checagem de segurança em 12/11, porque levava o trabalho da Débora Reis feito em outra sessão. Pasta com código
  publicado por várias sessões (ex.: `ferramentas/hound-dog/`) vai inteira, senão o commit quebra o que está no ar.
- Nunca usar `--force` sem o usuário pedir explicitamente
- Nunca rodar `git reset --hard` ou outras destrutivas sem confirmação clara
- Se o push falhar por divergência (alguém comitou no remoto), avisar o usuário e oferecer `git pull --rebase` antes de tentar de novo
- Se o usuário ainda não tiver `git` configurado (`user.name` / `user.email`), perguntar e configurar com `git config --global` na primeira vez
