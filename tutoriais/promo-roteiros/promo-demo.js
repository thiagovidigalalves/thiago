// Prints da propaganda "o que está liberado" na DEMONSTRAÇÃO (venda de R$ 80 e orçamento, dados fictícios): o que precisa digitar/lançar.
// Saída: .limpo/promo-demo/passo-N.png (1 formas de pagamento · 2 documento fiscal (1 cupom, 2 nota, 3 sem) · 3 orçamento montado · 4 contas a pagar · 5 contas a receber · 6 DRE · 7 vendas com NF-e/NFC-e)
module.exports = {
  id: 'promo-demo', titulo: 'Prints da propaganda (Demonstração)', empresa: 'EMP_DEMOTHGE_STOR01', gravaDados: true, valoresReais: true,
  manter: ['Joana Exemplo', '25153507', 'FONE DE OUVIDO SEM FIO TWS M25', 'Emenda Rj45', '80'],
  passos: [
    {
      ir: '/pdv', espera: 15000, titulo: 'formas-pagamento',
      antes: [
        { tipo: 'clicar', alvo: { papel: 'button', nome: 'Nova venda' }, seguro: true, espera: 1800 },
        { tipo: 'clicar', alvo: { placeholder: 'Código ou produto' }, seguro: true, espera: 600 },
        { tipo: 'preencher', alvo: { placeholder: 'Código ou produto' }, valor: '25153507', espera: 800 },
        { tipo: 'tecla', tecla: 'Enter', espera: 2500 },
        { tipo: 'tecla', tecla: 'F9', espera: 2500 },
        { tipo: 'preencher', alvo: { css: 'input[data-payment-amount]' }, valor: '80' },
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Dinheiro/ }, seguro: true, espera: 1500 },
      ],
      depois: [{ tipo: 'tecla', tecla: 'Enter', espera: 6000 }],
    },
    {
      titulo: 'documento-fiscal',
      depois: [
        { tipo: 'tecla', tecla: '3', espera: 2500 },
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Não imprimir/ }, seguro: true, opcional: true, espera: 2500 },
      ],
    },
    {
      ir: '/cadastros/orcamentos', espera: 9000, titulo: 'orcamento-montado',
      antes: [
        { tipo: 'clicar', alvo: { papel: 'button', nome: 'Novo orçamento' }, seguro: true, espera: 1800 },
        { tipo: 'preencher', alvo: { placeholder: 'Buscar cliente por nome ou CPF/CNPJ', dentro: 'dialog' }, valor: 'Joana Exemplo', espera: 2500 },
        { tipo: 'esperar', alvo: { css: 'button:has(span:text-is("Joana Exemplo"))', dentro: 'dialog' }, espera: 300 },
        { tipo: 'clicar', alvo: { css: 'button:has(span:text-is("Joana Exemplo"))', dentro: 'dialog' }, seguro: true, espera: 1500 },
        { tipo: 'preencher', alvo: { placeholder: 'Buscar produto por nome ou código', dentro: 'dialog' }, valor: 'TWS M25', espera: 1500 },
        { tipo: 'esperar', alvo: { css: 'button:has-text("TWS M25"):not(.orc-cadastrar-rapido)', dentro: 'dialog' }, espera: 300 },
        { tipo: 'clicar', alvo: { css: 'button:has-text("TWS M25"):not(.orc-cadastrar-rapido)', dentro: 'dialog' }, seguro: true, espera: 1200 },
        { tipo: 'preencher', alvo: { placeholder: 'Buscar produto por nome ou código', dentro: 'dialog' }, valor: 'Emenda Rj45', espera: 1500 },
        { tipo: 'esperar', alvo: { css: 'button:has(span:text-matches("^Emenda Rj45"))', dentro: 'dialog' }, espera: 300 },
        { tipo: 'clicar', alvo: { css: 'button:has(span:text-matches("^Emenda Rj45"))', dentro: 'dialog' }, seguro: true, espera: 1200 },
      ],
    },
    { ir: '/financeiro/contas-pagar', espera: 12000, titulo: 'contas-pagar', antes: [{ tipo: 'esperar', alvo: { css: 'tbody tr' }, limite: 60000, espera: 1500 }] },
    { ir: '/financeiro/contas-receber', espera: 12000, titulo: 'contas-receber', antes: [{ tipo: 'esperar', alvo: { css: 'tbody tr' }, limite: 60000, espera: 1500 }] },
    { ir: '/relatorios/dre', espera: 14000, titulo: 'dre' },
    { ir: '/vendas', espera: 14000, titulo: 'vendas', antes: [{ tipo: 'esperar', alvo: { css: 'button:has-text("NF-e")' }, limite: 60000, espera: 1500 }] },
  ],
};
