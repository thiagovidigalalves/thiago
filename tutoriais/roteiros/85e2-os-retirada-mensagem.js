module.exports = {
  id: 'os-retirada-mensagem', ordem: 85.31, grupo: 'WhatsApp', titulo: 'Como avisar o cliente que a OS está pronta', valoresReais: true,
  assunto: { chave: ['aviso os pronta','avisar cliente os','mensagem os pronta','link da os'], acoes: ['como', 'fazer', 'ver', 'mandar', 'avisar'], rotas: ['/relatorios/servicos/os-retirada'] },
  resumo: 'Veja a mensagem pronta com o link da OS e mande pelo WhatsApp.',
  desfocarTudo: true,
      borrar: '.divide-y span.min-w-0',
  fala: 'Oi! Aqui é o Thiago. Em poucos segundos eu te mostro como avisar o cliente que o aparelho está pronto.',
  passos: [
    { ir: '/relatorios/servicos/os-retirada', espera: 8000,
      desfocarTudo: true,
      fala: 'Vai em Relatórios, Serviços, OS prontas não retiradas. Clica em Mensagem na OS do cliente e aparece o texto pronto, com o link da OS. É só abrir no WhatsApp. Qualquer dúvida, é só chamar no grupo de suporte.',
      borrar: '.fixed.inset-0.z-50 b, .fixed.inset-0.z-50 pre, .divide-y span.min-w-0',
      titulo: 'Mande a mensagem pronta', texto: 'No menu, clique em Relatórios, Serviços, OS prontas não retiradas. Clique em Mensagem na OS do cliente: aparece o texto pronto, com o link da OS. Dali é só abrir no WhatsApp.',
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Mensagem', exato: true }, seguro: true, espera: 1500 }],
      marcar: [{ alvo: { texto: /^Mensagem para / }, legenda: 'Texto pronto' }],
      depois: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Fechar', exato: true }, seguro: true, espera: 800 }] },
  ],
};
