// TH Pet: Lembrete de vacina (ficha do pet + Lembretes do pet). Só leitura: abre os formulários, não salva nem envia nada.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
module.exports = {
  id: 'pet-lembrete-vacina',
  ordem: 86.4,
  grupo: 'TH Pet',
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Lembrete de vacina: avise o dono na data certa',
  resumo: 'Anote a vacina ou o remédio na ficha do pet, ligue o aviso nos produtos e acompanhe os lembretes que o dono vai receber no WhatsApp na data certa.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar o lembrete de vacina: como o seu cliente é avisado na hora certa de repetir a dose. Bora lá!',
  assunto: { chave: ['lembrete de vacina', 'vacina do pet', 'vacina vencendo', 'avisar vacina', 'lembrete do pet', 'repetir vacina', 'vermifugo', 'antipulgas', 'proxima dose', 'ficha do pet'], acoes: ['como', 'avisar', 'lembrar', 'anotar', 'ligar'], rotas: ['/petshop/lembretes', '/petshop/pets'] },
  passos: [
    {
      ir: '/petshop/pets', espera: 12000,
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Ficha' }, seguro: true, espera: 2500 }],
      fala: 'Tudo começa na ficha do pet. Vai em Cadastros, Pets, e clica em Ficha. Aqui estão os botões do pet, e o primeiro é o Vacina ou remédio.',
      titulo: 'Abra a ficha do pet',
      texto: 'No menu, clique em Cadastros, Pets e, no pet, clique em Ficha. A ficha tem os botões Vacina ou remédio, Anotar ou anexar e Checklist do banho, além do histórico do pet.',
      marcar: [{ alvo: { texto: /^🐶 Ficha de/ }, legenda: 'Ficha do pet' }, { alvo: { papel: 'button', nome: 'Vacina ou remédio' }, legenda: 'Vacina ou remédio' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Vacina ou remédio' }, seguro: true, espera: 2000 }],
      fala: 'Clicando nele, você escolhe a vacina: V10, antirrábica, gripe canina, vermífugo, antipulgas. Escolhe o que é, em que dia foi dada, e em quantos dias precisa repetir. É só salvar, e o sistema calcula a próxima dose.',
      titulo: 'Anote a dose',
      texto: 'Clique em Vacina ou remédio. Escolha o Nome (Vacina V10, Antirrábica, Gripe canina, Vermífugo, Antipulgas…), O que é, o dia em que foi dado (Dado em) e em quantos dias repetir (Repetir em dias). Clique em Salvar. O sistema calcula a próxima dose.',
      marcar: [
        { alvo: { texto: 'Vacina V10', exato: true }, legenda: 'Nome da vacina' },
        { alvo: { texto: 'Dado em', exato: true }, legenda: 'Dia da dose' },
        { alvo: { texto: 'Repetir em (dias)', exato: true }, legenda: 'Repetir em quantos dias' },
        { alvo: { papel: 'button', nome: 'Salvar' }, legenda: 'Salvar' },
      ],
    },
    {
      ir: '/petshop/lembretes', espera: 12000,
      antes: [{ tipo: 'clicar', alvo: { texto: 'Tudo', exato: true }, seguro: true, espera: 2500 }],
      fala: 'Agora, em Lembretes do pet, ficam todos os avisos. Aqui o dono recebe no WhatsApp na data certa: vacina, remédio, ração e aniversário. Na aba A enviar estão os que ainda vão sair, com o pet, o dono e a data. Em cima, você escolhe o período, hoje, sete dias, este mês ou tudo, e filtra pelo tipo.',
      titulo: 'Acompanhe os lembretes',
      texto: 'Abra Lembretes do pet. Aqui o dono recebe no WhatsApp, na data certa, o aviso de vacina, remédio, ração e aniversário. Na aba A enviar estão os lembretes que ainda vão sair, com o pet, o dono e a data. Use Hoje, 7 dias, Este mês, Mês passado ou Tudo para escolher o período, e Tipo para filtrar vacina, remédio e outros. Para um lembrete não sair, clique em Cancelar.',
      marcar: [
        { alvo: { texto: /^💉 Lembretes do pet/ }, legenda: 'Lembretes do pet' },
        { alvo: { papel: 'button', nome: /A enviar/ }, legenda: 'A enviar' },
        { alvo: { texto: /Vacina V10/ }, legenda: 'Lembrete de vacina' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Ligar nos produtos' }, seguro: true, espera: 2500 }],
      fala: 'Pra não precisar anotar tudo na mão, tem o Ligar nos produtos. O sistema acha pelo nome os produtos que se repetem, como antipulgas e vermífugo, e liga o aviso neles. Você desmarca o que não quiser, e toda vez que vender, o lembrete é criado sozinho.',
      titulo: 'Ligue o aviso nos produtos',
      texto: 'Clique em Ligar nos produtos. O sistema acha pelo nome os produtos que se repetem, como antipulgas e vermífugo, e mostra em quantos dias repetir. Desmarque o que não quiser e clique em Ligar em … produto(s).',
      marcar: [{ alvo: { texto: /Avisar quando repetir/ }, legenda: 'Avisar quando repetir' }, { alvo: { papel: 'button', nome: /Ligar em/ }, legenda: 'Ligar o aviso' }],
    },
    {
      antes: [{ tipo: 'tecla', tecla: 'Escape' }, { tipo: 'clicar', alvo: { papel: 'button', nome: 'Mensagens' }, seguro: true, espera: 2500 }],
      fala: 'Na aba Mensagens você escolhe como o aviso fala com o dono. Tem uma mensagem pronta pra vacina, pra remédio, vermífugo, antipulgas e ração, e você pode mudar o texto. Use as variáveis, como o nome do dono e do pet, pra ficar personalizado. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Personalize a mensagem',
      texto: 'Na aba Mensagens, cada tipo de aviso tem uma mensagem pronta: vacina, medicamento, vermífugo, antipulgas e ração. Você pode mudar o texto usando as variáveis {dono}, {pet}, {produto}, {data}, {hora}, {idade}, {loja} e {emoji}. Vazio = mensagem padrão. Clique em Salvar. Na aba Enviados ficam os avisos que já saíram.' + FIM,
      marcar: [{ alvo: { texto: /^Variáveis:/ }, legenda: 'Variáveis' }, { alvo: { papel: 'button', nome: /Enviados/ }, legenda: 'Já enviados' }],
    },
  ],
};
