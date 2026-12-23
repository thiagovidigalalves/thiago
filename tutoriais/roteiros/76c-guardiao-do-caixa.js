// Guardião do Caixa (pedido do dono, 23/12/2026): compara cada dia com o normal de cada pessoa e mostra só o que saiu fora.
// TUTORIAL = sempre PAISAGEM. Só administrador vê. Na Demonstração os sinais são "Exemplos da demonstração" (não têm Foi normal/Anotar):
// por isso o robô só olha, abre a prova e a configuração. NUNCA clica em Salvar da configuração.
module.exports = {
  id: 'guardiao-do-caixa',
  ordem: 76.5,
  grupo: 'Relatórios',
  titulo: 'Guardião do Caixa: o que saiu do normal',
  resumo: 'O sistema compara cada dia do caixa com o normal de cada pessoa e mostra só o que saiu fora: vendas excluídas, descontos altos, retiradas sem motivo. Com a prova de cada sinal.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar o Guardião do Caixa: ele vigia o caixa pra você, e só avisa quando alguma coisa sai do normal. Bora lá!',
  gravaDados: false,
  valoresReais: true, // os valores dos exemplos da demonstração são fictícios e batem com a faixa (embaralhar quebra a soma)
  borrar: 'input[inputmode="tel"]', // número de WhatsApp que recebe os avisos
  empresa: 'EMP_DEMOTHGE_STOR01',
  antesDeComecar: 'O Guardião é liberado por empresa e só o administrador vê. Se não aparecer em Relatórios, Caixas, chame o suporte.',
  assunto: { chave: ['guardião do caixa', 'guardiao do caixa', 'vigiar o caixa', 'desconto alto', 'venda excluída', 'retirada sem motivo', 'sinal no caixa', 'funcionário mexendo no caixa', 'furo no caixa'], acoes: ['ver', 'conferir', 'configurar', 'ligar', 'como'], rotas: ['/relatorios/guardiao-caixa'] },
  passos: [
    {
      ir: '/relatorios/guardiao-caixa', espera: 9000,
      titulo: 'Abra o Guardião do Caixa',
      texto: 'No menu, clique em Relatórios, Caixas, Guardião do Caixa. Ele compara cada dia com o normal de cada pessoa e mostra só o que saiu fora. É um sinal pra você conferir, não prova de erro.',
      fala: 'No menu, clica em Relatórios, Caixas, Guardião do Caixa. Ele compara cada dia com o normal de cada pessoa, e mostra só o que saiu fora. É um sinal pra você conferir. Não é prova de erro.',
      marcar: [{ alvo: { papel: 'heading', nome: /Guardião do Caixa/ }, legenda: 'Guardião do Caixa' }],
    },
    {
      titulo: 'Quantos sinais tem pra conferir',
      texto: 'A faixa colorida resume tudo. Verde, tudo certo no caixa. Laranja ou vermelha, tem sinais pra conferir, e ela mostra quanto dinheiro está envolvido.',
      fala: 'A faixa colorida resume tudo. Verde, tudo certo no caixa. Laranja ou vermelha, tem sinais pra conferir, e ela já mostra quanto dinheiro está envolvido.',
      marcar: [{ alvo: { texto: /sinais? para conferir|Tudo certo no caixa/ }, legenda: 'Resumo' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: /Descontos/ }, seguro: true, espera: 1500 }],
      titulo: 'Filtre por tipo',
      texto: 'Os botões separam por tipo: vendas excluídas, descontos fora do normal e retiradas sem motivo escrito. Clique num tipo pra ver só ele. Clique em Todos pra voltar.',
      fala: 'Os botões separam por tipo. Vendas excluídas, descontos fora do normal, e retiradas sem motivo escrito. Clica num tipo pra ver só ele. E em Todos, pra voltar.',
      marcar: [
        { alvo: { papel: 'button', nome: /Exclusões/ }, legenda: 'Exclusões' },
        { alvo: { papel: 'button', nome: /Descontos/ }, legenda: 'Descontos' },
        { alvo: { papel: 'button', nome: /Retiradas/ }, legenda: 'Retiradas' },
      ],
      depois: [{ tipo: 'clicar', alvo: { papel: 'button', nome: /^Todos/ }, seguro: true, espera: 1200 }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Ver a prova' }, seguro: true, espera: 1500 }],
      titulo: 'Veja a prova',
      texto: 'Cada sinal diz quem fez, quando e quanto. Clique em Ver a prova e aparecem as vendas ou os movimentos, com número, hora e valor. Assim você confere sem adivinhar.',
      fala: 'Cada sinal diz quem fez, quando, e quanto. Clica em Ver a prova, e aparecem as vendas ou os movimentos, com número, hora e valor. Assim você confere, sem ficar adivinhando.',
      marcar: [
        { alvo: { papel: 'button', nome: 'Ver a prova' }, legenda: 'Ver a prova' },
        { alvo: { texto: /Olhe primeiro/ }, legenda: 'Mais importante' },
      ],
      dica: 'A etiqueta "Olhe primeiro" aparece nos sinais mais fortes.',
    },
    {
      titulo: 'Foi normal, Já conferi ou Anotar',
      texto: 'Nos sinais de verdade aparecem três botões. Foi normal: o Guardião aprende e só avisa de novo se passar bem disso. Já conferi: marca como visto. Anotar: guarda o que aconteceu naquele sinal. E se errar, é só Desfazer.',
      fala: 'Nos sinais de verdade, aparecem três botões. Foi normal: o Guardião aprende, e só avisa de novo se passar bem disso. Já conferi: marca como visto. E Anotar: guarda o que aconteceu. Se errou, é só Desfazer.',
      marcar: [{ alvo: { texto: /Exemplos da demonstração/ }, legenda: 'Aqui são exemplos' }],
      atencao: 'Aqui na demonstração os sinais são só exemplos e não têm esses botões. Na sua empresa eles aparecem em cada sinal.',
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Configurar' }, seguro: true, espera: 1500 }],
      titulo: 'Configure o Guardião',
      texto: 'Em Configurar você liga o Guardião, escolhe se avisa no WhatsApp, quanto avisar e o que vigiar. Ele confere de hora em hora, das sete da manhã às dez da noite.',
      fala: 'Em Configurar, você liga o Guardião, escolhe se ele avisa no WhatsApp, quanto avisar, e o que vigiar. Ele confere de hora em hora, das sete da manhã às dez da noite.',
      marcar: [
        { alvo: { texto: 'Guardião ligado', exato: true }, legenda: 'Ligar' },
        { alvo: { texto: 'Avisar no WhatsApp', exato: true }, legenda: 'WhatsApp' },
        { alvo: { texto: 'Quanto avisar', exato: true }, legenda: 'Quanto avisar' },
        { alvo: { texto: 'O que vigiar', exato: true }, legenda: 'O que vigiar' },
      ],
      borrar: 'input[inputmode="tel"]',
      dica: 'Escolha o WhatsApp que recebe (até dois números). Vazio, vai pro número do Resumo do dia. No máximo três avisos por dia.',
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Configurar' }, seguro: true, espera: 800 }],
      titulo: 'Conferir agora',
      texto: 'Quer ver na hora? Clique em Conferir agora. O Guardião confere o caixa e avisa se achou algum sinal novo.',
      fala: 'Quer ver na hora? Clica em Conferir agora. O Guardião confere o caixa, e avisa se achou algum sinal novo. Qualquer dúvida, é só chamar no grupo de suporte.',
      marcar: [{ alvo: { papel: 'button', nome: 'Conferir agora' }, legenda: 'Conferir agora' }],
    },
  ],
};
