// Entrada de mercadoria POR FOTO/PDF (compra sem nota), feita de verdade na Demonstração (pedido do dono, 17/12/2026).
// O pedido do fornecedor é um PDF/imagem criada de propósito, com produtos fictícios (entrada-foto/pedido.html → pedido-fornecedor.png/.pdf).
// 2 produtos já existem (a IA liga sozinha) e 3 são novos (cadastrados na hora). Pagamento: boleto em 2 parcelas, lido do pedido.
// IMPORTANTE: cada gravação precisa de um pedido com TOTAL e nº novos (o sistema avisa "já foi lançada" quando fornecedor+valor+data repetem).
// Teste sem lançar: TUTORIAL_PEDIDO=entrada-foto/pedido-teste.png node tutoriais/testar-roteiro.js entrada-foto 8
const PEDIDO = 'entrada-foto/pedido-fornecedor.png';
module.exports = {
  id: 'entrada-foto',
  ordem: 61.5,
  grupo: 'Estoque',
  titulo: 'Entrada de mercadoria pela foto ou PDF do pedido',
  gravaDados: true,
  valoresReais: true,
  manter: ['DISTRIBUIDORA EXEMPLO LTDA', 'Distribuidora Exemplo', '12345678000190', '12.345.678/0001-90', 'Fone Bluetooth TWS M25', 'Cabo USB-C 1m Reforçado', 'Película de Vidro 3D iPhone 15', 'Carregador Turbo USB-C 20W', 'Capinha Silicone iPhone 15 Azul', '1.782,00', '1782', '4835', '1.896,00', '1896', '4838', '1.453,00', '726,50', 'Suporte Veicular Magnético', 'Hub USB 4 Portas', 'Mouse Sem Fio 2.4G', 'Caixa de Som Bluetooth Mini', 'Cabo Lightning 1m', 'Ring Light 26cm', 'Smartwatch D20', 'Carregador Veicular Duplo', 'Fone de Ouvido P2 com Fio', '1.762,00', '881,00', '1.650,00', '825,00', '1.820,00', '1820', '4837', '1.858,00', '4840', '948,00', '910,00', '929,00', '85183000', '85444200', '70072100', '532', '891', '38,00', '7,50', '5,20', '24,50', '11,00'],
  assunto: { chave: ['entrada por foto', 'entrada pela foto', 'entrada por pdf', 'foto do pedido', 'pdf do pedido', 'compra sem nota', 'entrada de mercadoria', 'lançar compra', 'ia lê', 'mercadoria chegou'], acoes: ['dar', 'lançar', 'fazer', 'enviar', 'tirar', 'como', 'entrada'], rotas: ['/estoque/entrada-foto'] },
  resumo: 'Chegou mercadoria sem nota? Tire a foto do pedido ou mande o PDF: a IA lê os produtos e você só confere e confirma.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou dar entrada numa mercadoria só com a foto, ou o PDF, do pedido do fornecedor. A inteligência artificial lê tudo, e você só confere. Bora lá!',
  antesDeComecar: 'Ter a foto ou o PDF do pedido do fornecedor (pode ser print de conversa do WhatsApp, romaneio ou orçamento). Esta tela é liberada por empresa: se não aparecer no seu menu, chame o suporte.',
  passos: [
    {
      ir: '/estoque/entrada-foto',
      espera: 8000,
      titulo: 'Abra a Entrada por Foto/PDF',
      texto: 'No menu, clica em Estoque, Entrada por Foto/PDF. Pode ser foto, PDF, print do pedido ou conversa do WhatsApp, até 10 arquivos de uma vez.',
      fala: 'No menu, clica em Estoque, Entrada por Foto ou PDF. Aqui você manda a foto do pedido, o PDF, ou até um print da conversa do WhatsApp.',
      marcar: [{ alvo: { texto: /Tirar foto ou escolher arquivos/ }, legenda: 'Foto ou PDF' }],
    },
    {
      antes: [
        { tipo: 'anexar', arquivo: PEDIDO, espera: 1500 },
        { tipo: 'esperar', alvo: { css: '[data-avisos-foto]' }, limite: 150000, espera: 2500 },
      ],
      titulo: 'Escolha o pedido: a IA lê',
      texto: 'Clica em Tirar foto ou escolher arquivos e escolhe o pedido. A inteligência artificial lê o fornecedor, os produtos, as quantidades, os preços e até o pagamento. Nada muda no estoque até você confirmar.',
      fala: 'Clica em Escolher arquivos, e seleciona o pedido. Em poucos segundos a inteligência artificial lê o fornecedor, os produtos, as quantidades e os preços. E olha: nada muda no estoque até você conferir e confirmar.',
      marcar: [{ alvo: { css: '[data-avisos-foto]' }, legenda: 'Compra lida' }, { alvo: { texto: 'Ver arquivo 1' }, legenda: 'Ver o pedido' }],
    },
    {
      titulo: '1. Fornecedor',
      texto: 'Primeiro o fornecedor: a IA leu o nome e o CNPJ do pedido. Se ele ainda não tem cadastro, é cadastrado na hora, com os dados que vieram. Dá pra conferir e corrigir.',
      fala: 'Primeiro, o fornecedor. A inteligência artificial leu o nome e o CNPJ direto do pedido. Se ele ainda não tem cadastro, o sistema cadastra na hora pra você.',
      marcar: [
        { alvo: { papel: 'button', nome: /^1\. Fornecedor/ }, legenda: 'Etapa 1' },
        { alvo: { texto: 'Será cadastrado' }, legenda: 'Fornecedor novo' },
      ],
      depois: [{ tipo: 'clicar', alvo: { papel: 'button', nome: /^2\. Produtos e quantidades/ }, seguro: true, espera: 2500 }],
    },
    {
      titulo: '2. Produtos: ligados sozinhos',
      texto: 'Agora os produtos. O que você já tem no estoque, a IA liga sozinha: aqui o carregador e a capinha já aparecem ligados, com o estoque subindo. Os que ainda não existem ficam pendentes.',
      fala: 'Agora os produtos. O que você já tem no estoque, a inteligência artificial liga sozinha: olha o carregador e a capinha, já ligados, e o estoque subindo. Os que ainda não existem aparecem pendentes.',
      marcar: [
        { alvo: { css: '[role="progressbar"][aria-label="Produtos conferidos"]' }, legenda: 'Conferidos' },
        { alvo: { css: 'input[aria-label="Conversão por item"]' }, legenda: 'Conversão (caixa → unidade)' },
      ],
      dica: 'Veio em caixa? Em "Conv. ×" diga quantas unidades vêm em cada caixa, e o estoque entra certinho.',
    },
    {
      antes: [{ tipo: 'clicar', alvo: { css: 'input[aria-label="Marcar todos"]' }, seguro: true, espera: 900 }],
      titulo: 'Cadastrar o que não tem',
      texto: 'Os produtos novos você cadastra de uma vez: marca todos e clica em Cadastrar marcados. Os nomes ficam os do pedido.',
      fala: 'Os produtos novos você cadastra de uma vez só. É só marcar, e clicar em Cadastrar marcados. Os nomes ficam os mesmos do pedido.',
      marcar: [{ alvo: { papel: 'button', nome: /Cadastrar marcados/ }, legenda: 'Cadastrar marcados' }],
      depois: [{ tipo: 'clicar', alvo: { papel: 'button', nome: /Cadastrar marcados/ }, seguro: true, espera: 1500 }],
    },
    {
      antes: [
        { tipo: 'escolher', alvo: { css: 'select', dentro: 'dialog' }, valor: 'Acessorios para Celular', espera: 700 },
        { tipo: 'escolher', alvo: { css: 'select[aria-label="Unidade do lote"]', dentro: 'dialog' }, valor: 'UN — Unidade', espera: 800 },
      ],
      titulo: 'Grupo e unidade',
      texto: 'Escolhe o grupo e a unidade, que valem pra todos os marcados, e clica em Cadastrar todos. Eles são gravados quando você confirmar a entrada.',
      fala: 'Escolhe o grupo, a unidade, e clica em Cadastrar todos. Eles só são gravados quando você confirmar a entrada, então dá pra ficar tranquilo.',
      marcar: [
        { alvo: { css: 'select[aria-label="Unidade do lote"]', dentro: 'dialog' }, legenda: 'Unidade' },
        { alvo: { papel: 'button', nome: 'Cadastrar todos', dentro: 'dialog' }, legenda: 'Cadastrar todos' },
      ],
      depois: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Cadastrar todos', dentro: 'dialog' }, aguardarFechar: true, espera: 1500 }],
    },
    {
      titulo: '3. Cobranças',
      texto: 'Tudo pronto? Clica em Conferir financeiro. A IA já leu a condição de pagamento do pedido: aqui, um boleto em duas parcelas. Dá pra mudar a data, o valor e a forma de cada uma.',
      fala: 'Tudo pronto? Clica em Conferir financeiro. Olha que legal: a inteligência artificial leu até a condição de pagamento do pedido, boleto em duas vezes. Se precisar, você muda a data e o valor.',
      marcar: [{ alvo: { papel: 'button', nome: /Conferir financeiro/ }, legenda: 'Conferir financeiro' }],
      depois: [
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Conferir financeiro/ }, seguro: true, espera: 2500 },
        { tipo: 'esperar', alvo: { papel: 'button', nome: /Gerência de custos →/ }, espera: 1200 },
      ],
    },
    {
      titulo: 'Parcelas no contas a pagar',
      texto: 'As parcelas vão direto pro contas a pagar quando você confirmar. Se pagou na hora, em dinheiro ou Pix, é só marcar como pago.',
      fala: 'Essas parcelas vão direto pro contas a pagar quando você confirmar a entrada. E se você pagou na hora, no dinheiro ou no Pix, é só marcar como pago.',
      marcar: [{ alvo: { texto: /marcar pago/ }, legenda: 'Marcar como pago' }, { alvo: { papel: 'button', nome: /Gerência de custos →/ }, legenda: 'Gerência de custos' }],
      depois: [{ tipo: 'clicar', alvo: { papel: 'button', nome: /Gerência de custos →/ }, seguro: true, espera: 2500 }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Manter preços atuais' }, seguro: true, espera: 1200 }],
      titulo: '4. Gerência de custos',
      texto: 'Aqui aparece o custo real de cada produto. Você pode aplicar um markup pra todos, ou manter os preços atuais.',
      fala: 'Por último, a gerência de custos: o custo real de cada produto. Você aplica um markup pra todos de uma vez, ou mantém os preços que já tem.',
      marcar: [
        { alvo: { papel: 'button', nome: 'Aplicar markup a todos' }, legenda: 'Markup para todos' },
        { alvo: { papel: 'button', nome: 'Manter preços atuais' }, legenda: 'Manter preços' },
      ],
    },
    {
      titulo: 'Confirme a entrada',
      texto: 'Tudo conferido? Clica em Confirmar entrada. O estoque sobe, o custo é atualizado e as parcelas vão pro contas a pagar.',
      fala: 'Conferiu tudo? Clica em Confirmar entrada. O estoque sobe, o custo é atualizado, e as parcelas já caem no contas a pagar.',
      marcar: [{ alvo: { papel: 'button', nome: /Confirmar entrada/ }, legenda: 'Confirmar entrada' }],
      depois: [
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Confirmar entrada/ }, espera: 3500 },
        { tipo: 'esperar', alvo: { texto: 'Compras por foto/PDF', exato: true }, espera: 2500 },
      ],
    },
    {
      antes: [
        { tipo: 'clicar', alvo: { css: 'button[role="combobox"]:has-text("Pendente")' }, seguro: true, espera: 900 },
        { tipo: 'clicar', alvo: { papel: 'option', nome: 'Confirmada' }, seguro: true, espera: 1800 },
      ],
      titulo: 'Entrada confirmada',
      texto: 'Pronto! A compra aparece no histórico como confirmada, com o selo Compra sem nota. É só isso: foto, conferiu e confirmou.',
      fala: 'Pronto! A compra aparece no histórico como confirmada, com o selo Compra sem nota. Foi só isso: foto, conferiu, confirmou. Qualquer dúvida, é só chamar no grupo de suporte.',
      marcar: [{ alvo: { css: 'table tbody tr:first-child' }, legenda: 'Confirmada' }],
    },
  ],
};
