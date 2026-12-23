// TH Pet: Hoje na loja (só leitura). Empresa de demonstração do Pet Shop. Textos copiados da tela em 24/12/2026.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
module.exports = {
  id: 'pet-hoje-na-loja',
  ordem: 86.1,
  grupo: 'TH Pet',
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Hoje na loja: acompanhe o banho e a tosa de cada pet',
  resumo: 'Um quadro com os pets do dia, separados por etapa: chegou, no banho, na tosa, em atendimento e pronto. Mude a etapa, anote a chegada e avise o dono com um toque.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar o Hoje na loja, a tela que você vai usar o dia inteiro no pet shop. Bora lá!',
  assunto: { chave: ['hoje na loja', 'etapa do banho', 'banho e tosa', 'avisar o dono do pet', 'pet pronto', 'checklist do pet', 'quadro do dia', 'pet shop'], acoes: ['como', 'usar', 'avisar', 'mudar', 'acompanhar'], rotas: ['/petshop/hoje'] },
  passos: [
    {
      ir: '/petshop/hoje', espera: 12000,
      fala: 'Aqui no Hoje na loja você vê todos os pets do dia. Eles ficam em colunas, uma pra cada etapa: Chegou, No banho, Na tosa, Em atendimento e Pronto.',
      titulo: 'Abra o Hoje na loja',
      texto: 'Abra o Hoje na loja. Ele mostra os pets do dia em colunas, uma para cada etapa: Chegou, No banho, Na tosa, Em atendimento e Pronto.',
      marcar: [{ alvo: { texto: /Hoje na loja/ }, legenda: 'Hoje na loja' }, { alvo: { texto: /^🐾 Chegou/ }, legenda: 'Etapas' }],
    },
    {
      fala: 'Cada cartão tem o nome do pet, o dono e a hora. E repara nos avisos coloridos: alergia, pet nervoso, que morde, doença. Assim quem vai atender já sabe o cuidado antes de pegar o bichinho.',
      titulo: 'Cartão do pet e avisos de cuidado',
      texto: 'Cada cartão mostra o nome do pet, o dono e a hora. Os avisos coloridos, como alergia, nervoso, morde ou doença, mostram o cuidado que o pet precisa antes do atendimento.',
      marcar: [{ alvo: { texto: /^🔴 Alergia/ }, legenda: 'Aviso de cuidado' }],
    },
    {
      fala: 'Quando o pet muda de fase, é só trocar a etapa aqui na caixinha do cartão. Ele muda de coluna sozinho.',
      titulo: 'Mude a etapa do pet',
      texto: 'Para mudar a etapa, use a caixa de escolha do cartão. O pet muda de coluna.',
      marcar: [{ alvo: { papel: 'combobox' }, legenda: 'Etapa' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Checklist' }, seguro: true, espera: 2000 }],
      fala: 'O Checklist é pra anotar a chegada. Toca no que você viu: pulgas, ferida, nó no pelo, ouvido sujo, unhas grandes. Se não marcar nada, está tudo certo. Se quiser, escreve uma observação e salva.',
      titulo: 'Anote a chegada no Checklist',
      texto: 'Clique em Checklist para anotar como o pet chegou. Toque no que você viu: pulgas ou carrapatos, ferida, nó no pelo, ouvido sujo, unhas grandes, problema nos olhos, bravo ou morde, deixou coleira. Nada marcado significa que está tudo certo. Escreva uma observação, se quiser, e clique em Salvar.',
      marcar: [{ alvo: { texto: /Chegada de/ }, legenda: 'Chegada' }, { alvo: { texto: 'Pulgas ou carrapatos', exato: true }, legenda: 'Toque no que viu' }],
    },
    {
      antes: [{ tipo: 'tecla', tecla: 'Escape' }],
      fala: 'Pra avisar o dono, é o botão azul, Avisar o cliente. Ele manda a mensagem pelo WhatsApp, por exemplo, que o pet está pronto. E o Abrir ou entregar leva pra ordem de serviço, pra cobrar e entregar o pet.',
      titulo: 'Avise o dono e entregue',
      texto: 'O botão azul Avisar o cliente manda a mensagem pelo WhatsApp para o dono do pet. O botão Abrir / entregar abre a ordem de serviço para cobrar e entregar o pet.',
      marcar: [{ alvo: { papel: 'button', nome: 'Avisar o cliente' }, legenda: 'Avisar o dono' }, { alvo: { papel: 'button', nome: 'Abrir / entregar' }, legenda: 'Cobrar e entregar' }],
    },
    {
      fala: 'E se chegou um pet que não estava na agenda, é só clicar em Nova consulta ou banho, lá em cima. Pronto, agora você sabe usar o Hoje na loja. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Pet que chegou sem agendar',
      texto: 'Chegou um pet sem agendar? Clique em + Nova consulta / banho, no alto da tela, e coloque o pet no quadro.' + FIM,
      marcar: [{ alvo: { papel: 'button', nome: 'Nova consulta / banho' }, legenda: 'Novo atendimento' }],
    },
  ],
};
