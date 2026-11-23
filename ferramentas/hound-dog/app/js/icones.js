/* =============================================================================
   HOUNDER — ícones (traço, 24px), símbolo do Claude e marca do Hounder
   ============================================================================= */
const P = {
  texto: 'M5 6V4h14v2M12 4v16M9 20h6',
  forma: 'M3.5 13.5h7v7h-7zM17 11a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM14 20.5l3-5.5 3 5.5z',
  desfazer: 'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11',
  refazer: 'm15 14 5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13',
  setac: 'M6 15l6-6 6 6',
  inicio:'M3 10.5 12 3l9 7.5M5 9.5V21h5v-6h4v6h5V9.5',
  busca: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3',
  radar: 'M12 12 19 5M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 11a1 1 0 1 0 0 2',
  mercado: 'M3 3v18h18M7 15l4-5 3 3 5-7',
  esteira: 'M4 4h4v16H4zM10 4h4v11h-4zM16 4h4v7h-4z',
  conversa: 'M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z',
  whatsapp: 'M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 20.5 11.8ZM9 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3 0 .6.6 1 1.4 1.8 2.5 2.4.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .5-.2 1.1-.6 1.4-.6.5-1.4.6-2.1.4-2.8-.9-4.9-2.9-5.8-5.5-.3-.8-.2-1.6.2-2.2Z',
  agenda: 'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5V20H4zM4 9.5h16M8 2.5v3M16 2.5v3M8 13h3M8 16.5h6',
  clientes: 'M16 20v-1.5A3.5 3.5 0 0 0 12.5 15h-5A3.5 3.5 0 0 0 4 18.5V20M10 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM21 20v-1.5a3.5 3.5 0 0 0-2.6-3.4M15.5 4.6a3.5 3.5 0 0 1 0 6.8',
  instagram: 'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17.2 6.8h.01',
  relatorio: 'M4 20V11M10 20V4M16 20v-6M22 20H2',
  ajustes: 'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4ZM19.4 13a7.6 7.6 0 0 0 0-2l2-1.5-2-3.5-2.4.9a7.4 7.4 0 0 0-1.7-1L14.9 3.5h-4l-.4 2.4a7.4 7.4 0 0 0-1.7 1l-2.4-.9-2 3.5 2 1.5a7.6 7.6 0 0 0 0 2l-2 1.5 2 3.5 2.4-.9c.5.4 1.1.8 1.7 1l.4 2.4h4l.4-2.4c.6-.2 1.2-.6 1.7-1l2.4.9 2-3.5Z',
  sair: 'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l-5-5 5-5M5 12h11',
  mais: 'M12 5v14M5 12h14',
  menos: 'M5 12h14',
  x: 'M18 6 6 18M6 6l12 12',
  check: 'M20 6 9 17l-5-5',
  checkc: 'M22 11v1a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3',
  relogio: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 6.5V12l3.5 2',
  alerta: 'M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 16v-4M12 8h.01',
  lixo: 'M3 6h18M8 6V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V6M6 6l1 14.5A1.5 1.5 0 0 0 8.5 22h7a1.5 1.5 0 0 0 1.5-1.5L18 6M10 11v6M14 11v6',
  editar: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z',
  setad: 'M5 12h14M13 5l7 7-7 7',
  setae: 'M19 12H5M11 19l-7-7 7-7',
  setab: 'M6 9l6 6 6-6',
  chevd: 'm9 18 6-6-6-6',
  cheve: 'm15 18-6-6 6-6',
  chevb: 'm6 9 6 6 6-6',
  upload: 'M12 16V4M7 9l5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3',
  download: 'M12 4v12M7 11l5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3',
  arquivo: 'M14 2H6.5A2.5 2.5 0 0 0 4 4.5v15A2.5 2.5 0 0 0 6.5 22h11a2.5 2.5 0 0 0 2.5-2.5V8ZM14 2v6h6M8 13h8M8 17h5',
  planilha: 'M4 4.5A2.5 2.5 0 0 1 6.5 2h11A2.5 2.5 0 0 1 20 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19.5ZM4 9h16M4 15h16M10 9v13',
  link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7',
  copiar: 'M9 9h10.5A1.5 1.5 0 0 1 21 10.5V20a1.5 1.5 0 0 1-1.5 1.5H10A1.5 1.5 0 0 1 8.5 20V10.5M15 9V4.5A1.5 1.5 0 0 0 13.5 3H4.5A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15H9',
  telefone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z',
  mapa: 'M12 21.5s7-6.1 7-11.5a7 7 0 1 0-14 0c0 5.4 7 11.5 7 11.5ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  globo: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20Z',
  estrela: 'm12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8Z',
  fogo: 'M12 22a7 7 0 0 0 7-7c0-3-2-5.5-3-7.5-1.4 1-2 2.5-2 2.5S12.5 6 10 3.5C8.5 6 5 9 5 15a7 7 0 0 0 7 7Z',
  raio: 'M13 2 3 14h8l-1 8 10-12h-8Z',
  alvo: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  filtro: 'M3 5h18l-7 8.5V19l-4 2v-7.5Z',
  olho: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  enviar: 'M22 2 11 13M22 2l-7 20-4-9-9-4Z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  pontos: 'M5 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM19 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
  sino: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  pasta: 'M3 7a2 2 0 0 1 2-2h4.5l2 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z',
  dinheiro: 'M3 6.5h18v11H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6.5 9.5v.01M17.5 14.5v.01',
  tendencia: 'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',
  escudo: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z',
  lampada: 'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z',
  livro: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15ZM6.5 17A2.5 2.5 0 0 0 4 19.5 2.5 2.5 0 0 0 6.5 22H20v-5',
  play: 'M6 4l14 8-14 8Z',
  pausa: 'M6 4h4v16H6zM14 4h4v16h-4z',
  atualizar: 'M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M3 21v-5h5',
  predio: 'M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4',
  tag: 'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8ZM7 7h.01',
  usuariomais: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM19 8v6M22 11h-6',
  pin: 'M12 17v5M9 10.8V4h6v6.8l3 3.2v2H6v-2Z',
  termometro: 'M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0Z',
  cadeado: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  lista: 'M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01',
  grade: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  coracao: 'M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
  comentario: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z',
  video: 'm23 7-7 5 7 5ZM1 5h15v14H1z',
  imagem: 'M3 5h18v14H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM21 15l-5-5L5 19',
  microfone: 'M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3ZM19 10v1a7 7 0 0 1-14 0v-1M12 18v4',
  robo: 'M12 8V4H8M4 8h16v12H4zM2 14h2M20 14h2M9 13v2M15 13v2',
  qr: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4',
  ampulheta: 'M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2',
  maleta: 'M4 8h16v12H4zM9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8',
  quadros: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
};

export function icone(nome, cls = '') {
  const d = P[nome];
  if (!d) return '';
  return `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls ? ` class="${cls}"` : ''}><path d="${d}"/></svg>`;
}

const SPARK = 'M56.2 50L53.4 9.5Q50 4.9 46.6 9.5L43.8 50ZM55.1 53.6L71.4 25.4Q71.2 19.7 65.8 21.5L44.9 46.4ZM53.4 55.2L83.8 32.1Q85.8 26.8 80.1 26.4L46.6 44.8ZM49.6 56.2L80.5 55.5Q85.3 52.5 80.9 48.8L50.4 43.8ZM47.1 55.5L84.2 72Q89.8 71.2 87.4 66L52.9 44.5ZM44.3 52.5L60.7 82.5Q65.7 85.3 66.9 79.7L55.7 47.5ZM43.8 50.4L49.3 89.4Q53.1 93.8 56.1 89L56.2 49.6ZM44.8 46.6L29.9 74.6Q30.3 80.3 35.6 78.3L55.2 53.4ZM46.4 44.9L17.5 68.6Q15.7 74 21.4 74.2L53.6 55.1ZM50.2 43.8L16.9 45.4Q12.2 48.7 16.7 52.2L49.8 56.2ZM52.8 44.5L15.8 28.8Q10.2 29.7 12.7 34.8L47.2 55.5ZM55.6 47.4L39.9 20.3Q34.9 17.6 33.7 23.2L44.4 52.6Z';

/** Símbolo do Claude (spark terracota). */
/* Desde 15/11/2026 (pedido do Marcelo: "Os símbolos do Claude, quero que mude para o Mascote do Claude"): o
   bichinho de pixel laranja do Claude Code, no lugar da estrela. Mesmo nome e assinatura, então toda tela trocou junto.
   Grade de 11 x 6: corpo, dois bracinhos, dois olhos e quatro perninhas. */
export function sparkClaude(tamanho = 20, cor = '#D97757') {
  return `<svg class="spark mascote" viewBox="0 -1.5 11 11" width="${tamanho}" height="${tamanho}" aria-label="Claude" role="img" shape-rendering="crispEdges">
    <g fill="${cor}"><rect x="1" y="1" width="9" height="4"/><rect x="0" y="2" width="1" height="2"/><rect x="10" y="2" width="1" height="2"/>
    <rect x="2" y="5" width="1" height="2"/><rect x="4" y="5" width="1" height="2"/><rect x="6" y="5" width="1" height="2"/><rect x="8" y="5" width="1" height="2"/></g>
    <rect x="3" y="2" width="1" height="1" fill="#141414"/><rect x="7" y="2" width="1" height="1" fill="#141414"/></svg>`;
}

/** Marca do Hound Dog: cabeça de cão de perfil, laranja em degradê (assets/logo-hound.png, fundo transparente). */
export function logoHound(tamanho = 28) {
  return `<img class="logo-hound" src="assets/logo-hound.png" width="${tamanho}" height="${tamanho}" alt="Hounder" decoding="async">`;
}

export const ICONES = Object.keys(P);
