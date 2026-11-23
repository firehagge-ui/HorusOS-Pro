// Protótipo da tela Funis do Hounder (16/11/2026). Tudo aqui é foto do Hounder e do banco em 16/11/2026, 01h14 (Bahia).
// Na versão do Hounder estes dados vêm do banco (tabela funis) e os números são ao vivo.
// Nada inventado: o que não foi oferecido ao cliente está como "hipotese" e diz de onde veio.

window.FOTO = '16/11/2026, 01h14';

/* Colunas e linhas do desenho inicial */
const X = (c) => 40 + 320 * c;
const XA = (c) => 40 + 300 * c;

/* ============================== FUNIL DA DÉBORA (modelo Cliente) ============================== */
const DEBORA = {
  id: 'debora',
  nome: 'Débora Reis',
  modelo: 'Cliente',
  grupo: 'Clientes',
  lista: 'Fechou de boca em 04/11',
  cab: 'Arquiteta de interiores. Fechou de boca em 04/11, contrato por assinar.',
  sub: 'Do sim em diante: o que a Horus entrega, o que espera de quem, e onde ganha.',
  // A faixa de números do topo. val null = não medido (nada estimado).
  placar: [
    { rot: 'Visitas no site', val: null, obs: 'O site não tem contador' },
    { rot: 'Contatos pelo site', val: null, obs: 'Sem formulário no domínio' },
    { rot: 'Projetos pelo site', val: '0', obs: 'Site no ar desde 07/11' },
    { rot: 'Recebido dela', val: 'R$ 0', obs: 'Nada registrado no Hounder' },
    { rot: 'Combinado de boca', val: 'R$ 350/mês + 10%', obs: 'Contrato sem assinatura desde 06/11', tom: 'alerta' },
  ],
  faixas: [
    { nome: 'Google', x: X(2), y: 40 }, { nome: 'Site', x: X(2), y: 450 }, { nome: 'Contrato', x: X(1), y: 860 }, { nome: 'Instagram', x: X(1), y: 1080 },
  ],
  cartoes: [
    /* ---------- tronco ---------- */
    { id: 'fechou', tipo: 'etapa', estado: 'feito', x: X(0), y: 760, titulo: 'Fechou de boca', linha: 'Reunião de 04/11. Site e Google sem custo, 10% por projeto, Instagram pago.', data: '04/11',
      detalhe: 'O acordo: site e Google sem custo. A Horus recebe 10% do valor total de cada projeto que vier pelo site, pagos no início. Instagram com 8 posts por mês por R$ 350.\n\nEla chegou pela lista do Spark de 24/09 e a abordagem foi o esboço do site em 24 horas.',
      fonte: 'CLAUDE.md da raiz (cliente #13) e tarefa "Decidir as condições com a Débora antes da conversa".' },
    { id: 'site', tipo: 'etapa', estado: 'feito', x: X(1), y: 545, titulo: 'Site no ar', linha: 'deborareisarquitetura.com.br, no CPF dela.', data: '07/11',
      medida: { rot: 'Visitas por mês', val: null, de: 'Contador do site, que ainda não existe.' },
      links: [{ rot: 'deborareisarquitetura.com.br', url: 'https://deborareisarquitetura.com.br' }],
      detalhe: 'Site publicado na Netlify com o domínio dela. HTTPS emitido no mesmo dia. Search Console verificado com o sitemap em 07/11.',
      tarefas: [
        { titulo: 'Conferir o sitemap no Search Console (deve mostrar 8 páginas)', prazo: '11/11', quem: 'Marcelo', atrasada: true },
        { titulo: 'Pedir a indexação das 8 páginas no Search Console', prazo: '13/11', quem: 'Marcelo', atrasada: true },
        { titulo: 'Avisar da renovação do domínio (repete a cada 12 meses)', prazo: '06/10/2027', quem: 'Marcelo' },
      ],
      fonte: 'Dossiê em clientes/_prototipos/debora-reis/CLAUDE.md e tarefas do Hounder.' },

    /* ---------- Google ---------- */
    { id: 'google', tipo: 'etapa', estado: 'feito', x: X(2), y: 40, titulo: 'Google arrumado', linha: 'Categoria, descrição, site e chat no WhatsApp aprovados pelo Google.', data: '10/11',
      medida: { rot: 'Viram a ficha, jun a nov', val: '392', de: 'Aba Desempenho do Google. É o marco zero, de antes do nosso trabalho.' },
      detalhe: 'Ela aprovou o acesso de gestor em 10/11. O Google aprovou a categoria Arquiteto + Designer de interiores, a descrição nova, o site no domínio e o chat no WhatsApp.\n\nMarco zero (junho a novembro de 2026): 392 visualizações e 244 interações.',
      fonte: 'Ficha do Hounder (campo do Google) e seo/estrategia-google-2026-11.md.' },
    { id: 'm_aval', tipo: 'msg', estado: 'feito', x: X(3), y: 40, titulo: 'Pedido de avaliações', linha: '"Terminei o seu Google" e o link pra ela repassar aos clientes.', data: '10/11',
      mensagens: [
        { rotulo: 'Mensagem 1', situacao: 'Enviada em 10/11', texto: 'Débora, terminei o seu Google. Agora ele leva pro site novo, abre o seu WhatsApp e mostra você como arquiteta, e não mais como serviço de design' },
        { rotulo: 'Mensagem 2', situacao: 'Enviada em 10/11', texto: 'Agora que o site está ligado ao seu perfil, o próximo passo é avaliação. Vou te enviar um link direto pelo qual seus clientes podem deixar uma avaliação no Google. Se puder, compartilhe com clientes, amigos e pessoas que já conhecem seu trabalho. Quanto mais avaliações positivas você receber, melhor o seu perfil para o google!' },
        { rotulo: 'Resposta ao receio dela', situacao: 'Enviada em 14/11', texto: 'Seus clientes ja mostraram que não foi pelo preço mas pela qualidade de seu trabalho. Se precisarem de uma reforma novamente elas vão procurar em quem já confiam' },
      ],
      detalhe: 'No áudio de 11/11 ela temia que as avaliações mostrassem os melhores clientes a concorrentes mais baratos.',
      fonte: 'Conversa do WhatsApp gravada no Hounder.' },
    { id: 'avaliacoes', tipo: 'etapa', estado: 'andando', x: X(4), y: 40, titulo: 'Avaliações entrando', linha: 'De 4 para 13 em um dia. Nota 5,0. A meta é 22.', num: '13 de 22',
      detalhe: 'Eram 4 avaliações em 10/11 e 13 em 11/11, todas com nota 5,0. A meta de 22 é a mediana dos 20 primeiros em "arquiteta de interiores Salvador" (leitura de 10/11).',
      mensagens: [
        { rotulo: 'Meta das 22', situacao: 'Rascunho na ficha (12/11)', texto: 'E as avaliações estão entrando! Você foi de 4 pra 13 em um dia. Quem aparece no Google quando alguém procura arquiteta de interiores em Salvador tem umas 22. O melhor momento de pedir é no dia da entrega, com o cliente feliz na casa nova. Bora chegar nas 22?' },
      ],
      fonte: 'Ficha do Hounder (11/11) e seo/estrategia-google-2026-11.md.' },
    { id: 'responder', tipo: 'etapa', estado: 'voce', atraso: '12/11', x: X(5), y: 40, titulo: 'Responder as avaliações novas', linha: 'Rascunho de cada resposta pra ela aprovar antes de publicar.',
      detalhe: 'Uma resposta por avaliação: agradecer pelo primeiro nome e citar algo do projeto, sem endereço, prédio nem detalhe da família. Ela aprova e só então publica.',
      tarefas: [{ titulo: 'Responder as avaliações novas da Débora no Google', prazo: '12/11', quem: 'Marcelo', atrasada: true }],
      fonte: 'Tarefa e9cf43a8 do Hounder.' },
    { id: 'a_medir', tipo: 'auto', estado: 'agendado', x: X(3), y: 230, titulo: 'Medir o Google', quando: 'todo dia 10', entao: 'o Hounder cria a tarefa de medir. Quem mede é você.', data: '10/12',
      detalhe: 'Comparar a aba Desempenho com o marco zero, refazer as duas buscas do mapa e contar as avaliações. O site diz "5,0 no Google": se a nota cair, o texto muda.',
      tarefas: [{ titulo: 'Medir o Google da Débora contra o marco zero (repete todo mês)', prazo: '10/12', quem: 'Marcelo' }],
      fonte: 'Tarefa 8460960a do Hounder (repete a cada 1 mês).' },
    { id: 'a_semana', tipo: 'auto', estado: 'agendado', x: X(5), y: 230, titulo: 'Publicação da semana na ficha', quando: 'toda semana', entao: 'tarefa de 1 publicação e de nenhuma avaliação sem resposta.', data: '17/11',
      detalhe: 'A publicação reaproveita o post do Instagram. O texto passa pelo Marcelo. O Hounder cria a tarefa da semana seguinte sozinho.',
      tarefas: [{ titulo: 'Ficha do Google: publicação da semana e avaliações respondidas (repete toda semana)', prazo: '17/11', quem: 'Marcelo' }],
      fonte: 'Tarefa 82c817ad do Hounder (repete a cada 1 semana).' },
    { id: 'o_google', tipo: 'oferta', estado: 'hipotese', x: X(6), y: 40, titulo: 'Google em dia, pago', linha: 'R$ 390 por mês nos 3 primeiros meses, depois R$ 490.', num: 'R$ 390/mês',
      detalhe: 'Cuidado mensal da ficha, com teto de 4 horas da Horus por mês. Nas notas de preparo da reunião de 04/11 está como "depois do piloto, se ela quiser".\n\nHipótese: o Hounder não registra que isso foi oferecido a ela.',
      fonte: 'Tarefa "Decidir as condições com a Débora antes da conversa" (item 5).' },
    { id: 'o_anuncio', tipo: 'oferta', estado: 'hipotese', x: X(7), y: 40, titulo: 'Anúncio pago', linha: 'Em fevereiro a gente olha os números e decide.', data: 'fev/2027',
      detalhe: 'Hipótese: está só nas notas de preparo da reunião de 04/11. Tráfego da Horus ainda não tem número próprio.',
      fonte: 'Tarefa "Decidir as condições com a Débora antes da conversa".' },

    /* ---------- Site ---------- */
    { id: 'conversao', tipo: 'etapa', estado: 'feito', x: X(2), y: 450, titulo: 'Site de conversão, rodada 1', linha: '5,0 no Google na capa, contato novo e botão "Começar meu projeto".', data: '12/11',
      detalhe: 'Publicada no domínio em 12/11 sem o formulário. O formulário fica só no esboço até ela opinar. Ainda sem resposta do Marcelo: o contador de visitas.',
      fonte: 'AUDITORIA-CONVERSAO-2026-11.md e tarefa e0134436.' },
    { id: 'm_form', tipo: 'msg', estado: 'voce', atraso: '13/11', x: X(3), y: 450, titulo: 'Mostrar o formulário a ela', linha: 'O formulário no esboço e as faixas de investimento.',
      links: [{ rot: 'Esboço com o formulário', url: 'https://esboco-debora-reis.vercel.app' }],
      mensagens: [
        { rotulo: 'Mensagem 1', situacao: 'Rascunho na ficha (12/11)', texto: 'Débora, deixei o seu site ainda mais pronto pra receber cliente. Antes de abrir o WhatsApp, a pessoa conta o imóvel, o bairro, o momento da obra e quando quer começar. A mensagem já chega pra você com tudo isso. Clica em Começar meu projeto pra ver https://esboco-debora-reis.vercel.app O que você achou?' },
        { rotulo: 'Mensagem 2', situacao: 'Rascunho na ficha (12/11)', texto: 'Tem também uma pergunta opcional sobre quanto a pessoa pensa investir na obra. Coloquei até R$ 100 mil, de 100 a 300 mil e acima de 300 mil. Essas faixas batem com os seus clientes?' },
      ],
      tarefas: [{ titulo: 'Ligar o formulário "Começar meu projeto" no domínio quando ela aprovar', prazo: '13/11', quem: 'Marcelo', atrasada: true }],
      fonte: 'Nota "Rascunho v1 (12/11)" na ficha e tarefa 63bec6e0.' },
    { id: 'form', tipo: 'etapa', estado: 'futuro', x: X(4), y: 450, titulo: 'Formulário no domínio', linha: 'Entra quando ela aprovar as faixas.',
      medida: { rot: 'Contatos pelo formulário', val: null, de: 'O formulário no domínio, que espera a opinião dela.' },
      detalhe: 'Trocar FORMULARIO_NO_AR para true em publicar-dominio.cjs, publicar na Netlify e conferir cada arquivo em 200.',
      fonte: 'Tarefa 63bec6e0 do Hounder.' },
    { id: 'a_contato', tipo: 'auto', estado: 'falta', x: X(5), y: 670, titulo: 'Contato novo pelo site', quando: 'alguém manda o formulário "Começar meu projeto"', entao: 'ficha no Hounder com a página de origem e aviso no seu WhatsApp.',
      detalhe: 'Ainda não existe. É ela que liga o funil da Débora: sem saber de onde veio cada contato, os 10% não têm como ser contados.',
      fonte: 'Proposta de 16/11 (PLANO-FUNIS.md, rodada 3).' },
    { id: 'o_corretores', tipo: 'oferta', estado: 'hipotese', x: X(5), y: 450, titulo: 'Página para corretores', linha: 'Um link com o nome de cada corretor. A mensagem chega dizendo quem indicou.',
      detalhe: 'Sem comissão para o corretor (regra 5.2.2 do CAU). Antes de montar: combinar com ela se cliente de corretor que chega pelo site conta nos 10%.\n\nHipótese: a mensagem ainda não saiu.',
      mensagens: [
        { rotulo: 'Mensagem', situacao: 'Rascunho na ficha (12/11), pra outro dia', texto: 'Pensei também nos corretores. Quem compra apartamento procura arquiteta logo depois, e o corretor é o primeiro a saber. Eu monto no seu site uma página pra quem acabou de comprar, e cada corretor ganha um link com o nome dele. A mensagem chega dizendo quem indicou. Acha que funciona com os corretores que você conhece?' },
      ],
      fonte: 'Nota "Rascunho v1 (12/11)" na ficha e tarefa 63bec6e0.' },
    { id: 'historias', tipo: 'etapa', estado: 'espera', quem: 'Com a Débora', x: X(2), y: 640, titulo: 'História de cada projeto', linha: 'Quem mora, o desafio e a solução. Pedido em 09/11. Lembrete leve em 18/11.', data: '18/11',
      detalhe: 'Ela respondeu "vou tentar dedicar um tempinho". Falta também ela dizer se Alto do Parque e Itaigara são fotografia ou imagem 3D.',
      tarefas: [{ titulo: 'Pedir à Débora a história de cada projeto (travada, esperando ela)', prazo: '18/11', quem: 'Marcelo' }],
      fonte: 'Tarefa f677eab4 do Hounder.' },
    { id: 'paginas', tipo: 'etapa', estado: 'futuro', x: X(3), y: 640, titulo: 'Uma página por projeto', linha: 'Com as histórias, cada apartamento ganha a página dele, como o Rio Vermelho.',
      detalhe: 'Hoje só o Rio Vermelho tem página própria. Paralela, Alto do Parque e Itaigara estão como "Demonstração".',
      fonte: 'Tarefa f677eab4 do Hounder.' },

    /* ---------- Contrato ---------- */
    { id: 'contrato', tipo: 'decisao', estado: 'voce', atraso: '06/11', x: X(1), y: 860, titulo: 'Contrato assinado', linha: 'Falta o endereço dela, o CAU, o dia do Pix e o PDF pro Gov.br.',
      detalhe: 'Contrato de 2 páginas pronto. Falta: o endereço residencial dela (o pedido ainda não saiu), o número do CAU, o e-mail do Marcelo, o dia do Pix do Instagram (o Conselho recomendou dia 10), o Antônio confirmar se o vídeo curto conta entre os 8 posts e gerar o PDF para assinar no Gov.br.\n\nEle segura a primeira mensalidade da Horus.',
      tarefas: [{ titulo: 'Fechar o contrato de 2 páginas com a Débora', prazo: '06/11', quem: 'Marcelo', atrasada: true }],
      fonte: 'Tarefa 55432761 do Hounder. O contrato fica em _gestao/ (fora do Git).' },
    { id: 'o_dez', tipo: 'oferta', estado: 'fechado', x: X(2), y: 860, titulo: '10% de cada projeto', linha: 'De todo projeto que vier pelo site, pagos no início.', num: '10%',
      medida: { rot: 'Projetos pelo site', val: '0', de: 'Hoje só ela sabe. A pergunta de todo dia 10 resolve.' },
      detalhe: 'Fechado de boca em 04/11 e confirmado por ela em 06/11. Só vale no papel depois do contrato assinado. A regra 5.2.2 do CAU pesa sobre esse percentual (decisão do Marcelo em 04/11).\n\nNenhum projeto veio pelo site ainda.',
      fonte: 'CLAUDE.md da raiz (cliente #13) e tarefa 55432761.' },
    { id: 'a_projeto', tipo: 'auto', estado: 'falta', x: X(3), y: 860, titulo: 'Projeto fechado pelo site', quando: 'um projeto vindo do site entra no Hounder', entao: 'cobrança dos 10% na agenda e parabéns pronto pra você aprovar.',
      detalhe: 'Ainda não existe. A mensagem fica pronta e espera você aprovar. Nada sai sozinho.',
      fonte: 'Proposta de 16/11 (PLANO-FUNIS.md, rodada 3).' },
    { id: 'case', tipo: 'oferta', estado: 'hipotese', x: X(4), y: 860, titulo: 'Autorização de case', linha: 'A Horus ainda não pediu pra usar o trabalho dela como case.',
      detalhe: 'O checklist de entrega da casa prevê pedir a avaliação e a autorização de case no mesmo dia da entrega. A tarefa do checklist está em aberto desde 30/10.\n\nHipótese: nada foi combinado com ela.',
      fonte: 'Tarefa "Checklist de entrega" do Hounder.' },

    /* ---------- Instagram ---------- */
    { id: 'refs', tipo: 'etapa', estado: 'feito', x: X(1), y: 1080, titulo: 'Referências dela', linha: 'Ela mandou 5 perfis. Todos mostram o projeto pronto e contam a história da casa.', data: '13/11',
      detalhe: '@laisgalvaoarq, @sertaoarquitetos, @domaarquitetura, @isabelav.arq e @eukellymares. O que ela gosta: foto de projeto quente e sem texto, brasilidade, bicho em casa, a arquiteta aparecendo.',
      fonte: 'instagram/REFERENCIAS-2026-11-13.md.' },
    { id: 'm_fotos', tipo: 'msg', estado: 'feito', x: X(2), y: 1080, titulo: 'Pedido das fotos', linha: 'Mensagem de espera com o pedido do acervo.', data: '13/11',
      mensagens: [
        { rotulo: 'Mensagem (v4)', situacao: 'Enviada em 13/11, segundo a tarefa do Hounder', texto: 'Débora, olhei os cinco perfis. Todos mostram as fotos dos projetos e contam a história da casa. Algumas usam as fotos de um mesmo projeto em vários posts. Quando puder, me mande as fotos dos apartamentos. Pode ser numa pasta do Google Drive ou aqui mesmo, onde achar melhor. Foto de antes e da obra vale muito! Imagem 3D também. Pode ir mandando aos poucos, sem pressa. Nos próximos dias te conto o que pensei pro seu Instagram.' },
      ],
      fonte: 'Nota "Rascunho v4" na ficha e tarefa dffb7f7b.' },
    { id: 'acervo', tipo: 'etapa', estado: 'espera', quem: 'Com a Débora', x: X(3), y: 1080, titulo: 'Acervo de fotos', linha: 'Temos umas 27 fotos de 5 projetos. Dá pra semana grátis e mais umas 4 semanas.', data: '16/11',
      detalhe: 'Falta a pasta com todas as fotos de projeto, as imagens 3D, as plantas e as fotos de antes e de obra. Na mesma conversa: a lista de 20 clientes antigos e os 5 melhores e 5 piores clientes dela.',
      tarefas: [{ titulo: 'Pedir à Débora o acervo de fotos e a lista de 20 clientes antigos', prazo: '16/11', quem: 'Marcelo' }],
      fonte: 'Tarefa b9b6007c do Hounder.' },
    { id: 'plano_ant', tipo: 'etapa', estado: 'espera', quem: 'Com o Antônio', x: X(2), y: 1270, titulo: 'Plano da semana grátis e do mês', linha: 'O Antônio lê a pesquisa e manda os temas ao Marcelo.', data: '16/11',
      tarefas: [{ titulo: 'Ler a pesquisa do Instagram e mandar o plano da semana grátis e do mês', prazo: '16/11', quem: 'Antônio' }],
      fonte: 'Tarefa 5774cff6 do Hounder e instagram/PESQUISA-MERCADO-2026-11-13.md.' },
    { id: 'm_proposta', tipo: 'msg', estado: 'futuro', x: X(3), y: 1270, titulo: 'Proposta do Instagram', linha: 'Os 8 posts do mês. Sai depois de alinhar com o Antônio.', data: '16/11',
      mensagens: [
        { rotulo: 'Mensagem (v3)', situacao: 'Rascunho na ficha (13/11)', texto: 'Estudei as suas referências e outros perfis de arquitetura. Os que mais crescem postam os próprios projetos e contam a história de cada um. Pensei em fazer assim nos seus 8 posts do mês. Três mostram os apartamentos, com o que o cliente pediu e o que você mudou, sem mostrar quem mora. Dois são vídeos curtos feitos só com as fotos. Dois respondem uma pergunta que cliente sempre te faz. Um conta a sua história. Antes de começar, arrumo a apresentação do seu perfil. O que você acha?' },
      ],
      tarefas: [{ titulo: 'Mandar a proposta do Instagram depois de alinhar com o Antônio', prazo: '16/11', quem: 'Marcelo' }],
      fonte: 'Nota "Rascunho v3" na ficha e tarefa dffb7f7b.' },
    { id: 'semana', tipo: 'decisao', estado: 'voce', x: X(4), y: 1175, titulo: 'Semana grátis', linha: 'Decidir: 2 posts ou 7. Ela aprova cada post antes de subir.', data: '16/11',
      detalhe: 'Recomendado: 2 posts, o mesmo ritmo do plano pago. Ordem: temas aprovados pelo Marcelo, esboço slide a slide, três capas do primeiro post, aprovação dela. Nunca marcar nem citar cliente dela.',
      mensagens: [
        { rotulo: 'Convite da semana grátis', situacao: 'Rascunho na ficha (12/11)', texto: 'E agora uma coisa boa! Quero começar seu Instagram semana que vem. A primeira semana é por minha conta, com 2 posts, pra você ver se gosta. Cada um passa por você antes de ir pro ar. Nenhum cliente seu aparece marcado nem citado. Depois segue como combinamos, 8 posts por mês por R$ 350. O que acha de começarmos?' },
      ],
      tarefas: [{ titulo: 'Montar a semana grátis do Instagram (temas, esboço e posts)', prazo: '16/11', quem: 'Marcelo' }],
      fonte: 'Tarefa e20d97b2 do Hounder e instagram/PLANO.md.' },
    { id: 'p_gratis', tipo: 'conteudo', estado: 'futuro', x: X(5), y: 1390, titulo: 'Posts da semana grátis', linha: 'Nenhum existe ainda. Ela aprova cada um antes de ir pro ar.',
      posts: [{ t: 'Post 1', e: 'falta' }, { t: 'Post 2', e: 'falta' }],
      detalhe: 'Dois posts, se você decidir pela recomendação (o 2 ou 7 está no cartão Semana grátis).\n\nNo Hounder, cada quadradinho é o post da tela Instagram: o esboço aparece aqui, aprovado fica verde, agendado fica violeta, e o clique abre o post pra mexer.',
      fonte: 'Tarefa e20d97b2 do Hounder e instagram/PLANO.md.' },
    { id: 'd_posts', tipo: 'decisao', estado: 'futuro', x: X(5), y: 1175, titulo: '8 ou 4 posts por mês', linha: 'Chegou material: 8. Não chegou: propor 4 ou pausar antes de cobrar.', data: '20/11',
      tarefas: [{ titulo: 'Conferir o material que chegou e decidir 8 ou 4 posts por mês', prazo: '20/11', quem: 'Marcelo' }],
      fonte: 'Tarefa 551b4f1e do Hounder.' },
    { id: 'o_insta', tipo: 'oferta', estado: 'fechado', x: X(6), y: 1175, titulo: 'Instagram pago', linha: '8 posts por mês. Começa depois da semana grátis.', num: 'R$ 350/mês',
      detalhe: 'Fechado de boca em 04/11. A primeira mensalidade depende do contrato assinado e do dia do Pix combinado.',
      fonte: 'CLAUDE.md da raiz (cliente #13) e tarefa 55432761.' },
    { id: 'medir90', tipo: 'etapa', estado: 'agendado', x: X(7), y: 1080, titulo: 'Medir o Instagram em 90 dias', linha: 'Alcance de quem não segue, envios, cliques e contatos "vi no Instagram".', data: '16/02/2027',
      medida: { rot: 'Seguidores em 13/11', val: '2.595', de: 'Leitura do perfil dela em 13/11.' },
      detalhe: 'Ponto de partida em 13/11: 2.595 seguidores e mediana de 39 curtidas.',
      tarefas: [{ titulo: 'Medir o Instagram em 90 dias', prazo: '16/02/2027', quem: 'Marcelo' }],
      fonte: 'Tarefa ffcbbf6d do Hounder.' },
    { id: 'o_video', tipo: 'oferta', estado: 'hipotese', x: X(8), y: 1080, titulo: 'Vídeo como item pago', linha: 'Se os Reels trouxerem alcance, o vídeo vira serviço à parte.',
      detalhe: 'Hipótese: depende da medição de 90 dias. Nada foi oferecido a ela.',
      fonte: 'Tarefa ffcbbf6d do Hounder.' },
    { id: 'p_mes', tipo: 'conteudo', estado: 'futuro', x: X(7), y: 1335, titulo: 'Os 8 posts do mês', linha: 'Começam depois da semana grátis, com o contrato assinado.',
      posts: [
        { t: 'Projeto 1', e: 'falta' }, { t: 'Projeto 2', e: 'falta' }, { t: 'Projeto 3', e: 'falta' }, { t: 'Vídeo curto 1', e: 'falta' },
        { t: 'Vídeo curto 2', e: 'falta' }, { t: 'Pergunta de cliente 1', e: 'falta' }, { t: 'Pergunta de cliente 2', e: 'falta' }, { t: 'A história dela', e: 'falta' },
      ],
      detalhe: 'A divisão é a da proposta do Instagram (v3), que ainda não saiu: três de projeto, dois vídeos curtos feitos com as fotos, dois que respondem pergunta de cliente e um que conta a história dela.',
      fonte: 'Nota "Rascunho v3" na ficha e CLAUDE.md da raiz (cliente #13).' },
  ],
  ligacoes: [
    ['fechou', 'site'], ['fechou', 'contrato'], ['fechou', 'refs'],
    ['site', 'google'], ['site', 'conversao'], ['site', 'historias'],
    ['google', 'm_aval'], ['m_aval', 'avaliacoes'], ['avaliacoes', 'responder'], ['google', 'a_medir'], ['avaliacoes', 'a_semana'],
    ['responder', 'o_google'], ['o_google', 'o_anuncio'],
    ['conversao', 'm_form'], ['m_form', 'form'], ['form', 'o_corretores'], ['form', 'a_contato'], ['historias', 'paginas'],
    ['contrato', 'o_dez'], ['o_dez', 'a_projeto'], ['a_projeto', 'case'],
    ['refs', 'm_fotos'], ['m_fotos', 'acervo'], ['refs', 'plano_ant'], ['plano_ant', 'm_proposta'],
    ['acervo', 'semana'], ['m_proposta', 'semana'], ['semana', 'd_posts'], ['semana', 'p_gratis'], ['d_posts', 'o_insta'],
    ['o_insta', 'medir90'], ['medir90', 'o_video'], ['o_insta', 'p_mes'],
  ],
};

/* ============================== FUNIL DE AQUISIÇÃO (a esteira) ============================== */
const AQUISICAO = {
  id: 'aquisicao',
  nome: 'Aquisição',
  modelo: 'A esteira',
  grupo: 'A Horus',
  lista: 'A esteira de prospecção',
  cab: 'O funil da Horus: do negócio achado no Maps até o sim.',
  sub: 'Do negócio achado no Maps até o sim. Os números são os do Hounder.',
  placar: [
    { rot: 'Abertas hoje', val: '27', obs: '15 novas e 6 qualificadas' },
    { rot: 'Entraram desde 17/09', val: '49', obs: '28 receberam mensagem' },
    { rot: 'Reuniões marcadas', val: '5', obs: '3 não aconteceram' },
    { rot: 'Fecharam', val: '1', obs: 'Grão da Serra, sem cobrança' },
    { rot: 'Esperando você', val: '18', obs: 'rascunhos. Último envio em 04/11', tom: 'alerta' },
  ],
  faixas: [
    { nome: 'O que empurra', x: XA(0), y: 230 }, { nome: 'Os estágios', x: XA(0), y: 460 }, { nome: 'Quem esfria', x: XA(4), y: 850 },
  ],
  cartoes: [
    /* ---------- estágios ---------- */
    { id: 'busca', tipo: 'auto', estado: 'botao', x: XA(0), y: 460, titulo: 'Buscar no Google Maps', linha: 'Nicho e cidade. Sem Claude. Guarda nota, avaliações, site e horário.', data: 'última: 10/11',
      detalhe: 'Motor padrão do botão Buscar. Uma busca por vez. Há também o motor "Sem Google", que acha quem não tem perfil no Maps, e a entrada por planilha.',
      fonte: 'farejador/maps.mjs. Última busca vista na fila: 10/11.' },
    { id: 'novo', tipo: 'fase', estado: 'fase', x: XA(1), y: 460, titulo: 'Novo', linha: 'Passou no filtro e entrou no funil. Ainda sem investigação.', num: '15',
      fonte: 'hd_resumo de 16/11.' },
    { id: 'qualif', tipo: 'fase', estado: 'fase', x: XA(2), y: 460, titulo: 'Qualificado', linha: 'Investigado, com a abertura pronta pra aprovar.', num: '6',
      detalhe: 'Clinica Vida e Beleza, Movimente Studio, Dra. Mônica Pita, Studio Fisio, Prático Marcenaria e Dra. Alessandra Araújo.',
      fonte: 'hd_resumo de 16/11.' },
    { id: 'abordado', tipo: 'fase', estado: 'fase', x: XA(3), y: 460, titulo: 'Abordado', linha: 'A abertura saiu. Esperando a resposta.', num: '1',
      detalhe: 'Clínica Michele Oliveira. A mensagem de 04/11 ficou em um tique: ela ainda não recebeu nada.',
      fonte: 'hd_resumo de 16/11.' },
    { id: 'conversando', tipo: 'fase', estado: 'fase', x: XA(4), y: 460, titulo: 'Conversando', linha: 'O lead respondeu. A resposta é sempre de gente.', num: '0', fonte: 'hd_resumo de 16/11.' },
    { id: 'reuniao', tipo: 'fase', estado: 'fase', x: XA(5), y: 460, titulo: 'Reunião marcada', linha: 'O compromisso se tira dentro da reunião.', num: '0', fonte: 'hd_resumo de 16/11.' },
    { id: 'proposta', tipo: 'fase', estado: 'fase', x: XA(6), y: 460, titulo: 'Proposta', linha: 'Oferta em fases. Preço fechado só ao vivo.', num: '0', fonte: 'hd_resumo de 16/11.' },
    { id: 'negoc', tipo: 'fase', estado: 'fase', x: XA(7), y: 460, titulo: 'Negociação', linha: 'Débora Reis: fechou de boca, contrato por assinar.', num: '1',
      detalhe: 'O Hounder mostra R$ 800 de valor estimado nesse estágio.', fonte: 'hd_resumo de 16/11.' },
    { id: 'ganho', tipo: 'fase', estado: 'fase', x: XA(8), y: 460, titulo: 'Ganho', linha: 'Café Grão da Serra. Daqui em diante vale o funil do Cliente.', num: '1', fonte: 'hd_resumo de 16/11.' },
    { id: 'a_onboard', tipo: 'auto', estado: 'falta', x: XA(9), y: 460, titulo: 'Onboarding ao fechar', linha: 'Contrato, entrada, acessos e foto do antes. Ainda não existe.',
      detalhe: 'Fechou: o Hounder criaria sozinho as tarefas de entrada do cliente e o funil dele a partir do modelo Cliente. Hoje isso é feito à mão. A tarefa do checklist de onboarding está em aberto desde 30/10.',
      fonte: 'Tarefa "Checklist de onboarding de cliente" do Hounder.' },

    /* ---------- o que empurra ---------- */
    { id: 'a_lote', tipo: 'auto', estado: 'botao', x: XA(0), y: 230, titulo: 'Montar lote', linha: 'Seu filtro, CNPJ conferido. O Claude escolhe as melhores e escreve a abertura e os follow-ups.', data: 'última: 13/11',
      detalhe: 'As escolhidas vão pro Novo com as etiquetas do lote. A abertura vira rascunho e os dois follow-ups ficam na ficha.',
      fonte: 'farejador/lote.mjs. Último lote visto na fila: 13/11.' },
    { id: 'a_invest', tipo: 'auto', estado: 'botao', x: XA(1), y: 230, titulo: 'Investigar', linha: 'Seis camadas, um lead por vez, no Opus. Sai Qualificado ou Perdido com o motivo.',
      detalhe: 'Empresa e pessoas, reputação, presença, dinheiro e momento, concorrência do bairro e o cruzamento em hipóteses. Nada entra nos envios antes disso.',
      fonte: 'CLAUDE.md da raiz (esteira de prospecção).' },
    { id: 'm_abertura', tipo: 'msg', estado: 'voce', x: XA(2), y: 230, titulo: 'Aprovar a abertura', linha: 'Você aprova o texto exato na Caixa do WhatsApp.', num: '18 rascunhos',
      detalhe: 'São 18 mensagens em rascunho no banco, entre aberturas, corpos e follow-ups. Nenhuma sai sem a sua aprovação.',
      fonte: 'Tabela disparos em 16/11: 18 rascunhos, 3 enviadas, 47 canceladas.' },
    { id: 'a_envio', tipo: 'auto', estado: 'sozinho', x: XA(2), y: 40, titulo: 'Agenda e envia', linha: 'Aprovou, cai na próxima vaga. Até 10 por dia, 4 a 7 min entre uma e outra.', data: 'última: 04/11',
      detalhe: 'Só manda de segunda a sexta das 8h30 às 18h e sábado das 9h às 12h. Para o lote no primeiro erro e avisa você no WhatsApp a cada envio. O PC precisa estar ligado.',
      fonte: 'farejador/disparos.mjs. Último envio no banco: 04/11.' },
    { id: 'a_aviso', tipo: 'auto', estado: 'sozinho', x: XA(3), y: 230, titulo: 'Aviso de lead esperando', linha: 'O lead falou por último e ficou 3 horas sem resposta: você recebe um aviso no WhatsApp.',
      detalhe: 'Não usa o Claude.', fonte: 'farejador/followup.mjs.' },
    { id: 'a_follow', tipo: 'auto', estado: 'desligada', x: XA(3), y: 40, titulo: 'Follow-up do 4º dia', linha: 'Deixava o follow-up pronto sozinho. Desligado desde 05/10.',
      detalhe: 'Um loop comeu o limite da assinatura: 72 ciclos do Opus em 3 dias. Desde então o Claude só roda quando você pede. Os follow-ups do "Montar lote" já nascem escritos na ficha.',
      fonte: 'config.claude.automatico = false (lido em 16/11) e CLAUDE.md do Hounder.' },
    { id: 'a_leitura', tipo: 'auto', estado: 'botao', x: XA(4), y: 230, titulo: 'Claude lê a conversa', linha: 'Diz o momento do lead e as respostas prováveis. Só quando você pede.',
      detalhe: 'A conversa é gravada na ficha sozinha a cada mensagem. A leitura pelo Claude está em "nunca" automático.',
      fonte: 'config.whatsapp.auto_analisar = "nunca" (lido em 16/11).' },
    { id: 'a_auto', tipo: 'auto', estado: 'sozinho', x: XA(4), y: 40, titulo: 'Resposta por roteiro', linha: 'Responde sozinha só na ficha com a etiqueta e o roteiro escrito.', num: '1 ficha',
      detalhe: 'Só sai sozinha se passar nas travas: caso do roteiro, revisor, 60 palavras, das 7h às 21h, 5 por dia. Senão vira sugestão no seu WhatsApp.',
      fonte: 'farejador/resposta-auto.mjs. 1 ficha com a etiqueta auto:responder em 16/11.' },
    { id: 'a_lembrete', tipo: 'auto', estado: 'sozinho', x: XA(5), y: 230, titulo: 'Lembrete da reunião', linha: 'Avisa você no WhatsApp antes da hora marcada.',
      detalhe: 'Ligado em Ajustes. Não há reunião futura na agenda em 16/11.', fonte: 'config.whatsapp.lembretes = true (lido em 16/11).' },
    { id: 'a_proposta', tipo: 'auto', estado: 'botao', x: XA(6), y: 230, titulo: 'Proposta e prévia', linha: 'PDF da proposta e prévia do site com os fatos da ficha. A prévia só sai pra quem respondeu.',
      fonte: 'farejador/documentos.mjs.' },

    /* ---------- quem esfria ---------- */
    { id: 'frio', tipo: 'fase', estado: 'fase', x: XA(4), y: 850, titulo: 'Follow-up frio', linha: 'Aion (revisão 01/12), MB Barbearia (14/12), Paralela Film e Remox.', num: '4',
      detalhe: 'O Hounder mostra R$ 690 de valor estimado aqui (MB Barbearia). Este grupo vira o funil de Recuperação.',
      fonte: 'hd_resumo de 16/11.' },
    { id: 'a_perdido', tipo: 'auto', estado: 'sozinho', x: XA(5), y: 660, titulo: 'Perdido fecha tudo', linha: 'Moveu pra Perdido: os rascunhos são cancelados e o agente encerra.',
      fonte: 'Gatilho do banco, migração 022 (15/11).' },
    { id: 'perdido', tipo: 'fase', estado: 'fase', x: XA(6), y: 850, titulo: 'Perdido', linha: 'Só reabre com fato novo, nunca por data.', num: '0',
      detalhe: 'As 22 empresas que estavam aqui e na geladeira foram apagadas na limpeza de 15/11, com backup.',
      fonte: 'hd_resumo de 16/11 e CLAUDE.md do Hounder.' },
  ],
  ligacoes: [
    ['busca', 'novo'], ['novo', 'qualif'], ['qualif', 'abordado'], ['abordado', 'conversando'], ['conversando', 'reuniao'],
    ['reuniao', 'proposta'], ['proposta', 'negoc'], ['negoc', 'ganho'], ['ganho', 'a_onboard'],
    ['a_lote', 'novo'], ['a_invest', 'qualif'], ['m_abertura', 'abordado'], ['a_envio', 'abordado'],
    ['a_aviso', 'conversando'], ['a_follow', 'conversando'], ['a_leitura', 'reuniao'], ['a_auto', 'reuniao'],
    ['a_lembrete', 'proposta'], ['a_proposta', 'negoc'],
    ['abordado', 'frio'], ['frio', 'perdido'], ['a_perdido', 'perdido'],
  ],
};

window.FUNIS = [DEBORA, AQUISICAO];

// Cliente que ainda não tem mapa: aparece na lista, apagado. Cliente novo nasce do modelo Cliente.
window.SEM_MAPA = [
  { grupo: 'Clientes', nome: 'Café Grão da Serra', lista: 'Concluído em 21/10 · sem mapa' },
];

/* ============================== AUTOMAÇÕES (lidas no código e no banco em 16/11) ============================== */
window.AUTOMACOES = {
  topo: [
    { rotulo: 'Farejador', valor: 'Ligado', ok: true },
    { rotulo: 'WhatsApp', valor: 'Conectado', ok: true },
    { rotulo: 'Claude sozinho', valor: 'Desligado desde 05/10', ok: false },
    { rotulo: 'Agentes de prospecção ativos', valor: '0', ok: null },
    { rotulo: 'Tarefas abertas', valor: '107, sendo 55 atrasadas', ok: false },
  ],
  grupos: [
    { nome: 'Prospecção', itens: [
      { nome: 'Fila de pedidos', quando: 'a cada 10 segundos', faz: 'Pega o próximo pedido seu (investigar, montar lote, buscar no Maps, proposta) e roda.', estado: 'ligada', claude: 'depende do pedido', ultima: null },
      { nome: 'Agenda e envia as mensagens aprovadas', quando: 'a cada 30 segundos', faz: 'Manda o que você aprovou, na hora marcada. Até 10 por dia, 4 a 7 minutos entre uma e outra, só em horário comercial.', estado: 'ligada', claude: 'não', ultima: 'Último envio: 04/11' },
      { nome: 'Follow-up do 4º dia', quando: 'a cada 10 minutos', faz: 'Achava o lead calado há 3 dias e deixava o follow-up pronto.', estado: 'desligada', desde: '05/10', claude: 'sim (Opus)', ultima: 'Comeu o limite: 72 ciclos em 3 dias' },
      { nome: 'Aviso de lead esperando', quando: 'a cada 10 minutos', faz: 'O lead falou por último e ficou 3 horas sem resposta: aviso no seu WhatsApp.', estado: 'ligada', claude: 'não', ultima: null },
      { nome: 'Gravar a conversa na ficha', quando: 'a cada mensagem', faz: 'Toda mensagem de número que bate com uma ficha entra na conversa do lead.', estado: 'ligada', claude: 'não', ultima: null },
      { nome: 'Claude lê a conversa', quando: 'a cada resposta do lead', faz: 'Dizia o momento do lead e as respostas prováveis.', estado: 'desligada', desde: '05/10', claude: 'sim (Opus)', ultima: 'Hoje só pelo botão' },
      { nome: 'Resposta por roteiro', quando: 'a cada mensagem, 60 s depois', faz: 'Responde sozinha só na ficha com a etiqueta auto:responder e o roteiro escrito, se passar nas travas.', estado: 'restrita', claude: 'sim (Sonnet)', ultima: '1 ficha com a etiqueta' },
      { nome: 'Perdido fecha tudo', quando: 'ao mover pra Perdido', faz: 'Cancela os rascunhos e encerra o agente do lead.', estado: 'ligada', claude: 'não', ultima: 'Regra do banco desde 15/11' },
    ] },
    { nome: 'Agenda e tarefas', itens: [
      { nome: 'Resumo das 8h', quando: 'todo dia às 8h', faz: 'Manda no seu WhatsApp as tarefas atrasadas e as do dia.', estado: 'ligada', claude: 'não', ultima: null },
      { nome: 'Lembrete de reunião', quando: 'a cada 1 minuto', faz: 'Avisa no WhatsApp antes de cada compromisso da agenda.', estado: 'ligada', claude: 'não', ultima: 'Nenhuma reunião futura na agenda' },
      { nome: 'Tarefa que se repete', quando: 'ao marcar feita', faz: 'O banco cria a próxima com o prazo certo, pulando sábado e domingo.', estado: 'ligada', claude: 'não', ultima: '7 tarefas abertas se repetem' },
    ] },
    { nome: 'Instagram da Horus', itens: [
      { nome: 'Publicar o post agendado', quando: 'a cada 5 minutos', faz: 'Publica o post aprovado quando chega a hora.', estado: 'ligada', claude: 'não', ultima: 'Última passada: 16/11, 01h10 (pulou)' },
      { nome: 'Caixa de comentários e mensagens', quando: 'a cada 30 minutos', faz: 'Lê comentário e mensagem nova do perfil.', estado: 'ligada', claude: 'não', ultima: 'Última passada: 16/11, 00h48 (pulou)' },
      { nome: 'Renovar o acesso do Instagram', quando: 'todo dia às 6h', faz: 'Mantém o token da API válido.', estado: 'ligada', claude: 'não', ultima: 'Última passada: 15/11, 19h39' },
      { nome: 'Pauta da semana', quando: 'quinta às 8h', faz: 'Pesquisava os temas da semana seguinte.', estado: 'desligada', desde: '13/11', claude: 'sim (Opus)', ultima: 'Última vez: 12/11. O post virou manual no chat' },
      { nome: 'Montar os posts da semana', quando: 'segunda às 8h', faz: 'Montava os slides direto.', estado: 'desligada', desde: '28/10', claude: 'sim (Opus)', ultima: 'Última vez: 26/10' },
      { nome: 'Triagem da caixa', quando: '10h, 14h e 19h', faz: 'Separava o que precisava de resposta.', estado: 'desligada', desde: 'outubro', claude: 'sim', ultima: 'Última vez: 04/10' },
      { nome: 'Coletar as métricas', quando: 'todo dia às 7h', faz: 'Guardava os números do perfil.', estado: 'desligada', desde: '05/10', claude: 'não', ultima: 'Última vez: 05/10' },
    ] },
  ],
};

/* ============================== VISÃO FUNIL: AS CINCO PERGUNTAS (16/11/2026) ==============================
   Pedido do Marcelo: o funil responde quantas oportunidades temos, em que etapa está cada uma, quantas avançam,
   onde perdemos e quanto vendemos. O canvas virou "Mapa". Onde não há medição, fica "Não medido": nada estimado.
   Rodada 3 (16/11): o funil virou um caminho com o número em cada etapa, como a Funnelytics desenha. */

AQUISICAO.numeros = {
  titulo: 'O funil da Horus',
  periodo: 'de 17/09 a 16/11/2026',
  sub: 'Contado ficha por ficha no Hounder, somando as 22 apagadas na limpeza de 15/11. Ficam fora as fichas internas, o ex-cliente e as 4 marcadas como "não é pra nós". Com tão pouco lead, é leitura de caso, não veredito.',
  blocos: [
    { tipo: 'caminho', titulo: 'Quantas avançam de uma etapa pra outra', etapas: [
      { nome: 'Entraram', n: 49, nota: 'de 17/09 a 16/11, somando as 22 fichas apagadas em 15/11.' },
      { nome: 'Abordadas', n: 28, perda: '21 sem mensagem', tom: 'espera', nota: 'as 21 que faltam estão em Novo e Qualificado, esperando.' },
      { nome: 'Responderam', n: 16, perda: '12 sem resposta', nota: 'conta também a resposta da recepção.' },
      { nome: 'Reunião', n: 5, perda: '11 pararam' },
      { nome: 'Proposta', n: 2, perda: '3 não aconteceram' },
      { nome: 'Fecharam', n: 1, perda: '1 negociando', tom: 'espera', nota: 'Café Grão da Serra, sem cobrança. A Débora segue em negociação, com o contrato por assinar.' },
      { nome: 'Recebido', valor: 'R$ 0', nota: 'nenhum pagamento registrado no Hounder.' },
    ] },
    { tipo: 'perdas', titulo: 'Onde estamos perdendo', itens: [
      { n: 4, motivo: 'A recepção barrou. A mensagem não chegou em quem decide.', quem: 'Odonto Cavalcante, Harmony, LevSaúde e Spaço Saúde' },
      { n: 4, motivo: 'Respondeu a abertura e parou depois do corpo da mensagem.', quem: 'Autobahn, Land Car, Talina e Euro Tech' },
      { n: 3, motivo: 'Reunião marcada que não aconteceu.', quem: 'Paralela Film, Aion e MB Barbearia' },
      { n: 2, motivo: 'Recusou.', quem: 'Casa Verona e Cintya Gualberto' },
      { n: 1, motivo: 'Recebeu o trabalho sem custo e sumiu.', quem: 'Sates Saúde' },
    ] },
  ],
  perguntas: [
    { p: 'Quantas oportunidades temos?', r: '27 abertas hoje: 15 novas, 6 qualificadas, 1 abordada, 1 em negociação e 4 no follow-up frio. Desde 17/09 entraram 49.' },
    { p: 'Em qual etapa cada uma está?', r: 'Quase tudo parado antes da conversa. São 18 mensagens em rascunho esperando aprovação. O último envio foi em 04/11.' },
    { p: 'Quantas avançam de uma etapa pra outra?', r: 'De 49, 28 foram abordadas. Das 28, 16 responderam. Das 16, só 5 marcaram reunião. Das 5, 2 chegaram à proposta.' },
    { p: 'Onde estamos perdendo?', r: 'Entre a resposta e a reunião: 11 de 16 pararam ali, e 4 delas morreram na recepção. Depois, 3 das 5 reuniões marcadas não aconteceram.' },
    { p: 'Quanto estamos conseguindo vender?', r: 'Nenhum pagamento registrado no Hounder. Fechado de boca: Débora, com R$ 350 por mês e 10% por projeto. O único Ganho foi sem cobrança.' },
  ],
  medir: {
    titulo: 'Pra o funil responder sozinho no Hounder',
    itens: [
      'Motivo da perda escolhido numa lista curta, e não em texto livre. Hoje eu li 11 fichas pra montar a lista acima.',
      'Valor em cada negócio. Hoje só duas fichas têm valor estimado.',
      'Ficha apagada continua na conta. A limpeza de 15/11 tirou 22 do funil, e sem o backup a conta ficaria errada.',
    ],
  },
};

DEBORA.numeros = {
  titulo: 'O funil da Débora',
  periodo: 'foto de 16/11/2026',
  sub: 'São dois funis. O primeiro é o negócio dela: quem procura uma arquiteta e vira projeto. O segundo é a conta: o que a Horus vende pra ela. O primeiro ainda não é medido, e é dele que saem os 10%.',
  blocos: [
    { tipo: 'caminho', titulo: 'De onde vêm os clientes dela e quantos viram projeto',
      origens: [
        { nome: 'Google', n: 392, rot: 'viram a ficha', nota: '392 pessoas viram a ficha e 244 interagiram, de junho a novembro, antes do nosso trabalho. Quantas foram pro site não é contado.' },
        { nome: 'Instagram', n: null, nota: '2.595 seguidores em 13/11. Quem sai do perfil pro site não é contado.' },
        { nome: 'Indicação', n: null, nota: 'cliente antigo e corretor chegam direto no WhatsApp dela.' },
      ],
      etapas: [
        { nome: 'Site', n: null, nota: 'no ar desde 07/11, sem contador de visitas.' },
        { nome: 'WhatsApp', n: null, nota: 'o contato chega direto nela. O formulário que diz de onde ele veio ainda não está no domínio.' },
        { nome: 'Reunião', n: null },
        { nome: 'Proposta', n: null },
        { nome: 'Projeto fechado', n: 0, nota: 'nenhum registrado pelo site.' },
        { nome: '10% da Horus', valor: 'R$ 0', nota: 'falta o valor médio de um projeto dela pra virar dinheiro.' },
      ] },
    { tipo: 'conta', titulo: 'A conta: o que a Horus vende pra ela', itens: [
      { estado: 'boca', item: 'Instagram, 8 posts por mês', obs: 'Começa depois da semana grátis. Contrato sem assinatura.', valor: 'R$ 350/mês' },
      { estado: 'boca', item: '10% de cada projeto que vier pelo site', obs: 'Nenhum projeto ainda. Falta o valor médio de um projeto dela.', valor: '10%' },
      { estado: 'hipotese', item: 'Google em dia', obs: 'Nas notas de 04/11. O Hounder não registra que foi oferecido.', valor: 'R$ 390/mês' },
      { estado: 'hipotese', item: 'Vídeo, página pros corretores e anúncio', obs: 'Sem preço definido.', valor: 'sem preço' },
      { estado: 'recebido', item: 'Recebido até hoje', obs: 'Nenhum pagamento registrado no Hounder.', valor: 'R$ 0' },
    ], pe: 'Potencial conhecido: R$ 740 por mês se o Instagram começar e ela aceitar o Google em dia, mais os 10%.' },
  ],
  perguntas: [
    { p: 'Quantas oportunidades ela tem?', r: 'O site não tem contador de visitas, e os contatos chegam direto no WhatsApp dela.', falta: true },
    { p: 'Em qual etapa cada uma está?', r: 'A gente não vê as conversas dela com quem procura.', falta: true },
    { p: 'Quantas avançam de uma etapa pra outra?', r: 'Sem os dois números de cima, não há conta.', falta: true },
    { p: 'Onde ela está perdendo?', r: 'Só dá pra saber depois de um mês medindo as etapas.', falta: true },
    { p: 'Quanto ela está vendendo?', r: 'Nenhum projeto pelo site registrado. Falta o valor médio de um projeto pra saber quanto valem os 10%.', falta: true },
  ],
  medir: {
    titulo: 'O que ligar pra esse funil responder',
    itens: [
      'Contador de visitas no site. A decisão é sua e está parada desde 12/11.',
      'Formulário "Começar meu projeto" no domínio. Cada contato chega dizendo de que página veio. Espera a opinião dela.',
      'Uma pergunta por mês a ela, junto da medição do dia 10: quantos contatos, reuniões, propostas e projetos fechados, e de onde vieram.',
      'O valor médio de um projeto dela. Com ele, cada etapa do funil vira dinheiro.',
    ],
  },
};
