# marketing/: o conteúdo da própria Horus

O que a Horus publica em nome dela. O que é de cliente mora na pasta dele (`clientes/<nome>/`), e o que é gerado só
para conferir vai para `saidas/`.

## O que tem aqui

| Pasta | O que guarda | Quem grava |
|---|---|---|
| `conteudo/midia/<segunda>/<slug>/` | Cada post do Instagram da Horus: `esboco.md`, `carrossel.html`, slides e legenda | `/carrossel` |
| `conteudo/midia/pautas/` | A pauta de cada semana, com as 3 ideias | `/pauta` |
| `conteudo/fixados-horus-2026-09-27/` | Os 3 posts fixados do perfil, com o texto e o script que montou | Feito em 27/09 |
| `notas/` | Anotações de conteúdo do Marcelo ("CRM Tático", "Tráfego + Prospecção") | O Marcelo |

Post publicado perde as imagens (`git rm`) e guarda o esboço, o HTML e a legenda, como manda a `/carrossel`: o Farejador
publica do arquivo local, então a limpeza vem só depois de o post estar no ar.

## Pastas que nascem quando precisar

- `seo/`: SEO e Google da própria Horus (`/seo`). O de cliente vai em `clientes/<nome>/seo/`.
- `campanhas/`: anúncio do Google da Horus (`/anuncio-google`). O de cliente vai em `clientes/<nome>/anuncios/`.
- `avaliacoes-google/`: respostas às avaliações da Horus, só quando o Marcelo pedir para guardar (`/responder-avaliacoes`).
