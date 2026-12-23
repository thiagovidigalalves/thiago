// TH Pet: Pacotes de banho e tosa (tipos + pacotes dos clientes). Só leitura: abre o formulário mas não cria nem salva.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
module.exports = {
  id: 'pet-pacotes',
  ordem: 86.3,
  grupo: 'TH Pet',
  valoresReais: true, // preços dos pacotes (R$ 160, 90, 320, 180) têm que bater com a tela
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Pacotes de banho e tosa: criar, vender e acompanhar',
  resumo: 'Crie os pacotes que a sua loja vende, venda ao cliente com dia e hora fixos e acompanhe quantos banhos já foram usados, o pagamento e a hora de renovar.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar os pacotes de banho e tosa: como criar, como vender pro cliente e como acompanhar. Bora lá!',
  assunto: { chave: ['pacote de banho', 'pacotes de banho e tosa', 'pacote mensal', 'banho semanal', 'banho quinzenal', 'vender pacote', 'renovar pacote', 'pacote do pet', 'plano de banho'], acoes: ['como', 'criar', 'vender', 'renovar', 'acompanhar', 'cadastrar'], rotas: ['/petshop/tipos-pacote', '/petshop/pacotes'] },
  passos: [
    {
      ir: '/petshop/tipos-pacote', espera: 12000,
      fala: 'Primeiro você cria os tipos de pacote que a sua loja vende. Vai em Cadastros, Pacotes de banho e tosa. Cada pacote tem um nome, quantas vezes no mês e o valor.',
      titulo: 'Crie os tipos de pacote',
      texto: 'No menu, clique em Cadastros, Pacotes de banho e tosa. Cada pacote tem um Nome, as Vezes no mês e o Valor (R$). Para criar outro, clique em + Novo pacote e preencha. Para apagar, clique em Tirar. Clique em Salvar no fim.',
      marcar: [
        { alvo: { texto: /Pacotes de banho e tosa/ }, legenda: 'Tipos de pacote' },
        { alvo: { texto: 'Vezes no mês', exato: true }, legenda: 'Quantas vezes no mês' },
        { alvo: { papel: 'button', nome: '+ Novo pacote' }, legenda: 'Novo pacote' },
        { alvo: { papel: 'button', nome: 'Salvar' }, legenda: 'Salvar' },
      ],
    },
    {
      ir: '/petshop/pacotes', espera: 12000,
      fala: 'Agora, pra vender o pacote pro cliente, vai em Comercial, Pacotes dos clientes. Aqui ficam todos os pacotes vendidos. O pet tem um dia fixo na semana, e os banhos aparecem sozinhos na agenda.',
      titulo: 'Abra os Pacotes dos clientes',
      texto: 'No menu, clique em Comercial, Pacotes dos clientes. Aqui ficam os pacotes vendidos. O pet tem um dia fixo na semana e os banhos aparecem sozinhos na agenda.',
      marcar: [{ alvo: { texto: /Pacotes dos clientes/ }, legenda: 'Pacotes dos clientes' }, { alvo: { papel: 'button', nome: /Vender pacote/ }, legenda: 'Vender pacote' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: /Vender pacote/ }, seguro: true, espera: 2500 }],
      fala: 'Pra vender, clica em Vender pacote. Procura o pet pelo nome dele ou do dono, escolhe o pacote, confere o valor do mês, o dia da semana e a hora. Se a loja busca e leva o pet em casa, marca essa opção. No fim, clica em Criar pacote.',
      titulo: 'Venda o pacote ao cliente',
      texto: 'Clique em Vender pacote. Procure o pet pelo nome dele ou do dono, escolha o Pacote, confira o Valor do mês, o Dia da semana e a Hora. Se a loja busca e leva o pet em casa, marque Buscar e levar em casa. Clique em Criar pacote.',
      marcar: [
        { alvo: { placeholder: 'Nome do pet ou do dono' }, legenda: 'Qual pet' },
        { alvo: { rotulo: 'Dia da semana' }, legenda: 'Dia fixo' },
        { alvo: { papel: 'button', nome: 'Criar pacote' }, legenda: 'Criar pacote' },
      ],
    },
    {
      fala: 'Depois de criado, cada pacote aparece num cartão. Ele mostra se está pago ou em aberto, quantos banhos já foram usados, e quando é o próximo. Se está em aberto, tem o botão Receber, que manda a cobrança pro caixa.',
      titulo: 'Acompanhe cada pacote',
      texto: 'Cada pacote vira um cartão. Ele mostra se está Pago ou Em aberto, quantos banhos já foram usados e a data do próximo. Quando está em aberto, o botão Receber leva a cobrança para o caixa. Para encerrar o pacote, clique em Encerrar.',
      marcar: [
        { alvo: { texto: /Em aberto/ }, legenda: 'Pagamento' },
        { alvo: { texto: /de 2 usados/ }, legenda: 'Banhos usados' },
        { alvo: { papel: 'button', nome: /Receber/ }, legenda: 'Receber' },
      ],
    },
    {
      fala: 'No começo do mês, é só olhar a aba Renovar. Os pacotes que acabaram aparecem lá pra você renovar com um toque. E os Encerrados ficam guardados na outra aba. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Renove os pacotes',
      texto: 'A aba Renovar mostra os pacotes que acabaram, para renovar o mês. Em Encerrados ficam os pacotes que já terminaram. Use a busca para achar um pet ou dono.' + FIM,
      marcar: [
        { alvo: { papel: 'button', nome: /Renovar \(/ }, legenda: 'Renovar o mês' },
        { alvo: { papel: 'button', nome: 'Encerrados' }, legenda: 'Encerrados' },
      ],
    },
  ],
};
