// Construtor: a obra dentro da Ordem de Serviço (valor, gastos, o que o cliente pagou e quanto sobrou livre).
// Empresa de demonstração do Construtor: só leitura (abre os pop-ups, mas não lança gasto nem recebimento).
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
const V = (t) => ({ css: `text="${t}" >> visible=true` });
const LINHA = 'tbody tr:last-child';
const FECHAR = { tipo: 'tecla', tecla: 'Escape', espera: 1200 };
module.exports = {
  id: 'construtor-obra',
  ordem: 87.1,
  grupo: 'Construtor',
  manter: ['Cobrado R$ 0,00', 'Cobrado', 'Falta cobrar'],
  valoresReais: true, // valor da obra, gastos e "sobrou livre" têm que bater entre si
  empresa: 'EMP_DEMOCONS_TRUTOR',
  titulo: 'Obras: valor, gastos, o que o cliente pagou e quanto sobrou livre',
  resumo: 'Abra a obra dentro da Ordem de Serviço e veja tudo numa tela só: o valor da obra, os gastos com gente e material, o que o cliente já pagou e quanto sobrou livre para você.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar como funciona a obra dentro da ordem de serviço: quanto vale, quanto você gastou, quanto o cliente pagou e quanto sobrou livre. Bora lá!',
  assunto: { chave: ['obra', 'obras', 'construtor', 'sobrou livre', 'gasto da obra', 'quanto sobrou', 'lucro da obra', 'cliente pagou a obra', 'diária', 'mão de obra', 'material da obra', 'ordem de serviço da obra', 'entregar a obra'], acoes: ['como', 'lançar', 'ver', 'acompanhar', 'cadastrar', 'receber'], rotas: ['/comercial/ordens-servico', '/construtor/resultado'] },
  passos: [
    {
      ir: '/comercial/ordens-servico', espera: 20000,
      fala: 'Toda obra nasce numa ordem de serviço. Vai em Comercial, Obras. Aqui ficam todas as suas obras, com o cliente, o endereço da obra, o status e o valor.',
      titulo: 'Abra a lista de Obras',
      texto: 'No menu, clique em Comercial, Obras. Cada linha é uma obra, com o cliente, o local da obra, a data, o Status e o Total. Para abrir uma obra, clique na linha dela.',
      marcar: [
        { alvo: { papel: 'button', nome: 'Nova ordem' }, legenda: 'Nova obra' },
        { alvo: { css: LINHA + ' td:nth-child(5)' }, legenda: 'Status da obra' },
        { alvo: { css: LINHA + ' td:nth-child(6)' }, legenda: 'Valor da obra' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Nova ordem' }, seguro: true, espera: 4000 }],
      fala: 'Pra começar uma obra nova, clica em Nova ordem. Escolhe o cliente, e digita o valor da obra e o que vai ser feito. Depois é só salvar. Só depois de salvar é que dá pra lançar os gastos e o que o cliente pagar.',
      titulo: 'Comece uma obra nova',
      texto: 'Clique em Nova ordem. Escolha o Cliente, escolha o Profissional responsável, digite o Valor da obra e o que vai ser feito. Clique em Salvar ordem. Depois de salvar, você já pode lançar os gastos e o que o cliente pagar.',
      marcar: [
        { alvo: { texto: /Cliente · digite para buscar/ }, legenda: 'Qual cliente' },
        { alvo: V('Valor da obra'), legenda: 'Valor da obra' },
        { alvo: V('O que vai ser feito'), legenda: 'O que vai ser feito' },
        { alvo: { papel: 'button', nome: /Salvar ordem/ }, legenda: 'Salvar' },
      ],
    },
    {
      antes: [
        { tipo: 'clicar', alvo: { papel: 'button', nome: 'Voltar à lista' }, seguro: true, espera: 3000 },
        { tipo: 'clicar', alvo: { css: LINHA + ' td:nth-child(6)' }, seguro: true, espera: 9000 },
      ],
      fala: 'Agora vamos ver uma obra pronta. É só clicar nela. Em cima você vê o valor da obra. Embaixo, os gastos, com a mão de obra, os produtos e outros gastos. E o mais importante: aqui, o quanto sobrou livre pra você.',
      titulo: 'Veja a conta da obra',
      texto: 'Clique na obra. Em cima aparece o Valor da obra. Logo abaixo, os Gastos da obra, separados em Mão de obra, Produtos e Outros. O quadro verde, Sobrou livre, mostra quanto fica pra você, e a porcentagem do total. Dinheiro na mão agora é o que o cliente já pagou menos o que você já pagou.',
      marcar: [
        { alvo: V('Valor da obra'), legenda: 'Quanto vale a obra' },
        { alvo: { texto: /Gastos da obra/ }, legenda: 'Gastos' },
        { alvo: { texto: /Sobrou livre/ }, legenda: 'Sobrou livre' },
        { alvo: V('Dinheiro na mão agora'), legenda: 'Dinheiro na mão' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: /Ver tudo \(/ }, seguro: true, espera: 3000 }],
      fala: 'Pra ver cada gasto, clica em Ver tudo. Aqui aparece tudo que foi gasto na obra, e você filtra por mão de obra, produtos, outros, ou só o que ainda falta pagar. Em cima, o total, o que já foi pago e o que está a pagar. E embaixo, quanto cada pessoa trabalhou.',
      titulo: 'Confira todos os gastos',
      texto: 'Clique em Ver tudo. Use os filtros Tudo, Mão de obra, Produtos, Outros e A pagar. No alto aparecem o Total, o Pago e o A pagar. Em Mão de obra por pessoa você vê quantos dias cada um trabalhou e quanto ele recebe.',
      marcar: [
        { alvo: V('Tudo que gastou na obra'), legenda: 'Todos os gastos' },
        { alvo: { texto: 'Mão de obra', exato: true, dentro: 'dialog' }, legenda: 'Filtre por tipo de gasto' },
        { alvo: { texto: /Mão de obra por pessoa/ }, legenda: 'Quanto cada um recebe' },
      ],
    },
    {
      antes: [FECHAR, { tipo: 'clicar', alvo: { papel: 'button', nome: '+ Gasto' }, seguro: true, espera: 3000 }],
      fala: 'Pra lançar um gasto novo, clica em Gasto. Escreve o que foi, tipo cinco sacos de cimento, ou fala no microfone, ou tira uma foto da nota. Escolhe o tipo: material, mão de obra avulsa, combustível, aluguel de máquina, frete, comida ou outro. Digita o valor e o dia. Se já pagou, marca Já paguei e a forma, e o dinheiro sai do caixa. Se ainda não, marca Falta pagar, e vira uma conta a pagar.',
      titulo: 'Lance um gasto da obra',
      texto: 'Clique em + Gasto. Escreva O que gastou (ou fale no microfone, ou tire uma foto da nota) e escolha o tipo: Material, Mão de obra avulsa, Combustível, Aluguel de máquina, Frete e entulho, Comida ou Outro. Digite o Valor e o Dia. Marque Já paguei (escolha a Forma e de onde sai o dinheiro) ou Falta pagar, que vira uma conta a pagar. Se o produto é cobrado do cliente, marque Produto extra. Clique em Lançar como pago.',
      marcar: [
        { alvo: V('O que gastou?'), legenda: 'Que tipo de gasto' },
        { alvo: { texto: /Já paguei/ }, legenda: 'Já paguei' },
        { alvo: { texto: /Falta pagar/ }, legenda: 'Falta pagar' },
        { alvo: { texto: /Produto extra/ }, legenda: 'Cobrar do cliente' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Cancelar' }, seguro: true, espera: 1500 }, { tipo: 'clicar', alvo: { papel: 'button', nome: '+ Recebi' }, seguro: true, espera: 3000 }],
      fala: 'Quando o cliente pagar, clica em Recebi. Digita quanto ele pagou agora, ou clica em Pagou tudo. Escolhe a forma, Pix, dinheiro, cartão, e o dinheiro entra no caixa do PDV. A obra mostra quanto já foi pago e quanto ainda falta.',
      titulo: 'Lance o que o cliente pagou',
      texto: 'Clique em + Recebi. Digite Quanto ele pagou agora, ou clique em Pagou tudo. Escolha a Forma (Pix, Dinheiro, Cartão...). O dinheiro entra no caixa do PDV. Clique em Receber. A obra passa a mostrar quanto o cliente já pagou e quanto falta.',
      marcar: [
        { alvo: V('Quanto ele pagou agora?'), legenda: 'Quanto pagou' },
        { alvo: { papel: 'button', nome: /Pagou tudo/ }, legenda: 'Pagou tudo' },
        { alvo: { texto: /Entra no caixa/ }, legenda: 'Entra no caixa' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Cancelar' }, seguro: true, espera: 1500 }],
      fala: 'Ainda aqui embaixo tem atalhos. Material da loja, pra lançar o material que saiu do seu estoque. Quem foi hoje, pra marcar quem trabalhou no dia. E quando a obra terminar, é só clicar em Entregar a obra. Se quiser o resultado completo, clica ali também.',
      titulo: 'Atalhos e entrega da obra',
      texto: 'Em Material da loja você lança o material que saiu do estoque. Em Quem foi hoje, marca quem trabalhou no dia. Quando a obra terminar, clique em Entregar a obra. Para ver o resultado detalhado, clique em Resultado completo.',
      marcar: [
        { alvo: { texto: /Material da loja/ }, legenda: 'Material da loja' },
        { alvo: { texto: /Quem foi hoje/ }, legenda: 'Quem foi hoje' },
        { alvo: { papel: 'button', nome: /Entregar a obra/ }, legenda: 'Entregar a obra' },
        { alvo: { texto: /Resultado completo/ }, legenda: 'Resultado completo' },
      ],
    },
    {
      ir: '/construtor/resultado', espera: 25000, semMenu: true,
      fala: 'E pra ver todas as obras juntas, abre o Resultado das obras. Em cima, quanto você ganhou livre, a receita, o gasto e o que ainda falta o cliente pagar. Embaixo, cada obra com a sua margem, e o aviso quando uma está perto de estourar o orçamento. Dá até pra comparar qual obra rende mais. Qualquer dúvida, é só chamar no grupo de suporte.',
      titulo: 'Compare o resultado de todas as obras',
      texto: 'Abra o Resultado das obras. Em cima aparecem Ganhou livre, Receita das obras, Gasto e A receber dos clientes. Em Suas obras, cada obra mostra a margem e avisa quando está perto de estourar o orçamento. Em Comparar as obras você vê qual rende mais por dia de gente.' + FIM,
      marcar: [
        { alvo: { texto: /Ganhou livre \(o que sobrou\)/ }, legenda: 'Quanto sobrou' },
        { alvo: { texto: /Perto de estourar/ }, legenda: 'Aviso de orçamento' },
        { alvo: V('Suas obras'), legenda: 'Cada obra' },
      ],
    },
  ],
};
