// Trazer o cliente de volta (pedido do dono, 21/12/2026): o sistema vai atrás do cliente sumido, avisa a hora de comprar de novo e o andamento do pedido.
// TUTORIAL = sempre PAISAGEM. NÃO liga "Enviar sozinho" nem salva a configuração: só mostra (mandaria WhatsApp a clientes).
module.exports = {
  id: 'trazer-cliente-de-volta',
  ordem: 85.6,
  grupo: 'WhatsApp',
  titulo: 'Trazer o cliente de volta',
  resumo: 'O sistema vai atrás do cliente que sumiu, avisa a hora de comprar de novo e conta o andamento do pedido, tudo pelo WhatsApp. Começa no manual: você confere antes de sair.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar como trazer o cliente de volta: o sistema vai atrás de quem parou de comprar, pelo WhatsApp. Bora lá!',
  gravaDados: false,
  empresa: 'EMP_DEMOTHGE_STOR01',
  antesDeComecar: 'Pra mandar sozinho, o WhatsApp da empresa precisa estar conectado (Configurações, WhatsApp). Sem ele, você clica em Abrir no WhatsApp em cada cliente.',
  assunto: { chave: ['trazer o cliente de volta', 'cliente sumido', 'cliente que sumiu', 'comprar de novo', 'recompra', 'avisos do pedido', 'régua de mensagens', 'reativar cliente', 'cliente parou de comprar'], acoes: ['ver', 'ligar', 'configurar', 'mandar', 'como'], rotas: ['/whatsapp/trazer-de-volta'] },
  passos: [
    {
      ir: '/whatsapp/trazer-de-volta', espera: 9000,
      titulo: 'Abra "Trazer o cliente de volta"',
      texto: 'No menu, clique em CRM, Clientes, Trazer o cliente de volta. Aqui o sistema vai atrás do cliente pelo WhatsApp. São três abas: cliente sumido, comprar de novo e avisos do pedido.',
      fala: 'No menu, clica em CRM, Clientes, Trazer o cliente de volta. Aqui o sistema vai atrás do cliente pelo WhatsApp. São três abas: cliente sumido, comprar de novo, e avisos do pedido.',
      marcar: [
        { alvo: { papel: 'tab', nome: /Cliente sumido/ }, legenda: 'Sumido' },
        { alvo: { papel: 'tab', nome: /Comprar de novo/ }, legenda: 'Comprar de novo' },
        { alvo: { papel: 'tab', nome: /Avisos do pedido/ }, legenda: 'Avisos' },
      ],
    },
    {
      titulo: 'Cliente sumido: manual ou sozinho',
      texto: 'Esta régua chama de volta quem comprava e parou. Não vai pra quem já voltou, está devendo ou pediu pra não receber. Escolha: Manual, você confere e envia, ou Enviar sozinho, todo dia no horário.',
      fala: 'Esta régua chama de volta quem comprava e parou. Ela não vai pra quem já voltou, está devendo, ou pediu pra não receber. Você escolhe: Manual, você confere e envia. Ou Enviar sozinho, todo dia no horário.',
      marcar: [
        { alvo: { texto: /^✋ Manual/ }, legenda: 'Manual' },
        { alvo: { texto: /^🤖 Enviar sozinho/ }, legenda: 'Sozinho' },
      ],
      dica: 'Comece no Manual. Quando você confiar nas mensagens, passa pro automático.',
    },
    {
      titulo: 'A lista de hoje',
      texto: 'Em "Para hoje" aparecem os clientes que a régua separou pra hoje. Com o WhatsApp conectado, ela manda sozinha. Sem ele, clique em Abrir no WhatsApp em cada cliente, e fica tudo registrado no relatório.',
      fala: 'Em "Para hoje", aparecem os clientes que a régua separou. Com o WhatsApp conectado, ela manda sozinha. Sem ele, você clica em Abrir no WhatsApp em cada cliente, e fica tudo registrado no relatório.',
      marcar: [{ alvo: { texto: /^Para hoje/ }, legenda: 'Lista do dia' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Configurar' }, seguro: true, espera: 2000 }],
      titulo: 'Configure quando e o que dizer',
      texto: 'Em Configurar você liga a régua, escolhe os dias da semana e o horário, e o limite de mensagens por dia. Depois de quantos dias sem comprar o cliente recebe, e o texto da mensagem. As palavras entre chaves, como {nome}, são trocadas pelos dados de cada cliente.',
      fala: 'Em Configurar, você liga a régua, escolhe os dias e o horário, e o limite de mensagens por dia. Define depois de quantos dias sem comprar o cliente recebe, e o texto da mensagem. As palavras entre chaves, como nome, são trocadas pelos dados de cada cliente.',
      marcar: [
        { alvo: { texto: 'Régua ligada', exato: true, dentro: 'dialog' }, legenda: 'Ligar' },
        { alvo: { texto: /No máximo/, dentro: 'dialog' }, legenda: 'Limite por dia' },
        { alvo: { texto: '{nome}', exato: true, dentro: 'dialog' }, legenda: 'Dados do cliente' },
      ],
      atencao: 'Cada cliente recebe no máximo um convite desta régua a cada 30 dias, pra não encher a paciência dele.',
      depois: [{ tipo: 'tecla', tecla: 'Escape' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'tab', nome: /Comprar de novo/ }, seguro: true, espera: 2000 }],
      titulo: 'Comprar de novo',
      texto: 'Esta aba avisa quando o produto do cliente deve estar acabando. Você escolhe os produtos e quantos dias cada um dura. O aviso sai alguns dias antes.',
      fala: 'Na aba Comprar de novo, o sistema avisa quando o produto do cliente deve estar acabando. Você escolhe os produtos e quantos dias cada um dura, e o aviso sai alguns dias antes.',
      marcar: [{ alvo: { texto: /Avisa quando o produto do cliente deve estar acabando/ }, legenda: 'Recompra' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'tab', nome: /Avisos do pedido/ }, seguro: true, espera: 2000 }],
      titulo: 'Avisos do pedido',
      texto: 'Aqui o cliente é avisado do andamento: pedido confirmado, pronto pra retirar, saiu pra entrega. Escolha Só quando clicar, ou Avisar sozinho. A ordem de serviço também tem os avisos dela.',
      fala: 'E nos Avisos do pedido, o cliente é avisado do andamento: pedido confirmado, pronto pra retirar, saiu pra entrega. Você escolhe: só quando clicar, ou avisar sozinho. A ordem de serviço tem os avisos dela também.',
      marcar: [
        { alvo: { texto: /Pedido da loja e delivery/ }, legenda: 'Loja e delivery' },
        { alvo: { texto: /Só quando clicar/ }, legenda: 'Só quando clicar' },
        { alvo: { texto: /^Avisar sozinho/ }, legenda: 'Avisar sozinho' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'tab', nome: /Cliente sumido/ }, seguro: true, espera: 2000 }, { tipo: 'rolar', y: 500, espera: 1200 }],
      titulo: 'Relatório das mensagens',
      texto: 'Embaixo fica o relatório do que foi mandado: quantas chegaram, foram lidas, estão na fila ou falharam. Toque num número pra filtrar.',
      fala: 'Embaixo fica o relatório do que foi mandado. Quantas chegaram, quantas foram lidas, quantas estão na fila, e quantas falharam. Toca num número pra filtrar. Qualquer dúvida, é só chamar no grupo de suporte.',
      marcar: [{ alvo: { texto: /^Relatório das mensagens/ }, legenda: 'Relatório' }],
    },
  ],
};
