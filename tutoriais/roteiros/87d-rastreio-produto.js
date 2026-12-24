// Rastreio do produto: relatório só de leitura (nada é salvo).
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
const V = (t) => ({ css: `text="${t}" >> visible=true` });
const BUSCA = { placeholder: /Digite o produto/ };
module.exports = {
  id: 'rastreio-produto',
  ordem: 75.5,
  grupo: 'Relatórios',
  empresa: 'EMP_DEMOTHGE_STOR01',
  valoresReais: true,
  manter: ['Fone Bluetooth TWS M25', 'FONE DE OUVIDO SEM FIO TWS M25'],
  titulo: 'Rastreio do produto: para onde foi cada unidade',
  resumo: 'Veja quanto um produto vendeu, entrou e saiu, quem comprou e a conta do estoque, unidade por unidade, e descubra os produtos parados na prateleira.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar o Rastreio do produto: pra onde foi cada unidade, quem comprou, e os produtos que estão parados na prateleira. Bora lá!',
  assunto: { chave: ['rastreio do produto', 'rastrear produto', 'para onde foi o produto', 'sumiu produto', 'estoque não bate', 'quem comprou o produto', 'produto parado', 'produtos parados', 'dinheiro parado'], acoes: ['como', 'ver', 'descobrir', 'achar', 'conferir'], rotas: ['/relatorios/vendas/rastreio-produto'] },
  passos: [
    {
      ir: '/relatorios/vendas/rastreio-produto', espera: 20000,
      fala: 'Vai em Relatórios, Vendas, Rastreio do produto. Aqui você descobre pra onde foi cada unidade de um produto. Tem duas abas: Movimento do período, e Produtos parados. A tela abre vazia de propósito: você digita o produto que quer investigar.',
      titulo: 'Abra o Rastreio do produto',
      texto: 'No menu, clique em Relatórios, Vendas, Rastreio do produto. Quanto vendeu, quem comprou e para onde foi cada unidade. Há duas abas: Movimento do período e Produtos parados. A tela abre sem nada, para você digitar o produto que quer investigar.',
      marcar: [
        { alvo: V('Movimento do período'), legenda: 'Movimento do período' },
        { alvo: V('Produtos parados'), legenda: 'Produtos parados' },
        { alvo: BUSCA, legenda: 'Digite o produto' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: V('Últimos 30 dias'), seguro: true, espera: 800 }],
      depois: [{ tipo: 'preencher', alvo: BUSCA, valor: 'TWS M25' }, { tipo: 'esperar', alvo: V('Pronto'), espera: 6000 }, { tipo: 'clicar', alvo: V('Pronto'), seguro: true, espera: 6000 }],
      fala: 'Primeiro escolhe o período: hoje, ontem, este mês, mês passado ou últimos trinta dias. Ou coloca as datas de início e fim. Depois digita o nome do produto, o código ou o código de barras. Ao digitar duas letras, a busca já começa sozinha.',
      titulo: 'Escolha o período e procure o produto',
      texto: 'Escolha o período: Hoje, Ontem, Este mês, Mês passado ou Últimos 30 dias (ou digite as datas De e até). Digite o nome, o código ou o código de barras do produto. Com 2 letras a busca começa sozinha. Dá para marcar vários produtos de uma vez.',
      marcar: [
        { alvo: V('Últimos 30 dias'), legenda: 'Período' },
        { alvo: BUSCA, legenda: 'Produto' },
        { alvo: { papel: 'button', nome: 'Procurar' }, legenda: 'Procurar' },
      ],
    },
    {
      fala: 'Em cima aparecem os totais: quanto foi vendido, o que entrou no estoque, o que está fora da loja em condicional, e quantos produtos têm diferença na conta. Na tabela, cada produto mostra o estoque de agora, quanto vendeu, quanto entrou, o que saiu sem venda, o valor vendido, e a conta do estoque: confere, ou falta, ou sobra.',
      titulo: 'Leia os totais e a conta do estoque',
      texto: 'Em cima ficam os totais: Vendido no período, Entrou no estoque, Fora da loja agora (condicional) e Produtos com diferença. Na tabela, cada produto mostra Estoque agora, Vendeu, Entrou, Saiu sem venda, Valor vendido e a Conta do estoque: ✓ confere, ⚠ falta ou ⚠ sobra. Clique no título da coluna para ordenar.',
      marcar: [
        { alvo: V('Vendido no período'), legenda: 'Total vendido' },
        { alvo: V('Produtos com diferença'), legenda: 'Diferenças' },
        { alvo: V('Conta do estoque'), legenda: 'A conta fecha?' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { css: 'tbody tr >> visible=true >> nth=0' }, seguro: true, espera: 6000 }],
      fala: 'Clica na linha do produto e abre a história dele. Em cima, a conta do estoque: começou com tantas, entrou tantas, vendeu tantas, voltou, perdeu, e o resultado: deveria ter tantas. Se o sistema tem diferente, ele avisa quantas sumiram ou apareceram sem registro.',
      titulo: 'Abra a história do produto',
      texto: 'Clique na linha do produto. Em cima aparece a conta do estoque no período: Começou com + Entrou − Vendeu + Voltou − Perda / uso − Condicional = Deveria ter. Se o estoque do sistema for diferente, aparece o aviso de quantas unidades sumiram ou apareceram sem registro, com o botão Ajustar com motivo.',
      marcar: [
        { alvo: V('A conta do estoque no período'), legenda: 'A conta do estoque' },
        { alvo: V('Deveria ter'), legenda: 'Deveria ter' },
      ],
    },
    {
      fala: 'Embaixo, cada movimento, com data e hora de Brasília: a venda com o nome de quem comprou, a forma de pagamento e o vendedor, a entrada de nota, a perda, o ajuste. Os botões Tudo, Vendas, Entradas, Saídas sem venda, Condicional e Diferenças filtram o que você quer ver.',
      titulo: 'Veja cada movimento',
      texto: 'Embaixo, cada movimento com a data e a hora: Venda (para quem, forma de pagamento e vendedor), Entrada, Perda, Ajuste, Condicional. Os botões Tudo, 🛒 Vendas, 📥 Entradas, 🗑️ Saídas sem venda, 🛍️ Condicional e ❓ Diferenças filtram a lista. A coluna Ficou mostra o estoque depois de cada movimento.',
      marcar: [
        { alvo: V('Data e hora'), legenda: 'Quando' },
        { alvo: V('O que aconteceu'), legenda: 'O que foi' },
        { alvo: V('Quem fez'), legenda: 'Quem fez' },
      ],
    },
    {
      fala: 'No fim, você pode imprimir o rastreio, ou mandar o resumo no WhatsApp pro dono ou pro gerente. E na outra aba, Produtos parados, você vê o dinheiro encalhado na prateleira, escolhendo há quanto tempo o produto não vende.' + FIM,
      titulo: 'Imprima ou mande o resumo',
      texto: 'No fim da janela, clique em Imprimir para o rastreio em papel, ou em Enviar no WhatsApp para mandar o resumo da conta do estoque. Clique em Fechar para voltar. Na outra aba, Produtos parados, escolha Sem vender há (30, 60, 90, 180 dias ou 1 ano) e veja o Dinheiro parado (estoque x preço de custo) e a Última venda de cada produto.' + FIM,
      marcar: [
        { alvo: { papel: 'button', nome: 'Imprimir' }, legenda: 'Imprimir' },
        { alvo: V('Enviar no WhatsApp'), legenda: 'WhatsApp' },
        { alvo: { papel: 'button', nome: 'Fechar' }, legenda: 'Fechar' },
      ],
    },
  ],
};
