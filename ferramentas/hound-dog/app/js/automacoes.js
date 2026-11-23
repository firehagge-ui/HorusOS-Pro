/* =============================================================================
   HOUNDER — o catálogo das automações e o estado delas AO VIVO (16/11/2026).
   Uma chave por automação. O Mapa (telas/funis.js) liga um cartão a uma chave (cartao.auto) e a aba Automações
   (telas/automacoes.js) lista todas. O estado vem do banco: config, social_rotinas, farejador_status e jobs.
   A lógica de cada automação continua no código do Farejador; aqui só se lê. Ligar e desligar: Ajustes.
   ============================================================================= */
import { sb, estado, farejadorOnline } from './sb.js';

/* tipo: 'farejador' = precisa do Farejador ligado · 'banco' = regra do banco, roda sempre · 'botao' = você aperta
   jobs: tipos de pedido da fila que contam como "rodando agora" · rotina: id em social_rotinas */
export const AUTOMACOES = {
  fila: { grupo: 'Prospecção', nome: 'Fila de pedidos', tipo: 'farejador', quando: 'a cada 10 segundos', claude: 'depende do pedido',
    faz: 'Pega o próximo pedido seu (investigar, montar lote, buscar no Maps, proposta) e roda.', jobsTodos: true },
  envio: { grupo: 'Prospecção', nome: 'Agenda e envia as mensagens aprovadas', tipo: 'farejador', whats: true, quando: 'a cada 30 segundos', claude: 'não',
    faz: 'Manda o que você aprovou, na hora marcada. Até 10 por dia, 4 a 7 minutos entre uma e outra, só em horário comercial.', jobs: ['whatsapp_enviar'] },
  followup: { grupo: 'Prospecção', nome: 'Follow-up do 4º dia', tipo: 'farejador', quando: 'a cada 10 minutos', claude: 'sim (Opus)',
    faz: 'Achava o lead calado há 3 dias e deixava o follow-up pronto.', ligada: () => estado.config.claude?.automatico === true,
    porque: 'Desligado desde 05/10: um loop comeu o limite da assinatura (72 ciclos em 3 dias).' },
  aviso: { grupo: 'Prospecção', nome: 'Aviso de lead esperando', tipo: 'farejador', whats: true, quando: 'a cada 10 minutos', claude: 'não',
    faz: 'O lead falou por último e ficou 3 horas sem resposta: aviso no seu WhatsApp.' },
  gravar: { grupo: 'Prospecção', nome: 'Gravar a conversa na ficha', tipo: 'farejador', whats: true, quando: 'a cada mensagem', claude: 'não',
    faz: 'Toda mensagem de número que bate com uma ficha entra na conversa do lead.' },
  leitura: { grupo: 'Prospecção', nome: 'Claude lê a conversa', tipo: 'botao', quando: 'a cada resposta do lead, ou pelo botão', claude: 'sim (Opus)',
    faz: 'Diz o momento do lead e as respostas prováveis.', jobs: ['analisar_conversa'],
    sozinha: () => (estado.config.whatsapp?.auto_analisar || 'nunca') !== 'nunca' },
  resposta_auto: { grupo: 'Prospecção', nome: 'Resposta por roteiro', tipo: 'farejador', whats: true, restrita: true, quando: 'a cada mensagem, 60 s depois', claude: 'sim (Sonnet)',
    faz: 'Responde sozinha só na ficha com a etiqueta auto:responder e o roteiro escrito, se passar nas travas.' },
  perdido: { grupo: 'Prospecção', nome: 'Perdido fecha tudo', tipo: 'banco', quando: 'ao mover pra Perdido', claude: 'não',
    faz: 'Cancela os rascunhos e encerra o agente do lead.' },
  'job:buscar': { grupo: 'Botões', nome: 'Buscar negócios', tipo: 'botao', quando: 'quando você aperta Buscar', claude: 'só no motor Claude',
    faz: 'Busca no Google Maps (ou fora dele) por nicho e cidade e grava a lista.', jobs: ['buscar_maps', 'buscar_sem_google', 'pesquisar_clientes'] },
  'job:montar_lote': { grupo: 'Botões', nome: 'Montar lote', tipo: 'botao', quando: 'quando você aperta Montar lote', claude: 'sim',
    faz: 'Escolhe as melhores da lista, confere o CNPJ e escreve a abertura e os follow-ups.', jobs: ['montar_lote'] },
  'job:investigar': { grupo: 'Botões', nome: 'Investigar', tipo: 'botao', quando: 'quando você aperta Investigar', claude: 'sim (Opus)',
    faz: 'Seis camadas, um lead por vez. Sai Qualificado ou Perdido com o motivo.', jobs: ['investigar_empresa'] },
  'job:proposta': { grupo: 'Botões', nome: 'Proposta e prévia', tipo: 'botao', quando: 'quando você aperta Proposta ou Prévia', claude: 'sim (Opus)',
    faz: 'PDF da proposta e prévia do site com os fatos da ficha.', jobs: ['gerar_proposta', 'gerar_previa'] },
  resumo: { grupo: 'Agenda e tarefas', nome: 'Resumo da manhã', tipo: 'farejador', whats: true, claude: 'não',
    quando: () => `todo dia às ${estado.config.whatsapp?.briefing_hora || '08:00'}`,
    faz: 'Manda no seu WhatsApp as tarefas atrasadas e as do dia.', ligada: () => estado.config.whatsapp?.briefing_diario !== false },
  lembretes: { grupo: 'Agenda e tarefas', nome: 'Lembrete de reunião', tipo: 'farejador', whats: true, quando: 'a cada 1 minuto', claude: 'não',
    faz: 'Avisa no WhatsApp antes de cada compromisso da agenda.', ligada: () => estado.config.whatsapp?.lembretes === true },
  repetir: { grupo: 'Agenda e tarefas', nome: 'Tarefa que se repete', tipo: 'banco', quando: 'ao marcar feita', claude: 'não',
    faz: 'O banco cria a próxima com o prazo certo, pulando sábado e domingo.' },
  'rotina:publicar': { grupo: 'Instagram da Horus', rotina: 'publicar', tipo: 'farejador', faz: 'Publica o post aprovado quando chega a hora.' },
  'rotina:caixa': { grupo: 'Instagram da Horus', rotina: 'caixa', tipo: 'farejador', faz: 'Lê comentário e mensagem nova do perfil.' },
  'rotina:token': { grupo: 'Instagram da Horus', rotina: 'token', tipo: 'farejador', faz: 'Mantém o acesso do Instagram válido.' },
  'rotina:pauta': { grupo: 'Instagram da Horus', rotina: 'pauta', tipo: 'farejador', faz: 'Pesquisava os temas da semana. O post virou manual no chat em 13/11.' },
  'rotina:semana': { grupo: 'Instagram da Horus', rotina: 'semana', tipo: 'farejador', faz: 'Montava os slides direto.' },
  'rotina:triagem': { grupo: 'Instagram da Horus', rotina: 'triagem', tipo: 'farejador', faz: 'Separava o que precisava de resposta.' },
  'rotina:metricas': { grupo: 'Instagram da Horus', rotina: 'metricas', tipo: 'farejador', faz: 'Guardava os números do perfil.' },
};

/** O que muda o estado: rotinas do Mídia e a fila de pedidos. O resto já está em `estado` (config, farejador). */
export async function carregarVivo() {
  const [rot, jobs] = await Promise.all([
    sb.from('social_rotinas').select('id,nome,quando,ativo,usa_claude,proxima,ultima,ultimo_status,ultimo_resumo'),
    sb.from('jobs').select('id,tipo,status,progresso,criado_em,iniciado_em').in('status', ['fila', 'processando']).order('criado_em').limit(200),
  ]);
  return {
    rotinas: Object.fromEntries((rot.data || []).map((r) => [r.id, r])),
    jobs: jobs.data || [],
  };
}

const quandoDe = (a) => (typeof a.quando === 'function' ? a.quando() : a.quando);

/** Estado ao vivo de uma automação: { estado, rotulo, detalhe, rodando, nome, quando, faz, claude }.
 *  estado: rodando · ligada · desligada · botao · restrita · parada (Farejador ou WhatsApp desligado) · falta */
export function estadoAoVivo(chave, vivo) {
  const a = AUTOMACOES[chave];
  if (!a) return { estado: 'falta', rotulo: 'Não existe', detalhe: 'Ainda não foi construída.', nome: chave };
  const rot = a.rotina ? vivo?.rotinas?.[a.rotina] : null;
  const base = {
    nome: rot?.nome || a.nome, quando: rot?.quando || quandoDe(a), faz: a.faz,
    claude: rot ? (rot.usa_claude ? 'sim' : 'não') : a.claude, grupo: a.grupo, tipo: a.tipo,
  };
  const online = farejadorOnline();
  const whatsOk = estado.farejador?.whatsapp_status === 'conectado';
  const jobs = vivo?.jobs || [];
  const meus = a.jobsTodos ? jobs : jobs.filter((j) => (a.jobs || []).includes(j.tipo));
  const rodando = meus.find((j) => j.status === 'processando');
  const naFila = meus.filter((j) => j.status === 'fila').length;
  const ultima = rot?.ultima ? `Última vez: ${new Date(rot.ultima).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', timeZone: 'America/Bahia' })}${rot.ultimo_status && rot.ultimo_status !== 'ok' ? ` (${({ pulada: 'pulou', erro: 'deu erro', rodando: 'rodando' })[rot.ultimo_status] || rot.ultimo_status})` : ''}` : '';

  if (a.rotina && !rot) return { ...base, estado: 'falta', rotulo: 'Não existe', detalhe: 'A rotina não está no banco.' };
  if (rodando || rot?.ultimo_status === 'rodando') {
    return { ...base, estado: 'rodando', rodando: true, rotulo: 'Rodando agora', detalhe: rodando?.progresso || ultima || 'Em andamento.' };
  }
  const desligadaAqui = (a.rotina && rot && !rot.ativo) || (a.ligada && !a.ligada());
  if (desligadaAqui) return { ...base, estado: 'desligada', rotulo: 'Desligada', detalhe: a.porque || ultima || 'Liga e desliga em Ajustes.' };
  if (a.tipo !== 'banco' && !online && a.tipo !== 'botao') return { ...base, estado: 'parada', rotulo: 'Parada', detalhe: 'O Farejador está desligado. Ligue com npm run farejador.' };
  if (a.whats && !whatsOk && online) return { ...base, estado: 'parada', rotulo: 'Parada', detalhe: 'O WhatsApp do Farejador não está conectado.' };
  if (a.tipo === 'botao') {
    const sozinha = a.sozinha?.();
    if (naFila) return { ...base, estado: 'botao', rotulo: `${naFila} na fila`, detalhe: online ? 'Esperando a vez na fila do Farejador.' : 'Na fila. O Farejador está desligado.' };
    return { ...base, estado: sozinha ? 'ligada' : 'botao', rotulo: sozinha ? 'Ligada' : 'Você aperta', detalhe: sozinha ? 'Roda sozinha a cada resposta.' : 'Só roda quando você pede.' };
  }
  if (a.restrita) return { ...base, estado: 'restrita', rotulo: 'Só com etiqueta', detalhe: 'Só na ficha com a etiqueta auto:responder.' };
  if (a.tipo === 'banco') return { ...base, estado: 'ligada', rotulo: 'Ligada', detalhe: 'Regra do banco: roda sempre, sem depender do Farejador.' };
  return { ...base, estado: 'ligada', rotulo: 'Ligada', detalhe: ultima || 'Rodando no Farejador.' };
}
