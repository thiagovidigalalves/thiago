module.exports = {
  id: 'os-retirada-varias', ordem: 85.32, grupo: 'WhatsApp', titulo: 'Avisar várias OS prontas de uma vez', valoresReais: true,
  assunto: { chave: ['avisar varias os','avisar todas as os','avisar marcadas','varias os prontas'], acoes: ['como', 'fazer', 'ver', 'mandar', 'avisar'], rotas: ['/relatorios/servicos/os-retirada'] },
  resumo: 'Marque várias OS prontas e avise todas pelo WhatsApp de uma vez.',
  desfocarTudo: true,
      borrar: '.divide-y span.min-w-0',
  fala: 'Oi! Aqui é o Thiago. Vou te mostrar como avisar várias OS de uma vez.',
  passos: [
    { ir: '/relatorios/servicos/os-retirada', espera: 8000,
      desfocarTudo: true,
      borrar: '.divide-y span.min-w-0',
      fala: 'Vai em Relatórios, Serviços, OS prontas não retiradas. Marca as OS que você quer avisar, e aparece o botão Avisar marcadas pelo WhatsApp. Com o WhatsApp conectado, ele manda uma por uma. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Avise várias de uma vez', texto: 'No menu, clique em Relatórios, Serviços, OS prontas não retiradas. Marque as OS e aparece o botão Avisar marcadas pelo WhatsApp. Com o WhatsApp da empresa conectado, ele manda sozinho, uma por uma.',
      antes: [{ tipo: 'clicar', alvo: { css: 'input[type=checkbox][aria-label^="Marcar OS "]' }, seguro: true, espera: 1200 }],
      marcar: [{ alvo: { texto: /marcada\(s\)/ }, legenda: 'Marcadas' }],
      depois: [{ tipo: 'clicar', alvo: { css: 'input[type=checkbox][aria-label^="Marcar OS "]' }, seguro: true, espera: 800 }] },
  ],
};
