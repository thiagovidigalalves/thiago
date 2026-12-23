// Relatório A receber × A pagar (só leitura). Textos copiados da tela em 24/12/2026.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
module.exports = {
  id: 'receber-x-pagar',
  ordem: 85.7,
  grupo: 'Relatórios',
  titulo: 'A receber × A pagar: o que entra e o que sai',
  resumo: 'Veja mês a mês o que você tem a receber e a pagar, o saldo acumulado e as semanas em que o dinheiro aperta, com a previsão das contas fixas.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar o relatório A receber contra A pagar, pra você saber se o dinheiro vai dar. Bora lá!',
  assunto: { chave: ['receber x pagar', 'a receber e a pagar', 'previsao financeira', 'saldo do mes', 'semanas que apertam', 'fluxo previsto', 'o que entra e o que sai'], acoes: ['ver', 'como', 'saber', 'conferir', 'prever'], rotas: ['/relatorios/receber-x-pagar'] },
  passos: [
    {
      ir: '/relatorios/receber-x-pagar', espera: 25000,
      desfocarTudo: true,
      fala: 'Vai em Relatórios, Financeiro, A receber contra A pagar. Aqui você vê o que entrou e saiu nos meses passados e a previsão dos próximos, já com as contas fixas.',
      titulo: 'Abra o relatório A receber × A pagar',
      texto: 'No menu, clique em Relatórios, Financeiro, A receber × A pagar. Ele mostra o que entrou e saiu nos meses passados e a previsão dos próximos, com as contas fixas.',
      marcar: [{ alvo: { papel: 'heading', nome: /A receber × A pagar/ }, legenda: 'Relatório' }],
    },
    {
      desfocarTudo: true,
      fala: 'Em cima você escolhe o período, se quer ver por mês ou por semana, e dá pra filtrar por plano de contas ou por cliente e fornecedor. E tem a chave das contas fixas previstas.',
      titulo: 'Escolha o período e os filtros',
      texto: 'Em Período escolha quantos meses olhar, para trás e para a frente. Em Ver escolha Por mês ou Por semana. Dá pra filtrar por Plano de contas e por Fornecedor / cliente. A chave Contas fixas previstas inclui no gráfico as contas que se repetem.',
      marcar: [
        { alvo: { rotulo: 'Período' }, legenda: 'Período' },
        { alvo: { papel: 'button', nome: 'Por semana', exato: true }, legenda: 'Mês ou semana' },
        { alvo: { rotulo: 'Plano de contas' }, legenda: 'Plano de contas' },
        { alvo: { texto: 'Contas fixas previstas', exato: true }, legenda: 'Contas fixas' },
      ],
    },
    {
      desfocarTudo: true,
      fala: 'Os quatro quadros resumem tudo. Quanto você tem a receber, quanto tem a pagar, o saldo do período, e como vai ser o próximo mês.',
      titulo: 'Os quatro quadros',
      texto: 'Os quatro quadros resumem o período: A receber, A pagar, o Saldo do período e o Próximo mês. Em cada um aparece quanto já foi recebido ou pago e quanto ainda está em aberto.',
      marcar: [
        { alvo: { texto: 'A receber', exato: true }, legenda: 'A receber' },
        { alvo: { texto: 'A pagar', exato: true }, legenda: 'A pagar' },
        { alvo: { texto: 'Saldo do período', exato: true }, legenda: 'Saldo' },
        { alvo: { texto: /^Próximo mês/ }, legenda: 'Próximo mês' },
      ],
    },
    {
      desfocarTudo: true,
      fala: 'Esse aviso amarelo mostra as contas vencidas antes do período, que ainda estão em aberto. Elas ficam fora do gráfico, mas contam como dinheiro parado.',
      titulo: 'Contas vencidas fora do gráfico',
      texto: 'O aviso amarelo mostra as contas vencidas antes do período que ainda estão em aberto, a receber e a pagar. Elas ficam fora do gráfico.',
      marcar: [{ alvo: { texto: /^Vencidas antes de/ }, legenda: 'Vencidas em aberto' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Ver como tabela' }, seguro: true, espera: 2500 }],
      depois: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Ver gráfico' }, seguro: true, espera: 1500 }],
      desfocarTudo: true,
      fala: 'No gráfico, a cor cheia é o que já aconteceu, e o listrado é a previsão. A linha é o saldo acumulado. Se preferir números, clica em Ver como tabela.',
      titulo: 'O gráfico e a tabela',
      texto: 'No gráfico, a cor cheia é o que já aconteceu e o listrado é a previsão. A linha é o saldo acumulado. Clique em Ver como tabela para ver mês a mês: A receber, Recebido, A pagar, Pago, Saldo e Acumulado. Ver gráfico volta.',
      marcar: [
        { alvo: { texto: /^Por mês: a receber/ }, legenda: 'Gráfico' },
        { alvo: { papel: 'button', nome: 'Ver gráfico' }, legenda: 'Voltar ao gráfico' },
      ],
    },
    {
      antes: [{ tipo: 'rolar', y: 900 }],
      desfocarTudo: true,
      fala: 'Mais embaixo, as despesas por categoria mostram onde o dinheiro vai. E as semanas que apertam são aquelas em que o a pagar passa o a receber. Toca numa pra ver as contas. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Despesas por categoria e semanas que apertam',
      texto: 'Despesas por categoria mostra onde o dinheiro vai, e a porcentagem compara o próximo mês com a média dos 3 anteriores. Semanas que apertam mostra, daqui para frente, as semanas em que o a pagar passa o a receber. Toque numa para ver as contas.' + FIM,
      marcar: [
        { alvo: { texto: 'Despesas por categoria', exato: true }, legenda: 'Despesas' },
        { alvo: { texto: 'Semanas que apertam', exato: true }, legenda: 'Semanas que apertam' },
      ],
    },
  ],
};
