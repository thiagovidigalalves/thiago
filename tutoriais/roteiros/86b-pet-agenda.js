// TH Pet: Agenda do pet, aberta pelo PDV (só leitura). Demonstração do Pet Shop. Textos copiados da tela em 24/12/2026.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
module.exports = {
  id: 'pet-agenda',
  ordem: 86.2,
  grupo: 'TH Pet',
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Agenda do pet: quem vem, que horas e para quê',
  resumo: 'A agenda do pet shop pelo caixa: a semana com os pets de cada dia, a hora, o serviço, a etapa e os avisos de cuidado. Os banhos dos pacotes aparecem sozinhos.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar a Agenda do pet shop, pra você saber quem vem, a que horas e pra quê. Bora lá!',
  assunto: { chave: ['agenda do pet', 'agenda pet', 'agendar banho', 'agendar tosa', 'agendar consulta', 'horario do pet', 'quem vem hoje', 'agenda do pet shop'], acoes: ['como', 'agendar', 'marcar', 'ver', 'usar'], rotas: ['/pdv'] },
  passos: [
    {
      ir: '/pdv', espera: 30000,
      fala: 'No caixa do pet shop, além de vender, você tem os botões do dia a dia: Hoje na loja, Agenda, Pets, Pacotes e outros. A gente vai na Agenda.',
      titulo: 'Abra o PDV e escolha a Agenda',
      texto: 'No menu, clique em Comercial, PDV. No caixa do pet shop, clique no botão Agenda.',
      marcar: [{ alvo: { papel: 'button', nome: 'Agenda' }, legenda: 'Agenda' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Agenda' }, seguro: true, espera: 6000 }],
      fala: 'Em cima você vê a semana. Cada dia mostra quantos pets estão marcados. É só clicar no dia que você quer ver, ou escolher a data direto aqui do lado.',
      titulo: 'A semana e o dia',
      texto: 'A Agenda mostra a semana. Cada dia mostra quantos pets estão marcados. Clique no dia que quer ver, ou escolha a data no campo ao lado. Os banhos dos pacotes aparecem sozinhos.',
      marcar: [{ alvo: { texto: /Quem vem, que horas e para quê/ }, legenda: 'Agenda do pet' }, { alvo: { texto: 'Dom', exato: true }, legenda: 'Semana' }],
    },
    {
      fala: 'Embaixo ficam os pets do dia, em ordem de hora. Em cada um tem o nome do pet, o serviço, o dono e a etapa. E em vermelho e amarelo, os avisos de cuidado, tipo alergia, que morde ou doença.',
      titulo: 'Os pets do dia',
      texto: 'Embaixo ficam os pets do dia, em ordem de hora. Cada um mostra o nome, o serviço, o dono, a etapa e os avisos de cuidado, como alergia, morde ou doença.',
      marcar: [{ alvo: { texto: /Alergia/ }, legenda: 'Aviso de cuidado' }],
    },
    {
      fala: 'Do lado direito, você muda a etapa do pet: marcado, no banho, na tosa, em atendimento ou pronto. E o botão Abrir leva pra ordem de serviço dele.',
      titulo: 'Etapa e ordem de serviço',
      texto: 'Do lado direito, escolha a etapa do pet: Marcado / chegou, No banho, Na tosa, Em atendimento ou Pronto. O botão Abrir leva para a ordem de serviço dele.',
      marcar: [{ alvo: { papel: 'combobox' }, legenda: 'Etapa' }, { alvo: { papel: 'button', nome: 'Abrir' }, legenda: 'Abrir a OS' }],
    },
    {
      fala: 'Pra marcar um horário novo, é o botão Agendar. E se for um compromisso seu, tipo ir no fornecedor, tem o botão Compromisso. Pronto, agora você sabe usar a Agenda. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Agendar um pet ou um compromisso',
      texto: 'Para marcar um horário novo, clique em + Agendar. Para anotar um compromisso seu, como visitar um fornecedor, clique em Compromisso.' + FIM,
      marcar: [{ alvo: { papel: 'button', nome: 'Agendar' }, legenda: 'Marcar horário' }, { alvo: { papel: 'button', nome: 'Compromisso' }, legenda: 'Compromisso' }],
    },
  ],
};
