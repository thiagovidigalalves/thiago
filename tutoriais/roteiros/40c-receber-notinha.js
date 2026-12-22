// Como recebo a notinha do cliente? (pedido do dono, 22/12/2026). VÍDEO CURTO, PAISAGEM, feito DE VERDADE na Demonstração.
// Mostra os 3 jeitos de receber no caixa (F1 Recebimentos): tudo de uma vez, só algumas parcelas, e uma parte agora
// com o resto no crediário. Clientes fictícios criados só para este vídeo: Carlos (1 notinha de R$ 200), Rafael
// (3 parcelas de R$ 100) e Telma (1 notinha de R$ 300). PARA REGRAVAR: recriar essas notinhas (FinanceAccount, tipo
// "receber", origem "manual", vencimento futuro, sem juros) porque a gravação dá baixa nelas.
// O PDV pergunta "Quem recebeu?" depois do F9: a tecla 1 escolhe o primeiro vendedor da lista.
const abrirRecebimentos = (nome) => [
  { tipo: 'tecla', tecla: 'F1', espera: 3500 },
  { tipo: 'preencher', alvo: { placeholder: 'Nome, telefone, CPF/CNPJ ou endereço...', dentro: 'dialog' }, valor: nome, espera: 3000 },
  { tipo: 'clicar', alvo: { papel: 'button', nome: new RegExp('^' + nome), dentro: 'dialog' }, seguro: true, espera: 3500 },
];
const marcarTodas = { tipo: 'clicar', alvo: { css: 'div:has(> span:text("Marcar todas as parcelas")) input[type=checkbox]', dentro: 'dialog' }, seguro: true, forcar: true, espera: 1200 };
const enviarAoCaixa = { tipo: 'clicar', alvo: { papel: 'button', nome: /Enviar ao caixa/, dentro: 'dialog' }, espera: 3000 };
const receberEmDinheiro = [
  { tipo: 'tecla', tecla: 'F9', espera: 2500 },
  { tipo: 'tecla', tecla: '1', espera: 2500 },
  { tipo: 'clicar', alvo: { papel: 'button', nome: /Dinheiro/ }, seguro: true, espera: 1500 },
];
const finalizar = [
  { tipo: 'tecla', tecla: 'Enter', espera: 3000 },
  { tipo: 'esperar', alvo: { papel: 'button', nome: /Não imprimir/ }, limite: 8000, espera: 600 },
  { tipo: 'clicar', alvo: { papel: 'button', nome: /Não imprimir/ }, seguro: true, opcional: true, espera: 2000 },
];

module.exports = {
  id: 'receber-notinha',
  ordem: 40.5,
  grupo: 'Financeiro',
  titulo: 'Como receber a notinha do cliente no caixa',
  resumo: 'No caixa, F1 Recebimentos: receba tudo, só algumas parcelas ou uma parte agora e o resto no crediário.',
  fala: 'Oi! Aqui é o Thiago. Vou te mostrar como receber a notinha do cliente no caixa: tudo, só algumas parcelas, ou só um pouco agora.',
  gravaDados: true,
  valoresReais: true,
  manter: ['Carlos Exemplo', 'Telma Exemplo', 'Valdir Exemplo', 'Notinha: Troca de tela do celular', 'Notinha: Notebook com SSD novo', 'Notinha: Impressora e cartuchos', '200,00', '300,00', '100,00'],
  empresa: 'EMP_DEMOTHGE_STOR01',
  assunto: {
    chave: ['notinha', 'nota do cliente', 'receber', 'recebimento', 'recebimentos', 'fiado', 'crediário', 'crediario', 'parcela', 'parcial', 'devendo', 'cliente pagar'],
    acoes: ['receber', 'recebo', 'recebe', 'baixa', 'dar baixa', 'pagar', 'paga', 'pagou', 'quitar', 'cobrar', 'como'],
    rotas: ['/pdv'],
  },
  antesDeComecar: 'Para ver tudo o que um cliente deve sem abrir o caixa, use Financeiro, Contas a Receber.',
  passos: [
    {
      ir: '/pdv',
      espera: 20000,
      antes: abrirRecebimentos('Carlos Exemplo'),
      titulo: 'Abra Recebimentos (F1)',
      texto: 'No caixa, aperta F1, Recebimentos. Digita o nome do cliente e clica nele. Aparecem as notinhas dele.',
      fala: 'No caixa, aperta F1, Recebimentos. Digita o nome do cliente e clica nele. Aparecem as notinhas dele.',
      marcar: [{ alvo: { texto: 'Notinha: Troca de tela do celular', exato: true, dentro: 'dialog' }, legenda: 'A notinha dele' }],
    },
    {
      antes: [marcarTodas],
      titulo: 'Jeito 1: receber tudo',
      texto: 'Primeiro jeito: marca a notinha e clica em Enviar ao caixa. Se preferir, o Gerar Pix manda um Pix com esse valor.',
      fala: 'Primeiro jeito: marca a notinha e clica em Enviar ao caixa. Se preferir, o Gerar Pix manda um Pix com esse valor.',
      marcar: [
        { alvo: { papel: 'button', nome: /Gerar Pix/, dentro: 'dialog' }, legenda: 'Pix' },
        { alvo: { papel: 'button', nome: /Enviar ao caixa/, dentro: 'dialog' }, legenda: 'Enviar ao caixa' },
      ],
      depois: [enviarAoCaixa],
    },
    {
      antes: receberEmDinheiro,
      titulo: 'Escolha a forma e confirme',
      texto: 'Aperta F9, escolhe quem recebeu e a forma de pagamento. Enter, e a notinha tá paga.',
      fala: 'Aperta F9, escolhe quem recebeu e a forma de pagamento. Enter, e a notinha tá paga.',
      marcar: [{ alvo: { papel: 'button', nome: /Dinheiro/ }, legenda: 'Forma' }],
      depois: finalizar,
    },
    {
      antes: abrirRecebimentos('Valdir Exemplo'),
      titulo: 'Jeito 2: só algumas parcelas',
      texto: 'Segundo jeito: ele tem três parcelas, mas hoje só paga a primeira. No F1, escolhe o cliente e marca só essa parcela.',
      fala: 'Segundo jeito: ele tem três parcelas, mas hoje só paga a primeira. No F1, escolhe o cliente e marca só essa parcela.',
      marcar: [{ alvo: { css: '.pdv-receivables-installment:has-text("1/3")', dentro: 'dialog' }, legenda: 'Só esta' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { css: '.pdv-receivables-installment:has-text("1/3") input[type=checkbox]', dentro: 'dialog' }, seguro: true, forcar: true, espera: 1200 }],
      titulo: 'Envie só essa parcela',
      texto: 'Envia ao caixa, F9, forma de pagamento e Enter. As outras duas continuam em aberto.',
      fala: 'Envia ao caixa, F9, forma de pagamento e Enter. As outras duas continuam em aberto.',
      marcar: [{ alvo: { papel: 'button', nome: /Enviar ao caixa/, dentro: 'dialog' }, legenda: 'Enviar ao caixa' }],
      depois: [enviarAoCaixa, ...receberEmDinheiro, ...finalizar],
    },
    {
      antes: [...abrirRecebimentos('Telma Exemplo'), marcarTodas, enviarAoCaixa, { tipo: 'tecla', tecla: 'F9', espera: 2500 }, { tipo: 'tecla', tecla: '1', espera: 2500 }],
      titulo: 'Jeito 3: pagar só um pouco agora',
      texto: 'Terceiro jeito: a cliente só pode pagar um pouco hoje. Marca a notinha, envia ao caixa, aperta F9 e digita o valor que ela deu, aqui cem reais.',
      fala: 'Terceiro jeito: a cliente só pode pagar um pouco hoje. Marca a notinha, envia ao caixa, aperta F9 e digita o valor que ela deu, aqui cem reais.',
      marcar: [{ alvo: { css: 'input[data-payment-amount="true"]' }, legenda: 'Quanto recebeu' }],
    },
    {
      antes: [
        { tipo: 'preencher', alvo: { css: 'input[data-payment-amount="true"]' }, valor: '100', espera: 800 },
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Dinheiro/ }, seguro: true, espera: 1500 },
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Crediário/ }, seguro: true, espera: 2000 },
      ],
      titulo: 'O resto vai pro crediário',
      texto: 'Escolhe dinheiro e manda o que falta pro Crediário, com a data combinada. Confirma.',
      fala: 'Escolhe dinheiro e manda o que falta pro Crediário, com a data combinada. Confirma.',
      marcar: [
        { alvo: { texto: 'Falta pagar', exato: true }, legenda: 'Falta' },
        { alvo: { texto: '1º vencimento', exato: true }, legenda: 'Nova data' },
      ],
      depois: [
        { tipo: 'tecla', tecla: 'Enter', espera: 3000 },
        { tipo: 'esperar', alvo: { papel: 'button', nome: /Não assinar/ }, limite: 8000, espera: 600 },
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Não assinar/ }, seguro: true, opcional: true, espera: 2500 },
        { tipo: 'esperar', alvo: { papel: 'button', nome: /Não imprimir/ }, limite: 8000, espera: 600 },
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Não imprimir/ }, seguro: true, opcional: true, espera: 2000 },
        { tipo: 'esperar', alvo: { papel: 'button', nome: /Não enviar/ }, limite: 8000, espera: 600 },
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Não enviar/ }, seguro: true, opcional: true, espera: 2000 },
      ],
    },
    {
      ir: '/financeiro/contas-receber',
      semMenu: true,
      espera: 6000,
      antes: [
        { tipo: 'clicar', alvo: { papel: 'button', nome: 'Limpar' }, seguro: true, espera: 2500 },
        { tipo: 'preencher', alvo: { placeholder: 'Nome do cliente' }, valor: 'Telma Exemplo', espera: 3000 },
        { tipo: 'clicar', alvo: { papel: 'button', nome: /^Telma Exemplo/ }, seguro: true, espera: 3500 },
      ],
      titulo: 'Confira em Contas a Receber',
      texto: 'Em Contas a Receber, o que falta ficou numa nova notinha, com a data combinada.',
      fala: 'Em Contas a Receber, o que falta ficou numa nova notinha, com a data combinada.',
      marcar: [{ alvo: { texto: 'Reparcelamento RP', dentro: undefined }, legenda: 'O que falta' }],
    },
  ],
};
