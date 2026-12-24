// TH Pet: IA Pet (texto de promoção e resumo do pet). Só leitura: não clica em Escrever nem Resumir.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
module.exports = {
  id: 'pet-ia',
  ordem: 86.8,
  grupo: 'TH Pet',
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'IA Pet: texto de promoção e resumo do pet para o atendimento',
  resumo: 'A IA escreve o rascunho do post ou da mensagem de promoção e faz o resumo do pet para o atendimento. Você sempre confere antes de usar.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar a IA Pet: ela escreve a sua promoção pra você e ainda faz o resumo do pet na hora do atendimento. Bora lá!',
  assunto: { chave: ['ia pet', 'inteligência artificial pet', 'texto de promoção', 'post de promoção', 'mensagem de promoção', 'resumo do pet', 'ia escreve', 'promoção pet shop', 'status do whatsapp pet'], acoes: ['como', 'escrever', 'criar', 'resumir', 'usar'], rotas: ['/petshop/ia'] },
  passos: [
    {
      ir: '/petshop/ia', espera: 30000,
      fala: 'Vai em Comercial, IA Pet. Olha o aviso aqui em cima: a IA escreve só o rascunho, e você confere antes de usar. O nome e o telefone do dono nunca vão pra IA, então é seguro. E tem o limite de quarenta usos por dia.',
      titulo: 'Abra a IA Pet',
      texto: 'No menu, clique em Comercial, IA Pet. A IA escreve só o rascunho, e você confere antes de usar. O nome e o telefone do dono nunca vão para a IA. O limite é de 40 usos por dia.',
      marcar: [
        { alvo: { texto: /IA Pet/ }, legenda: 'IA Pet' },
        { alvo: { texto: /A IA escreve o rascunho/ }, legenda: 'Você sempre confere' },
        { alvo: { texto: /nunca vão para a IA/ }, legenda: 'Dados do dono protegidos' },
      ],
    },
    {
      fala: 'No primeiro quadro, Post ou mensagem de promoção. Escreve a ideia, tipo banho com dez por cento de desconto toda terça. Escolhe onde vai usar: WhatsApp, Instagram ou Status do WhatsApp. E clica em Escrever. Em segundos você tem o texto pronto, com o jeito certo de cada lugar.',
      titulo: 'Peça um texto de promoção',
      texto: 'No quadro Post ou mensagem de promoção, escreva a ideia (por exemplo: banho com 10% de desconto toda terça). Escolha onde vai usar: WhatsApp, Instagram ou Status do WhatsApp. Clique em Escrever. Confira o rascunho antes de postar.',
      marcar: [
        { alvo: { placeholder: /banho com 10% de desconto/ }, legenda: 'Escreva a ideia' },
        { alvo: { css: 'main select >> visible=true' }, legenda: 'WhatsApp, Instagram ou Status' },
        { alvo: { texto: /Escrever/ }, legenda: 'Escrever' },
      ],
    },
    {
      fala: 'No segundo quadro, o Resumo do pet para o atendimento. Escolhe o dono, escolhe o pet, e clica em Resumir. A IA lê o histórico dele, vacinas, banhos, consultas, e te entrega um resumo rápido pra você atender sabendo de tudo. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Resuma o pet na hora do atendimento',
      texto: 'No quadro Resumo do pet para o atendimento, escolha o dono, escolha o pet e clique em Resumir. A IA lê o histórico do pet (vacinas, banhos, consultas) e entrega um resumo rápido para você atender sabendo de tudo.' + FIM,
      marcar: [
        { alvo: { texto: /Resumo do pet para o atendimento/ }, legenda: 'Resumo do pet' },
        { alvo: { css: 'main select >> visible=true >> nth=1' }, legenda: 'Escolha o dono' },
        { alvo: { texto: /Resumir/ }, legenda: 'Resumir' },
      ],
    },
  ],
};
