// TH Pet: Hotelzinho e creche (hospedar, boletim do dia com foto, dar saída). Só leitura: abre o formulário mas não hospeda nem salva.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
module.exports = {
  id: 'pet-hotelzinho',
  ordem: 86.5,
  grupo: 'TH Pet',
  valoresReais: true, // diárias × valor = total têm que bater
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Hotelzinho e creche: hospedar, boletim do dia e dar saída',
  resumo: 'Hospede o pet com quarto, diária, ração e remédios, mande o boletim do dia com foto para o dono e dê a saída com o total das diárias.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar o Hotelzinho e creche: como hospedar o pet, mandar o boletim do dia pro dono e dar a saída. Bora lá!',
  assunto: { chave: ['hotelzinho', 'hotel do pet', 'creche', 'hospedar pet', 'hospedagem', 'diária do pet', 'boletim do dia', 'dar saída do pet', 'pet hospedado'], acoes: ['como', 'hospedar', 'dar saída', 'mandar boletim', 'cobrar'], rotas: ['/petshop/hotel'] },
  passos: [
    {
      ir: '/petshop/hotel', espera: 25000,
      fala: 'Vai em Comercial, Hotelzinho e creche. Aqui ficam os pets hospedados agora. Cada pet tem o seu cartão, com o quarto, quem é o dono, a data que entrou e a saída prevista.',
      titulo: 'Abra o Hotelzinho e creche',
      texto: 'No menu, clique em Comercial, Hotelzinho e creche. Na aba Hospedados ficam os pets que estão na casa. Cada cartão mostra o quarto, o dono, a data de entrada e a saída prevista.',
      marcar: [
        { alvo: { papel: 'button', nome: '+ Hospedar pet' }, legenda: 'Hospedar um pet' },
        { alvo: { css: 'text=/quarto 2/ >> visible=true' }, legenda: 'Pet e quarto' },
        { alvo: { texto: /saída prevista 24\/12/ }, legenda: 'Saída prevista' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: '+ Hospedar pet' }, seguro: true, espera: 3000 }],
      fala: 'Pra hospedar, clica em Hospedar pet. Procura o pet pelo nome dele ou do dono. Marca a entrada, a saída prevista, o quarto e o valor da diária. Coloca a ração, os remédios e um contato de emergência. No fim, clica em Hospedar.',
      titulo: 'Hospede o pet',
      texto: 'Clique em + Hospedar pet. Procure o Pet pelo nome dele ou do dono. Preencha a Entrada, a Saída prevista, o Quarto / baia e a Diária (R$). Escreva a Ração e os Remédios, e o Contato de emergência com o Telefone. Clique em Hospedar.',
      marcar: [
        { alvo: { placeholder: 'Nome do pet ou do dono' }, legenda: 'Qual pet' },
        { alvo: { placeholder: 'Ex.: Baia 3' }, legenda: 'Quarto' },
        { alvo: { placeholder: 'Ex.: 80,00' }, legenda: 'Valor da diária' },
        { alvo: { papel: 'button', nome: 'Hospedar', exato: true }, legenda: 'Hospedar' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Fechar' }, seguro: true, espera: 2000 }],
      fala: 'Depois de hospedado, o cartão mostra o valor das diárias na hora: duas diárias de cinquenta e cinco reais, cento e dez reais. Os avisos do pet ficam à vista: se é nervoso, se tem remédio, qual ração. E se passou da saída prevista, aparece um alerta vermelho.',
      titulo: 'Acompanhe o cartão do pet',
      texto: 'O cartão mostra as diárias já somadas (por exemplo, 2 diárias × R$ 55,00 = R$ 110,00) e o dia da estadia. Ficam à vista os cuidados do pet: temperamento, remédio e ração. Quando passa da data prevista, aparece o alerta Passou da saída prevista.',
      marcar: [
        { alvo: { texto: /2 diárias/ }, legenda: 'Diárias somadas' },
        { alvo: { texto: /Nervoso/ }, legenda: 'Cuidados do pet' },
        { alvo: { texto: /Passou da saída prevista/ }, legenda: 'Passou do dia' },
      ],
    },
    {
      fala: 'Todo dia você pode escrever o boletim, tipo brincou muito e comeu tudo, e anexar uma foto. Clica em Salvar e mandar no WhatsApp, e o dono recebe o recadinho com a foto do pet.',
      titulo: 'Mande o boletim do dia',
      texto: 'No cartão do pet, escreva o Boletim do dia (por exemplo: brincou muito e comeu tudo) e anexe uma foto. Clique em Salvar boletim para guardar, ou em Salvar e mandar no WhatsApp para o dono receber o recado com a foto.',
      marcar: [
        { alvo: { css: 'textarea[placeholder^="Boletim do dia"] >> visible=true' }, legenda: 'Boletim do dia' },
        { alvo: { papel: 'button', nome: /Salvar e mandar no WhatsApp/ }, legenda: 'Mandar pro dono' },
      ],
    },
    {
      fala: 'Quando o pet for embora, clica em Dar saída. O sistema soma as diárias e leva a cobrança pro caixa. E aqui em cima você filtra quem já pagou e quem ainda está em aberto.',
      titulo: 'Dê a saída do pet',
      texto: 'Quando o pet for embora, clique em Dar saída: o sistema soma as diárias e leva a cobrança para o caixa. Use Pagamento para ver quem está Pago ou Em aberto.',
      marcar: [
        { alvo: { papel: 'button', nome: 'Dar saída' }, legenda: 'Dar saída' },
        { alvo: { papel: 'combobox' }, legenda: 'Pago ou em aberto' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: /Histórico/ }, seguro: true, espera: 3000 }],
      fala: 'E o Histórico guarda todas as hospedagens que já passaram. Dá pra escolher hoje, sete dias, este mês ou tudo. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Consulte o histórico',
      texto: 'Na aba Histórico ficam as hospedagens que já terminaram. Escolha Hoje, 7 dias, Este mês, Mês passado ou Tudo.' + FIM,
      marcar: [
        { alvo: { papel: 'button', nome: /Histórico/ }, legenda: 'Hospedagens antigas' },
        { alvo: { texto: 'Tudo', exato: true }, legenda: 'Escolha o período' },
      ],
    },
  ],
};
