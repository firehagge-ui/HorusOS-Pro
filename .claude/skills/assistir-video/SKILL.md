---
name: assistir-video
description: Assiste vídeo de verdade (link do YouTube, TikTok ou Instagram, arquivo .mp4, gravação de tela ou de reunião) com o motor watch-skill, tirando quadros, texto e fala, e confere o que se mexe (animação de site, vídeo gerado no Flow). Use em "assiste esse vídeo", "estuda esse reel", "o que tem nesse vídeo", "confere a animação".
---

# Assistir vídeo

Você não enxerga vídeo sozinho. Esta skill dá esse olho pelo `watch-skill`, instalado nesta máquina: ele baixa ou abre o
vídeo, escolhe os quadros por cena, transcreve a fala (legenda primeiro, depois o Whisper local) e guarda tudo num índice.
A pergunta seguinte sobre o mesmo vídeo sai do índice, sem processar de novo.

Juntou, em 25/11/2026, as dez skills do pacote (watch, watching-videos, video-memory, asking-with-evidence,
extracting-structure, configuring-vision, learning-from-mistakes, recovering-from-errors, sharing-results e the-loop).

## Onde a Horus usa

- **Reel ou post de referência** (o da @v4company, o do concorrente, o que o Marcelo mandou): gancho dos 3 primeiros
  segundos, cortes, texto na tela, ritmo. O estudo vai para `referencias/conteudo/`, e a lição para
  `_memoria/conteudo/` pela `/carrossel`.
- **Vídeo de concorrente ou do próprio cliente:** o que mostram, como falam, o que prometem.
- **Animação de site** (rolagem, hero que se mexe, efeito): grave e critique antes de dizer que está bom, na fase de
  conferência da `/criar-site`.
- **Vídeo gerado no Google Flow:** confira se mostra o que precisava, sem defeito de IA no objeto que o cliente vende.
- **Gravação de reunião:** capítulos, decisões e o que ficou de fazer. Toda data que sair vira tarefa no Hounder.

## Como usar

1. **Primeira vez na conversa:** `watch-skill doctor --json`. Passou: siga calado. Falhou: o JSON traz o conserto de cada
   item, que o próprio doctor tenta (ele baixa ffmpeg e yt-dlp e religa o Ollama local). Só chame o Marcelo se continuar
   falhando.
2. **Assistir:** `watch-skill watch "<link ou arquivo>" [--start MM:SS --end MM:SS] [--max-frames N] [--transcript-only]`.
   - Trecho específico ("o que acontece aos 2:30?") ou vídeo longo: `--start` e `--end` dão amostra densa do pedaço.
   - Só a fala: `--transcript-only`, o mais rápido.
   - Reel do Instagram: o yt-dlp costuma pedir login. Baixe o `.mp4` pelo `/embed/` (memória "Fotos e vídeos do
     Instagram via /embed/") e passe o arquivo local.
3. **Ler os quadros:** abra todos os caminhos que o relatório listar, de uma vez, em ordem. O texto na tela você lê na
   imagem; o OCR do motor é opcional (`pip install "watch-skill[ocr]"`).
4. **Responder** citando o tempo (`t=00:03`). Sem pergunta: estrutura, momentos fortes, o que aparece e o que é dito.

## Depois do primeiro olhar

| Para | Comando |
|---|---|
| Nova pergunta sobre um vídeo já visto | `watch-skill ask <video_id> "<pergunta>"` (diz quando o vídeo não mostra; confie) |
| Achar algo em todos os vídeos já vistos | `watch-skill search "<frase>"` · `watch-skill library ask "<pergunta>"` · `watch-skill list` |
| Gancho, capítulos, relato de defeito | `watch-skill extract hook <id> [--seconds 15]` · `extract chapters <id>` · `extract bug-report <id>` |
| Vários vídeos (playlist ou pasta) | `watch-skill batch "<playlist ou pasta>" [--limit N]` |
| O Marcelo corrigiu uma resposta sua | `watch-skill lessons add <id> "<pergunta>" "<sua resposta errada>" "<a certa>"` |
| Página para mostrar o que achou | `watch-skill viewer <id> -o saidas/video-<assunto>.html` |
| Conferir animação ou tela que se mexe | `watch-skill loop start "<url ou arquivo>" "<o que precisa acontecer>"`, corrija o código, `watch-skill loop iterate <loop_id>`. Ao passar, sai o antes e depois em MP4 e GIF |
| Só gravar, sem crítica | `watch-skill capture "<url>" --duration 10` |

## Travas

- O vídeo não sai da máquina. Transcrição na nuvem só com `--cloud-stt`, e o motor manda apenas o áudio.
- O índice e os quadros moram em `~/.watch-skill/`, fora do repositório. Para o repositório vai só o estudo escrito, no
  lugar dele (`referencias/`), nunca a pasta de quadros.
- Visão por modelo de terceiros (`watch-skill setup-vision`) pede chave de API. Chave é decisão do Marcelo, e chave nunca
  se pede no chat. Sem chave, o motor roda local (Whisper e o Ollama `qwen2.5vl:3b`), e você mesmo olha os quadros.
- Vídeo não autoriza fato: o que a pessoa diz no vídeo é fala dela. Número ou promessa que vá para peça de cliente passa
  pela integridade.
