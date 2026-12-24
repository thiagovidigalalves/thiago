// TH Pet: Preço por porte e lembrete para o dono voltar. Só leitura: não clica em Salvar.
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
const V = (t) => ({ css: `text="${t}" >> visible=true` });
module.exports = {
  id: 'pet-precos-porte',
  ordem: 86.6,
  grupo: 'TH Pet',
  manter: ['Corte de unhas', 'Vacina V10', 'Consulta veterinária', 'Tosa higiênica', 'Banho e tosa', 'Vacina V8', 'Antipulgas'],
  valoresReais: true, // os preços de sempre têm que bater com os campos de cada porte
  empresa: 'EMP_DEMOPETS_HOP001',
  titulo: 'Preço por porte do pet e lembrete para o dono voltar',
  resumo: 'Defina um preço para cada porte (pequeno, médio, grande e gigante) e ligue o lembrete que avisa o dono, pelo WhatsApp, quando está na hora de voltar.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar como colocar um preço diferente pra cada porte de pet e como ligar o lembrete pro dono voltar. Bora lá!',
  assunto: { chave: ['preço por porte', 'preço do banho por porte', 'porte do pet', 'pequeno médio grande', 'lembrar o cliente de repetir', 'lembrete do dono', 'preço do pet', 'tabela de preços pet'], acoes: ['como', 'colocar', 'mudar', 'configurar', 'ligar'], rotas: ['/petshop/precos'] },
  passos: [
    {
      ir: '/petshop/precos', espera: 40000,
      fala: 'Vai em Estoque, Serviços do pet. Aqui ficam todos os seus serviços: banho, tosa, consulta, vacina. Cada um tem o preço de sempre, e embaixo você ajusta por porte.',
      titulo: 'Abra os Serviços do pet',
      texto: 'No menu, abra Serviços do pet. Cada serviço aparece num quadro com o nome e o preço de sempre. Os serviços em si (banho, tosa, consulta...) são cadastrados na tela de Serviços.',
      marcar: [
        { alvo: { texto: /Serviços do pet/ }, legenda: 'Serviços do pet' },
        { alvo: { texto: /Corte de unhas/ }, legenda: 'Um serviço' },
        { alvo: { texto: /preço de sempre R\$ 20,00/ }, legenda: 'Preço de sempre' },
      ],
    },
    {
      fala: 'Aqui em baixo tem um campo pra cada porte: pequeno, médio, grande e gigante. Digita o valor de cada um. Por exemplo, o corte de unhas: vinte reais pro pequeno e pro médio, vinte e cinco pro grande e trinta pro gigante. Se deixar vazio, vale o preço de sempre.',
      titulo: 'Coloque um preço para cada porte',
      texto: 'Em cada serviço há um campo para Pequeno (P), Médio (M), Grande (G) e Gigante (GG). Digite o valor de cada porte. Por exemplo, no Corte de unhas: R$ 20 para P e M, R$ 25 para G e R$ 30 para GG. Campo vazio vale o preço de sempre.',
      marcar: [
        { alvo: V('Pequeno (P)'), legenda: 'Porte pequeno' },
        { alvo: V('Grande (G)'), legenda: 'Porte grande' },
        { alvo: V('Gigante (GG)'), legenda: 'Porte gigante' },
      ],
    },
    {
      fala: 'Embaixo, tem o lembrete. Marca Lembrar o cliente de repetir, escolhe o que é, vacina, banho, tosa, e daqui a quantos dias. Na vacina, por exemplo, trezentos e sessenta e cinco. Quando o serviço sair pro pet, o dono recebe um lembrete no WhatsApp na data certa.',
      titulo: 'Ligue o lembrete para o dono voltar',
      texto: 'Marque Lembrar o cliente de repetir. Escolha O que é (Vacina, Banho, Tosa...) e digite Lembrar daqui a (dias), por exemplo 365 na vacina. Quando o serviço sair para o pet, o dono recebe um lembrete no WhatsApp na data certa.',
      marcar: [
        { alvo: { texto: /Lembrar o cliente de repetir/ }, legenda: 'Ligar o lembrete' },
        { alvo: V('O que é'), legenda: 'Que tipo é' },
        { alvo: V('Lembrar daqui a (dias)'), legenda: 'Daqui a quantos dias' },
      ],
    },
    {
      fala: 'Pra terminar, clica em Salvar em cada serviço. A partir daí, na hora de vender, o preço certo já aparece conforme o porte do pet. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Salve cada serviço',
      texto: 'Clique em Salvar no quadro do serviço. Na hora de vender, o preço certo já aparece conforme o porte do pet.' + FIM,
      marcar: [{ alvo: { papel: 'button', nome: 'Salvar' }, legenda: 'Salvar' }],
    },
  ],
};
