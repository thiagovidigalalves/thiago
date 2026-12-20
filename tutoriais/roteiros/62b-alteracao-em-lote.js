// Alteração em lote (pedido do dono, 18/12/2026): muda o preço de vários produtos de uma vez, confere antes → depois,
// aplica DE VERDADE na Demonstração e depois RESTAURA pelo ponto de restauração (deixa a loja como estava).
// TUTORIAL = sempre PAISAGEM. Produtos de teste: os "Cabo Hdmi" (não são usados em outros vídeos).
module.exports = {
  id: 'alteracao-em-lote',
  ordem: 62.5,
  grupo: 'Estoque',
  titulo: 'Alterar preços de vários produtos de uma vez (lote)',
  resumo: 'Escolha os produtos, diga o que muda (preço, custo, grupo, fiscal...), confira antes e depois e aplique. Errou? Restaura em um clique.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar como mudar o preço de vários produtos de uma vez só, na Alteração em lote. E se errar, tem como voltar. Bora lá!',
  gravaDados: true,
  valoresReais: true,
  empresa: 'EMP_DEMOTHGE_STOR01',
  antesDeComecar: 'A Alteração em lote é liberada por empresa. Se não aparecer no menu Estoque, chame o suporte.',
  assunto: { chave: ['vários', 'lote', 'vez', 'alteração em lote', 'alterar em lote', 'mudar preço de vários', 'reajuste de preço', 'aumentar preço', 'promoção', 'ponto de restauração', 'restaurar preços', 'planilha do fornecedor'], acoes: ['alterar', 'mudar', 'aumentar', 'reajustar', 'restaurar', 'desfazer', 'como'], rotas: ['/estoque/alteracao-lote'] },
  passos: [
    {
      ir: '/estoque/alteracao-lote', espera: 9000,
      titulo: 'Abra a Alteração em lote',
      texto: 'No menu, clique em Estoque, Alteração em lote. São três passos: escolher os produtos, dizer o que muda, e conferir antes de aplicar.',
      fala: 'No menu, clica em Estoque, Alteração em lote. Olha, são só três passos: escolher os produtos, dizer o que muda, e conferir antes de aplicar.',
      marcar: [
        { alvo: { papel: 'button', nome: /Escolher produtos/ }, legenda: '1 · Produtos' },
        { alvo: { papel: 'button', nome: /O que alterar/ }, legenda: '2 · O que muda' },
        { alvo: { papel: 'button', nome: /Conferir e aplicar/ }, legenda: '3 · Conferir' },
      ],
    },
    {
      antes: [
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Escolher produtos/ }, seguro: true, espera: 2500 },
        { tipo: 'preencher', alvo: { rotulo: 'Buscar produto' }, valor: 'Cabo Hdmi', espera: 1800 },
      ],
      titulo: 'Escolha os produtos',
      texto: 'Clique em Escolher. Aqui você filtra por nome, grupo, subgrupo, fornecedor, marca ou NCM. Aqui eu busquei "Cabo Hdmi". Se o fornecedor mandou uma tabela de preços, dá pra importar a planilha também.',
      fala: 'No primeiro passo, clica em Escolher. Aqui eu filtro por nome, grupo, fornecedor, marca ou NCM. Vou buscar Cabo Hdmi. E se o fornecedor te mandou uma planilha de preços, dá pra importar ela aqui também.',
      marcar: [
        { alvo: { dentro: 'dialog', rotulo: 'Buscar produto' }, legenda: 'Filtro' },
        { alvo: { dentro: 'dialog', texto: 'Importar planilha' }, legenda: 'Planilha' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { dentro: 'dialog', papel: 'button', nome: /Marcar todos do filtro/ }, seguro: true, espera: 1500 }],
      titulo: 'Marque todos do filtro',
      texto: 'Clique em Marcar todos do filtro. O contador mostra quantos produtos você escolheu. Se quiser, desmarque algum na lista.',
      fala: 'Agora é só clicar em Marcar todos do filtro. O contador mostra quantos produtos ficaram escolhidos.',
      marcar: [
        { alvo: { dentro: 'dialog', papel: 'button', nome: /Marcar todos do filtro/ }, legenda: 'Marcar todos' },
        { alvo: { dentro: 'dialog', texto: /selecionado\(s\)/ }, legenda: 'Escolhidos' },
      ],
    },
    {
      antes: [
        { tipo: 'clicar', alvo: { dentro: 'dialog', papel: 'button', nome: /Continuar: o que alterar/ }, seguro: true, espera: 2000 },
      ],
      titulo: 'Diga o que vai mudar',
      texto: 'No segundo passo você liga só o que quer mudar: preço de custo, preço de venda, desconto máximo, comissão, grupo, marca, fornecedor, fiscal, estoque mínimo... O que ficar desligado não é mexido.',
      fala: 'No segundo passo, você liga só o que quer mudar. Preço de custo, preço de venda, desconto, comissão, grupo, fiscal... O que ficar desligado, ninguém mexe.',
      marcar: [
        { alvo: { dentro: 'dialog', rotulo: 'Preço de custo' }, legenda: 'Custo' },
        { alvo: { dentro: 'dialog', rotulo: 'Preço de venda' }, legenda: 'Venda' },
        { alvo: { dentro: 'dialog', rotulo: 'Zerar estoque' }, legenda: 'Estoque' },
      ],
    },
    {
      antes: [
        { tipo: 'clicar', alvo: { dentro: 'dialog', papel: 'switch', nome: 'Preço de venda' }, seguro: true, espera: 1200 },
        { tipo: 'preencher', alvo: { dentro: 'dialog', rotulo: 'Valor da venda' }, valor: '10', espera: 900 },
        { tipo: 'escolher', alvo: { dentro: 'dialog', rotulo: 'Arredondar' }, valor: 'Terminar em ,90', espera: 1200 },
      ],
      titulo: 'Aumente o preço de venda em 10%',
      texto: 'Vou ligar o Preço de venda e digitar 10: é um aumento de dez por cento. Em Arredondar eu escolho "Terminar em ,90", e os preços ficam bonitos, tipo 49,90.',
      fala: 'Vou ligar o Preço de venda, e digitar dez. É um aumento de dez por cento. E em Arredondar, escolho terminar em vírgula noventa, pra o preço ficar bonito.',
      marcar: [
        { alvo: { dentro: 'dialog', rotulo: 'Valor da venda' }, legenda: '10%' },
        { alvo: { dentro: 'dialog', rotulo: 'Arredondar' }, legenda: 'Arredondar' },
      ],
      dica: 'Tem também "Promoção: volta sozinha ao preço de antes": você escolhe até que dia vale, e o sistema devolve os preços no dia seguinte.',
    },
    {
      antes: [{ tipo: 'clicar', alvo: { dentro: 'dialog', papel: 'button', nome: /^Conferir/ }, seguro: true, espera: 3000 }],
      titulo: 'Confira antes de gravar',
      texto: 'No terceiro passo o sistema mostra o antes e o depois de cada produto, a margem média e se algum vai ficar abaixo do custo. Em vermelho, o que precisa de atenção. Nada foi gravado ainda.',
      fala: 'No terceiro passo, o sistema mostra o antes e o depois de cada produto. Margem média, e se algum vai ficar abaixo do custo. Em vermelho, o que precisa de atenção. E nada foi gravado ainda.',
      marcar: [
        { alvo: { dentro: 'dialog', texto: 'Margem média' }, legenda: 'Margem' },
        { alvo: { dentro: 'dialog', texto: 'Abaixo do custo' }, legenda: 'Alerta' },
        { alvo: { dentro: 'dialog', papel: 'checkbox', nome: /^Incluir/ }, legenda: 'Incluir ou tirar' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { dentro: 'dialog', papel: 'button', nome: /Aplicar em/ }, espera: 6000, aguardarFechar: true }],
      titulo: 'Aplique',
      texto: 'Gostou? Clique em Aplicar. O sistema grava um produto por vez, com uma barra de progresso, e guarda um ponto de restauração antes de mexer em qualquer preço.',
      fala: 'Gostou? Clica em Aplicar. Ele grava um por um, e antes de mexer em qualquer preço, já guarda um ponto de restauração.',
      marcar: [{ alvo: { texto: /produto\(s\) alterado\(s\)/ }, legenda: 'Pronto' }],
    },
    {
      titulo: 'Errou? Restaure',
      texto: 'Mudou e não gostou? Em Pontos de restauração, clique em Restaurar último ponto. Os preços voltam como eram. Ele só não mexe em produto que alguém alterou depois.',
      fala: 'Mudou e não gostou? Em Pontos de restauração, é só clicar em Restaurar último ponto. Os preços voltam como eram.',
      marcar: [
        { alvo: { papel: 'button', nome: /Restaurar último ponto/ }, legenda: 'Restaurar' },
        { alvo: { texto: 'Pontos de restauração' }, legenda: 'Histórico' },
      ],
    },
    {
      antes: [
        { tipo: 'clicar', alvo: { papel: 'button', nome: /Restaurar último ponto/ }, seguro: true, espera: 3500 },
      ],
      titulo: 'Confirme a restauração',
      texto: 'Ele mostra como cada preço vai voltar. Clique em Restaurar e pronto: tudo como era antes.',
      fala: 'Ele mostra como cada preço vai voltar. É só clicar em Restaurar.',
      marcar: [{ alvo: { dentro: 'dialog', papel: 'button', nome: /^Restaurar$/ }, legenda: 'Restaurar' }],
      depois: [{ tipo: 'clicar', alvo: { dentro: 'dialog', papel: 'button', nome: /^Restaurar$/ }, espera: 6000, aguardarFechar: true }],
    },
    {
      titulo: 'Tudo como antes',
      texto: 'Pronto! A lista de pontos mostra a alteração e a restauração, com quem fez e quando. Tudo fica registrado.',
      fala: 'Pronto! A lista mostra a alteração e a restauração, com quem fez e a que horas. Tudo fica registrado.',
      marcar: [{ alvo: { texto: 'Pontos de restauração' }, legenda: 'Histórico' }],
      dica: 'Dá pra salvar o que você configurou como modelo, e reusar no mês que vem.',
    },
  ],
};
