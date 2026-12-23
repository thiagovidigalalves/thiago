// Loja online (pedido do dono, 23/12/2026): o cliente faz o pedido pelo site da loja; o dono configura em Configurações › Loja online e acompanha em Comercial › Loja online.
// TUTORIAL = sempre PAISAGEM. NÃO clica em Salvar loja, Pausar loja, Lançar no PDV, Confirmado nem Cancelar (mexem em pedido/loja): só marca e navega.
module.exports = {
  id: 'loja-online',
  ordem: 38.5,
  grupo: 'Comercial',
  titulo: 'Loja online: configurar e acompanhar os pedidos',
  resumo: 'Sua loja na internet, com link e QR Code: o cliente escolhe os produtos e o pedido chega pronto aqui. Veja como configurar (como vende, entrega, regras, aparência, divulgação) e como acompanhar os pedidos.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar a Loja Online: o seu site de vendas, com link e QR Code, onde o pedido do cliente chega pronto aqui no sistema. Bora lá!',
  gravaDados: false,
  valoresReais: true, // pedidos de teste da Demonstração: os valores batem entre si
  manter: ['thiagoinformatica.com.br'], // endereço da loja (a máscara trocava por nome de pessoa)
  empresa: 'EMP_DEMOTHGE_STOR01',
  antesDeComecar: 'A Loja online é liberada por empresa. Os produtos entram na loja pela aba "Loja online" dentro do cadastro de cada produto.',
  assunto: { chave: ['loja online', 'site de vendas', 'catálogo online', 'link da loja', 'qr code da loja', 'pedido pelo site', 'vender pela internet', 'pedido do site', 'loja virtual'], acoes: ['configurar', 'ligar', 'divulgar', 'ver', 'acompanhar', 'como'], rotas: ['/configuracoes/loja-online', '/comercial/loja-online'] },
  passos: [
    {
      ir: '/configuracoes/loja-online', espera: 10000,
      titulo: 'Abra Configurações › Loja online',
      texto: 'No menu, clique em Configurações, Comercial, Loja online. No alto fica o endereço da sua loja. Na direita, a prévia ao vivo mostra como o cliente vai ver.',
      fala: 'No menu, clica em Configurações, Comercial, Loja online. No alto fica o endereço da sua loja. E na direita, a prévia ao vivo mostra como o cliente vai ver.',
      marcar: [
        { alvo: { papel: 'heading', nome: /Loja online/ }, legenda: 'Loja online' },
        { alvo: { texto: 'Prévia ao vivo', exato: true }, legenda: 'Prévia ao vivo' },
      ],
    },
    {
      titulo: 'Como a sua loja vende',
      texto: 'Passo um: como vende. Vitrine, o cliente vê os produtos e chama no WhatsApp. Pedido pelo WhatsApp, o pedido chega pronto no seu WhatsApp e aqui. Pagamento no site, Pix automático, o pedido já chega pago. Pode ligar mais de um.',
      fala: 'No primeiro passo você escolhe como a loja vende. Vitrine: o cliente vê os produtos e chama no WhatsApp. Pedido pelo WhatsApp: o pedido chega pronto no seu WhatsApp e aqui no sistema. Ou Pagamento no site, com Pix automático: o pedido já chega pago. Dá pra ligar mais de um.',
      marcar: [
        { alvo: { texto: 'Vitrine', exato: true }, legenda: 'Vitrine' },
        { alvo: { texto: 'Pedido pelo WhatsApp', exato: true }, legenda: 'Pedido pelo WhatsApp' },
        { alvo: { texto: 'Pagamento no site', exato: true }, legenda: 'Pagamento no site' },
      ],
    },
    {
      titulo: 'Formas de pagamento do pedido',
      texto: 'Marque as formas de pagamento que você aceita no pedido pelo WhatsApp: dinheiro, Pix, cartão, fiado ou combinar com a loja.',
      fala: 'Logo abaixo, marca as formas de pagamento que você aceita no pedido pelo WhatsApp. Dinheiro, Pix, cartão, fiado, ou combinar com a loja.',
      marcar: [{ alvo: { texto: /Formas de pagamento que você aceita/ }, legenda: 'Pagamentos' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Próximo' }, seguro: true, espera: 1500 }],
      titulo: 'Entrega e horário',
      texto: 'Passo dois: entrega e horário. Escolha retirar na loja e/ou entrega, com taxa a combinar, valor fixo ou por bairro. Defina pedido mínimo, tempo de retirada e de entrega, e o horário de cada dia. Fora do horário a loja mostra "Fechada agora".',
      fala: 'No segundo passo, entrega e horário. Escolhe retirar na loja, e ou entrega, com taxa a combinar, valor fixo, ou por bairro. Define o pedido mínimo, o tempo de entrega, e o horário de cada dia. Fora do horário, a loja mostra Fechada agora.',
      marcar: [
        { alvo: { texto: /Retirar na loja/ }, legenda: 'Retirada' },
        { alvo: { texto: /^🛵 Entrega/ }, legenda: 'Entrega' },
        { alvo: { texto: 'Horário de funcionamento', exato: true }, legenda: 'Horário' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Próximo' }, seguro: true, espera: 1500 }],
      titulo: 'Regras da loja',
      texto: 'Passo três: regras. Escolha mostrar o preço, só produtos com foto, mostrar serviços, e o que fazer com produto sem estoque: não aparecer, aparecer apagado, riscado ou sob encomenda.',
      fala: 'No terceiro passo, as regras da loja. Você escolhe se mostra o preço, se só aparece produto com foto, e o que fazer com produto sem estoque: some da loja, aparece apagado, riscado, ou sob encomenda.',
      marcar: [
        { alvo: { texto: 'Quais produtos aparecem', exato: true }, legenda: 'Regras' },
        { alvo: { texto: 'Produto sem estoque', exato: true }, legenda: 'Sem estoque' },
      ],
      dica: 'Produto marcado como "Não mostrar" no cadastro nunca aparece na loja.',
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Próximo' }, seguro: true, espera: 1500 }],
      titulo: 'Aparência da loja',
      texto: 'Passo quatro: aparência. Escolha o nome do seu site, o título, a mensagem de boas-vindas, a cor da loja, onde fica a logo e a foto de capa. A prévia ao vivo muda na hora.',
      fala: 'No quarto passo, a aparência. Escolhe o nome do seu site, o título, a mensagem de boas-vindas, a cor da loja, onde fica a logo, e a foto de capa. A prévia ao vivo muda na hora.',
      marcar: [
        { alvo: { texto: 'Nome do seu site', exato: true }, legenda: 'Nome do site' },
        { alvo: { texto: 'Cor da loja', exato: true }, legenda: 'Cor' },
      ],
      depois: [{ tipo: 'rolar', y: 500, espera: 800 }],
    },
    {
      antes: [{ tipo: 'rolar', y: -2000, espera: 600 }],
      titulo: 'Salve a loja',
      texto: 'Quando terminar, clique em Salvar loja. O link da loja já funciona na hora.',
      fala: 'Terminou? Clica em Salvar loja. O link da loja já funciona na hora.',
      marcar: [{ alvo: { papel: 'button', nome: 'Salvar loja' }, legenda: 'Salvar loja' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { texto: 'Divulgar', exato: true }, seguro: true, espera: 1800 }],
      titulo: 'Divulgue: link e QR Code',
      texto: 'Na aba Divulgar fica o endereço da loja: copie o link, abra o site ou baixe o QR Code. Cole o QR Code no balcão, na vitrine e na sacola, e mande o link no status do WhatsApp e no Instagram. Já vem um texto pronto pra mandar.',
      fala: 'Na aba Divulgar fica o endereço da loja. Copia o link, abre o site, ou baixa o QR Code. Cola o QR Code no balcão, na vitrine e na sacola, e manda o link no status do WhatsApp e no Instagram. Já vem até o texto pronto pra mandar.',
      marcar: [
        { alvo: { texto: 'Copiar link', exato: true }, legenda: 'Copiar link' },
        { alvo: { texto: /Baixar QR Code/ }, legenda: 'QR Code' },
        { alvo: { texto: 'Mandar no WhatsApp', exato: true }, legenda: 'Mandar no WhatsApp' },
      ],
    },
    {
      ir: '/comercial/loja-online', espera: 10000,
      titulo: 'Acompanhe os pedidos',
      texto: 'No menu, clique em Comercial, Loja online. Cada pedido novo cai no quadro, na coluna Novos, com o cliente, a forma de pagamento, os itens e se é retirada ou entrega. Toca um som quando chega pedido.',
      fala: 'No menu, clica em Comercial, Loja online. Cada pedido novo cai no quadro, na coluna Novos, com o cliente, a forma de pagamento, os itens, e se é retirada ou entrega. E toca um som quando chega pedido.',
      marcar: [
        { alvo: { texto: 'Novos', exato: true }, legenda: 'Pedidos novos' },
        { alvo: { papel: 'button', nome: 'Pausar loja' }, legenda: 'Pausar a loja' },
      ],
    },
    {
      titulo: 'Confirme, avise e lance no PDV',
      texto: 'No pedido, clique em Confirmado pra avisar o cliente e o pedido anda no quadro: separando, pronto, finalizado. Chame o cliente no WhatsApp, imprima em 80 milímetros, e clique em Lançar no PDV pra virar uma venda.',
      fala: 'Em cada pedido, clica em Confirmado, e ele anda no quadro: separando, pronto, finalizado. Dá pra chamar o cliente no WhatsApp, imprimir, e clicar em Lançar no PDV pra virar uma venda de verdade.',
      marcar: [
        { alvo: { papel: 'button', nome: /Confirmado/ }, legenda: 'Confirmado' },
        { alvo: { papel: 'button', nome: 'Lançar no PDV' }, legenda: 'Lançar no PDV' },
      ],
      atencao: 'Quando o pedido vira venda no PDV, o estoque baixa e o dinheiro entra no caixa.',
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Resultados' }, seguro: true, espera: 2500 }],
      titulo: 'Resultados da loja',
      texto: 'Em Resultados você vê pedidos, faturamento, ticket médio e a conversão: quantas visitas viraram pedido. Mostra o faturamento por dia e os produtos mais pedidos.',
      fala: 'Na aba Resultados, você vê os pedidos, o faturamento, o ticket médio, e a conversão: quantas visitas viraram pedido. E ainda o faturamento por dia, e os produtos mais pedidos. Qualquer dúvida, é só chamar no grupo de suporte.',
      marcar: [
        { alvo: { texto: 'Faturamento', exato: true }, legenda: 'Faturamento' },
        { alvo: { texto: 'Conversão', exato: true }, legenda: 'Conversão' },
      ],
    },
  ],
};
