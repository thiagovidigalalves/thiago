module.exports = {
  id: 'receber-x-pagar-semana', ordem: 85.72, grupo: 'Relatórios', titulo: 'Como ver o a receber e a pagar por semana',
  assunto: { chave: ['por semana','a receber por semana','a pagar por semana','ver por semana','saldo da semana'], acoes: ['como', 'ver', 'saber', 'descobrir'], rotas: ['/relatorios/receber-x-pagar'] },
  resumo: 'Troque o relatório de mês para semana e veja o saldo semana a semana.',
  fala: 'Oi! Aqui é o Thiago. Vou te mostrar como ver o a receber e o a pagar semana por semana.',
  passos: [{
    ir: '/relatorios/receber-x-pagar', espera: 25000, desfocarTudo: true,
    fala: 'Vai em Relatórios, Financeiro, A receber contra A pagar. Em cima, onde diz Ver, clica em Por semana, e o gráfico e a tabela passam a mostrar semana a semana. Pra voltar, é só clicar em Por mês. Qualquer dúvida, é só chamar no grupo de suporte.',
    titulo: 'Veja por semana',
    texto: 'No menu, clique em Relatórios, Financeiro, A receber × A pagar. Em Ver, clique em Por semana: o gráfico e a tabela passam a mostrar semana a semana. Para voltar, clique em Por mês.',
    antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Por semana', exato: true }, seguro: true, espera: 2500 }],
    marcar: [{ alvo: { papel: 'button', nome: 'Por semana', exato: true }, legenda: 'Por semana' }, { alvo: { papel: 'button', nome: 'Por mês', exato: true }, legenda: 'Voltar' }],
    depois: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Por mês', exato: true }, seguro: true, espera: 1500 }],
  }],
};
