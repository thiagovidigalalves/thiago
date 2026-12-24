// TH Pet: Relatórios do pet (Geral, Serviços, Pacotes, Hotelzinho, Pets e donos, Avisos). Só leitura.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
const V = (t) => ({ css: `text="${t}" >> visible=true` });
const ABA = (t) => ({ tipo: 'clicar', alvo: { texto: t }, seguro: true, espera: 5000 });
module.exports = {
  id: 'pet-relatorios',
  ordem: 86.7,
  grupo: 'TH Pet',
  valoresReais: true, // os números dos quadros têm que bater com os gráficos
  manter: ['Banho e tosa', 'Banho e tosa quinzenal', 'Banho semanal', 'Banho', 'Veterinário', 'Consulta veterinária', 'Vacina V10', 'Tosa higiênica', 'Antirrábica', 'Thor', 'Luna', 'Frida', 'Nina', 'Fred', 'Sem profissional'],
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Relatórios do pet: serviços, pacotes, hotelzinho, donos e avisos',
  resumo: 'Veja quanto o pet shop faturou, o que mais rende, os dias mais cheios, os pacotes, o hotelzinho, os seus pets e donos e os avisos de vacina, aniversário e saudade, tudo em abas.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar os relatórios do pet: quanto você fez, o que mais rende, os pacotes, o hotelzinho, os seus pets e donos, e os avisos pra você não esquecer ninguém. Bora lá!',
  assunto: { chave: ['relatório do pet', 'relatórios pet', 'quanto o pet shop fez', 'o que mais rende no pet', 'dias mais cheios', 'relatório de pacotes', 'relatório do hotelzinho', 'pets e donos', 'vacinas vencendo', 'aniversariantes do pet', 'saudade do pet', 'pets que não voltam'], acoes: ['como', 'ver', 'acompanhar', 'consultar'], rotas: ['/petshop/relatorios'] },
  passos: [
    {
      ir: '/petshop/relatorios', espera: 40000,
      fala: 'Vai em Relatórios, Relatórios do pet. Em cima ficam as abas: Geral, Serviços, Consultas, Pacotes, Hotelzinho, Pets e donos e Avisos. E logo embaixo você escolhe o período: hoje, sete dias, este mês, mês passado ou tudo.',
      titulo: 'Abra os Relatórios do pet',
      texto: 'No menu, clique em Relatórios, Relatórios do pet. Em cima ficam as abas Geral, Serviços, Consultas, Pacotes, Hotelzinho, Pets e donos e Avisos. Escolha o período: Hoje, 7 dias, Este mês, Mês passado ou Tudo.',
      marcar: [
        { alvo: { texto: /Relatórios do pet/ }, legenda: 'Relatórios do pet' },
        { alvo: { texto: '🐾 Pets e donos' }, legenda: 'As abas' },
        { alvo: V('7 dias'), legenda: 'Escolha o período' },
      ],
    },
    {
      fala: 'Na aba Geral você vê o resumo: quantos atendimentos, quanto você fez, o valor médio e quantos pets diferentes vieram. Embaixo, o que mais rende, banho e tosa ou veterinário, os dias da semana mais cheios e quem mais atendeu. E repara: esse valor é o preço dos atendimentos, não o dinheiro que entrou.',
      titulo: 'Veja o resumo geral',
      texto: 'Na aba Geral aparecem Atendimentos, Valor feito, Valor médio e Pets atendidos. Mais abaixo: Por tipo de atendimento, O que mais rende, Dias mais cheios e Quem mais atendeu. O Valor feito é o preço dos atendimentos, não o dinheiro recebido.',
      marcar: [
        { alvo: V('Valor feito'), legenda: 'Quanto você fez' },
        { alvo: V('O que mais rende'), legenda: 'O que mais rende' },
        { alvo: V('Dias mais cheios'), legenda: 'Dias mais cheios' },
        { alvo: V('Quem mais atendeu'), legenda: 'Quem mais atendeu' },
      ],
    },
    {
      antes: [ABA('🛁 Serviços')],
      fala: 'Na aba Serviços você separa o que foi avulso do que veio de pacote, e vê o ranking dos serviços mais feitos, com quantas vezes e quanto valeu cada um.',
      titulo: 'Confira os serviços mais feitos',
      texto: 'Clique na aba Serviços. Aqui você vê os Banhos do pacote e os Avulsos, o Valor dos serviços por dia, o ranking Serviços mais feitos e a divisão Avulso ou pacote.',
      marcar: [
        { alvo: V('Serviços mais feitos'), legenda: 'Ranking dos serviços' },
        { alvo: V('Avulso ou pacote'), legenda: 'Avulso ou pacote' },
        { alvo: V('Banhos do pacote'), legenda: 'Banhos de pacote' },
      ],
    },
    {
      antes: [ABA('🎁 Pacotes')],
      fala: 'Na aba Pacotes você acompanha os pacotes de banho e tosa: quantos você vendeu, quanto valem, quantos banhos já foram usados e quantos ainda sobram. Dá pra ver os pacotes mais vendidos e quanto está pago e quanto está em aberto.',
      titulo: 'Acompanhe os pacotes',
      texto: 'Clique na aba Pacotes. Veja os Pacotes no período, o Valor dos pacotes, os Banhos usados e os Banhos sobrando. Mais abaixo, os Pacotes mais vendidos e o gráfico Pago ou em aberto.',
      marcar: [
        { alvo: V('Pacotes no período'), legenda: 'Pacotes vendidos' },
        { alvo: V('Banhos sobrando'), legenda: 'Banhos que ainda sobram' },
        { alvo: V('Pacotes mais vendidos'), legenda: 'Mais vendidos' },
        { alvo: V('Pago ou em aberto'), legenda: 'Pago ou em aberto' },
      ],
    },
    {
      antes: [ABA('🏨 Hotelzinho')],
      fala: 'Na aba Hotelzinho tem quantas estadias, quantas diárias, o valor das diárias e quantos pets estão hospedados agora. O gráfico mostra quantos pets ficaram em cada dia, e embaixo, quem mais se hospeda.',
      titulo: 'Veja o movimento do Hotelzinho',
      texto: 'Clique na aba Hotelzinho. Aparecem as Estadias, as Diárias, o Valor das diárias e quem está Hospedado agora. O gráfico Pets hospedados por dia mostra a lotação, e Quem mais se hospeda mostra os clientes fiéis.',
      marcar: [
        { alvo: V('Valor das diárias'), legenda: 'Quanto rendeu' },
        { alvo: V('Hospedados agora'), legenda: 'Na casa agora' },
        { alvo: V('Pets hospedados por dia'), legenda: 'Lotação por dia' },
        { alvo: V('Quem mais se hospeda'), legenda: 'Clientes fiéis' },
      ],
    },
    {
      antes: [ABA('🐾 Pets e donos')],
      fala: 'Em Pets e donos você conhece a sua clientela: quantos pets ativos, quantos são novos, a divisão por espécie, por porte e por raça, e os donos que mais gastaram na sua loja.',
      titulo: 'Conheça os pets e os donos',
      texto: 'Clique na aba Pets e donos. Veja os Pets ativos, os Novos no período, a divisão por Espécie, Porte e Raças, e os Donos que mais gastaram.',
      marcar: [
        { alvo: V('Pets ativos'), legenda: 'Pets ativos' },
        { alvo: V('Espécie'), legenda: 'Cachorro, gato...' },
        { alvo: V('Porte'), legenda: 'Pequeno, médio, grande' },
        { alvo: V('Donos que mais gastaram'), legenda: 'Melhores clientes' },
      ],
    },
    {
      antes: [ABA('🔔 Avisos')],
      fala: 'E na aba Avisos ficam as listas pra você agir: as vacinas vencendo nos próximos trinta dias, os pets que não voltam há trinta dias, e os aniversariantes do mês. Em cada um tem o botão do WhatsApp pra chamar o dono. Tem até a Saudade do pet, que manda o convite sozinha. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Use os avisos para chamar o cliente',
      texto: 'Clique na aba Avisos. Aqui ficam as Vacinas vencendo (30 dias), os Pets que não voltam há 30 dias e os Aniversariantes do mês. O botão do WhatsApp chama o dono. Ligar a Saudade do pet faz o convite ir sozinho.' + FIM,
      marcar: [
        { alvo: { texto: /Vacinas vencendo/ }, legenda: 'Vacinas vencendo' },
        { alvo: { texto: /Pets que não voltam/ }, legenda: 'Pets que sumiram' },
        { alvo: { texto: /Aniversariantes do mês/ }, legenda: 'Aniversariantes' },
        { alvo: { texto: /Ligar a Saudade do pet/ }, legenda: 'Saudade do pet' },
      ],
    },
  ],
};
