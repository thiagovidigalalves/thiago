module.exports = {
  id: 'receber-x-pagar-semanas', ordem: 85.71, grupo: 'Relatórios', titulo: 'Em que semana o dinheiro vai apertar?',
  assunto: { chave: ['semana que aperta','semanas que apertam','dinheiro vai faltar','falta de dinheiro','vai faltar dinheiro','semana apertada'], acoes: ['como', 'ver', 'saber', 'descobrir'], rotas: ['/relatorios/receber-x-pagar'] },
  resumo: 'Veja as semanas em que o a pagar passa o a receber, e as contas de cada uma.',
  fala: 'Oi! Aqui é o Thiago. Em poucos segundos eu te mostro como descobrir em que semana o dinheiro vai apertar.',
  passos: [{
    ir: '/relatorios/receber-x-pagar', espera: 25000, desfocarTudo: true,
    fala: 'Vai em Relatórios, Financeiro, A receber contra A pagar, e desce até Semanas que apertam. Ali aparecem as semanas em que o a pagar passa o a receber, e quanto vai faltar. Toca numa semana pra ver as contas. Qualquer dúvida, é só chamar no grupo de suporte.',
    titulo: 'Veja as semanas que apertam',
    texto: 'No menu, clique em Relatórios, Financeiro, A receber × A pagar e desça até Semanas que apertam. Ali aparecem, daqui para frente, as semanas em que o a pagar passa o a receber, com quanto vai faltar. Toque numa semana para ver as contas.',
    antes: [{ tipo: 'rolar', y: 900 }],
    marcar: [{ alvo: { texto: 'Semanas que apertam', exato: true }, legenda: 'Semanas que apertam' }],
    
  }],
};
