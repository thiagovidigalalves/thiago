// Como altero o preço de venda ou de custo de um produto? (pedido do dono, 19/12/2026)
// TUTORIAL = sempre PAISAGEM. Feito DE VERDADE na Demonstração, no produto fictício "Power Bank 10000mAh"
// (custo 48,00 · venda 89,90). Depois da gravação, devolver o produto para custo 48,00 e venda 89,90.
const NOVO = 'Power Bank 10000';
const campo = (rotulo, extra = 'input') => ({ css: `div.space-y-1\\.5:has(> label:text-is("${rotulo}")) ${extra}`, dentro: 'dialog' });
module.exports = {
  id: 'alterar-preco-produto',
  ordem: 21.5,
  grupo: 'Cadastros',
  titulo: 'Alterar o preço de venda ou de custo de um produto',
  resumo: 'Abra o produto no lápis, mude o preço de custo e o preço de venda (a margem se ajusta sozinha) e salve.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar como mudar o preço de venda, ou o preço de custo, de um produto. É bem simples. Bora lá!',
  gravaDados: true,
  valoresReais: true,
  aceitarConfirmacao: true,
  manter: ['Power Bank 10000mAh', '48,00', '52,00', '89,90', '99,90', '87,2', '72,8', '92,1'],
  empresa: 'EMP_DEMOTHGE_STOR01',
  assunto: { chave: ['preço de venda', 'preço de custo', 'alterar preço', 'mudar preço', 'trocar preço', 'preço do produto', 'preço', 'custo', 'valor', 'produto', 'margem'], acoes: ['alterar', 'altero', 'mudar', 'mudo', 'trocar', 'troco', 'editar', 'edito', 'atualizar', 'atualizo', 'corrigir', 'corrijo', 'aumentar', 'aumento', 'reduzir', 'diminuir', 'subir', 'baixar', 'ajustar', 'ajusto', 'colocar', 'coloco', 'como'], rotas: ['/cadastros/produtos'] },
  antesDeComecar: 'Para mudar o preço de vários produtos de uma vez, use o botão "Alterar em lote", na própria tela de Produtos.',
  passos: [
    {
      ir: '/cadastros/produtos', espera: 6000,
      titulo: 'Abra a tela de Produtos',
      texto: 'No menu, clique em Cadastros, Produtos. Aqui ficam todos os seus produtos, com o custo, o preço de venda e a margem de cada um.',
      fala: 'No menu, clica em Cadastros, Produtos. Aqui ficam todos os seus produtos, com o custo, o preço de venda e a margem de cada um.',
      marcar: [{ alvo: { texto: 'Custo', exato: true }, legenda: 'Custo' }, { alvo: { texto: 'Venda', exato: true }, legenda: 'Venda' }],
    },
    {
      antes: [{ tipo: 'preencher', alvo: { placeholder: 'Nome, barras, cód. interno ou fornecedor' }, valor: NOVO, espera: 3500 }],
      titulo: 'Procure o produto',
      texto: 'Digite o nome do produto, ou o código de barras, aqui em cima. A lista já mostra só ele.',
      fala: 'Digita o nome do produto, ou o código de barras, aqui em cima. A lista já mostra só ele.',
      marcar: [{ alvo: { placeholder: 'Nome, barras, cód. interno ou fornecedor' }, legenda: 'Buscar' }],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { titulo: 'Editar produto' }, seguro: true, espera: 2500 }],
      titulo: 'Clique no lápis',
      texto: 'Na linha do produto, clique no lápis, Editar produto. Abre a ficha completa dele.',
      fala: 'Na linha do produto, clica no lápis, Editar produto. Abre a ficha completa dele.',
      marcar: [{ alvo: { papel: 'heading', nome: 'Editar produto' }, legenda: 'Editar produto' }],
    },
    {
      titulo: 'Preço de custo, margem e venda',
      texto: 'Lá embaixo ficam os três: o preço de custo, que é quanto você paga, a margem, e o preço de venda, que é quanto o cliente paga.',
      fala: 'Aqui embaixo ficam os três: o preço de custo, que é quanto você paga, a margem, e o preço de venda, que é quanto o cliente paga.',
      marcar: [
        { alvo: campo('Preço de custo'), legenda: 'Custo' },
        { alvo: campo('Margem (%)'), legenda: 'Margem' },
        { alvo: campo('Preço de venda'), legenda: 'Venda' },
      ],
    },
    {
      antes: [{ tipo: 'preencher', alvo: campo('Preço de custo'), valor: '52,00', espera: 1200 }],
      titulo: 'Mude o preço de custo',
      texto: 'Subiu o custo? Clique em Preço de custo e digite o valor novo. Aqui, de quarenta e oito para cinquenta e dois reais. A margem se ajusta sozinha.',
      fala: 'Subiu o custo? Clica em Preço de custo e digita o valor novo. Aqui, de quarenta e oito, para cinquenta e dois reais. A margem se ajusta sozinha.',
      marcar: [{ alvo: campo('Preço de custo'), legenda: 'Novo custo' }, { alvo: campo('Margem (%)'), legenda: 'Margem' }],
    },
    {
      antes: [{ tipo: 'preencher', alvo: campo('Preço de venda'), valor: '99,90', espera: 1200 }],
      titulo: 'Mude o preço de venda',
      texto: 'Agora o preço de venda: clique nele e digite o valor novo. Aqui, noventa e nove e noventa. A margem aparece sozinha, pra você saber quanto vai ganhar.',
      fala: 'Agora o preço de venda: clica nele e digita o valor novo. Aqui, noventa e nove e noventa. A margem aparece sozinha, pra você saber quanto vai ganhar.',
      marcar: [{ alvo: campo('Preço de venda'), legenda: 'Novo preço' }, { alvo: campo('Margem (%)'), legenda: 'Margem' }],
      dica: 'Prefere pensar em porcentagem? Digite a margem que você quer, e o preço de venda é calculado.',
    },
    {
      titulo: 'Clique em Salvar alterações',
      texto: 'Conferiu? Clique em Salvar alterações. Pronto: o novo preço já vale no caixa, na loja online e nos orçamentos.',
      fala: 'Conferiu? Clica em Salvar alterações. Pronto: o novo preço já vale no caixa, na loja online e nos orçamentos.',
      marcar: [{ alvo: { papel: 'button', nome: 'Salvar alterações', dentro: 'dialog' }, legenda: 'Salvar' }],
      depois: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Salvar alterações', dentro: 'dialog' }, aguardarFechar: true, espera: 3000 }],
    },
    {
      titulo: 'O preço novo já está na lista',
      texto: 'E olha ele aqui na lista, com o custo, o preço de venda e a margem novos.',
      fala: 'E olha ele aqui na lista, com o custo, o preço de venda e a margem novos.',
      marcar: [{ alvo: { texto: 'Power Bank 10000mAh', exato: true }, legenda: 'Produto' }],
    },
    {
      titulo: 'Vários produtos de uma vez',
      texto: 'Precisa mudar o preço de muitos produtos? Clique em Alterar em lote, aqui em cima: você escolhe os produtos, aumenta em porcentagem e confere antes de gravar.',
      fala: 'E se você precisa mudar o preço de muitos produtos? Clica em Alterar em lote, aqui em cima. Você escolhe os produtos, aumenta em porcentagem, e confere tudo antes de gravar. Qualquer dúvida, é só chamar no grupo de suporte.',
      marcar: [{ alvo: { papel: 'button', nome: /Alterar em lote/ }, legenda: 'Alterar em lote' }],
      dica: 'O Preço inteligente, em Estoque, mostra os produtos vendidos no prejuízo, e já sugere o preço novo.',
    },
  ],
};
