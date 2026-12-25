// Relatórios › Financeiro › Recebimentos: só leitura (nada é salvo, nada é estornado).
const FIM = ' Qualquer dúvida, é só chamar no grupo de suporte.';
const V = (t) => ({ css: `text="${t}" >> visible=true` });
const BORRAR = 'ol.divide-y span.truncate, ul.divide-y button.truncate.text-left';
const roteiro = {
  id: 'recebimentos',
  ordem: 75.6,
  grupo: 'Relatórios',
  empresa: 'EMP_DEMOTHGE_STOR01',
  valoresReais: true,
  borrar: BORRAR,
  titulo: 'Recebimentos: tudo o que entrou e o que ainda falta receber',
  resumo: 'Veja quanto entrou no período, como os clientes pagaram, quem recebeu cada valor e quais contas ainda estão em aberto ou atrasadas.',
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou te mostrar o relatório de Recebimentos: tudo o que entrou no seu caixa, como o cliente pagou, e o que ainda falta receber. Bora lá!',
  assunto: { chave: ['recebimentos', 'relatório de recebimentos', 'quanto recebi', 'o que entrou', 'o que falta receber', 'contas atrasadas', 'quem recebeu', 'boleto pago sem baixa', 'reparcelamento', 'estorno'], acoes: ['como', 'ver', 'conferir', 'consultar'], rotas: ['/relatorios/recebimentos'] },
  passos: [
    {
      ir: '/relatorios/recebimentos', espera: 25000,
      fala: 'Vai em Relatórios, Financeiro, Recebimentos. Aqui tem duas abas: O que entrou, que mostra tudo o que você recebeu, e O que falta receber, com as contas em aberto. No alto tem os botões Atualizar, Excel e Imprimir.',
      titulo: 'Abra o relatório de Recebimentos',
      texto: 'No menu, clique em Relatórios, Financeiro, Recebimentos. Há duas abas: O que entrou (tudo o que foi recebido) e O que falta receber (contas em aberto). No alto ficam os botões Atualizar, Excel e Imprimir.',
      marcar: [
        { alvo: V('O que entrou'), legenda: 'O que entrou' },
        { alvo: V('O que falta receber'), legenda: 'O que falta receber' },
        { alvo: { papel: 'button', nome: 'Excel' }, legenda: 'Excel' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: V('90 dias'), seguro: true, espera: 6000 }],
      fala: 'Escolhe o período: hoje, sete dias, este mês, mês passado, noventa dias, doze meses, tudo, ou escolhe as datas que quiser. Embaixo você filtra por forma de pagamento, por situação, por quem recebeu e pelo tipo de cobrança: boleto, crediário, cartão, mensalidade.',
      titulo: 'Escolha o período e os filtros',
      texto: 'Escolha o período: Hoje, 7 dias, Este mês, Mês passado, 90 dias, 12 meses, Tudo ou Escolher datas. Depois filtre por Forma de pagamento, Situação (Quitou, Parcial, Reparcelado, Estornado, Com juros/multa), Quem recebeu e Tipo de cobrança (Boleto, Crediário, Cartão, Mensalidade, Conta a receber).',
      marcar: [
        { alvo: V('90 dias'), legenda: 'Período' },
        { alvo: { css: 'select[aria-label="Forma de pagamento"] >> visible=true' }, legenda: 'Forma de pagamento' },
        { alvo: { css: 'select[aria-label="Quem recebeu"] >> visible=true' }, legenda: 'Quem recebeu' },
      ],
    },
    {
      fala: 'Aqui em cima, o total recebido e quantos recebimentos foram, com o ticket médio. Do lado, os juros e a multa que entraram, quantos pagamentos foram só em parte, quantos reparcelamentos e quantos estornos. Cada quadrinho é um botão: clica e a lista já filtra.',
      titulo: 'Leia os totais',
      texto: 'Total recebido mostra o valor, a quantidade de recebimentos e o ticket médio. Ao lado: Juros e multa recebidos, Pagos em parte, Reparcelamentos e Estornos. Cada quadro é um botão: clique para filtrar a lista só por aquilo.',
      marcar: [
        { alvo: V('Total recebido'), legenda: 'Total recebido' },
        { alvo: V('Juros e multa recebidos'), legenda: 'Juros e multa' },
        { alvo: V('Reparcelamentos'), legenda: 'Reparcelamentos' },
      ],
    },
    {
      fala: 'Mais abaixo, o gráfico Como pagaram mostra o que foi Pix, dinheiro, cartão ou boleto, com a porcentagem de cada um. E o gráfico Recebido por dia mostra em que dias entrou mais dinheiro. Clica numa barra e a lista fica só com aquele dia.',
      titulo: 'Veja como pagaram e o recebido por dia',
      texto: 'Como pagaram mostra o valor e a porcentagem de cada forma (Pix, Dinheiro, Cartão, Boleto…). Recebido por dia mostra em que dias entrou mais dinheiro: clique numa barra para ver só aquele dia. O quadro O que foi pago separa boleto, crediário, cartão e mensalidade, e Quem mais pagou lista os melhores clientes.',
      marcar: [
        { alvo: V('Como pagaram'), legenda: 'Como pagaram' },
        { alvo: V('Recebido por dia'), legenda: 'Por dia' },
        { alvo: V('Quem mais pagou'), legenda: 'Quem mais pagou' },
      ],
    },
    {
      fala: 'Na lista de recebimentos, cada linha mostra a data, o cliente, se quitou, se pagou em parte ou se foi reparcelamento, a forma de pagamento, a notinha que foi paga, e quem recebeu. Clica na linha e abre a história completa da conta: parcelas, pagamentos e o que falta.',
      titulo: 'Entenda cada recebimento',
      texto: 'A lista Recebimentos mostra, em cada linha: data e hora, cliente, a situação (Quitou, Pagou em parte, Reparcelamento, Estornado), a forma de pagamento, a conta paga, a venda, o boleto e o Caixa, e quem recebeu. Clique na linha para abrir a história completa da conta.',
      marcar: [
        { alvo: { css: 'h2:text-is("Recebimentos") >> visible=true' }, legenda: 'Lista de recebimentos' },
        { alvo: V('Quitou'), legenda: 'Situação' },
      ],
    },
    {
      antes: [{ tipo: 'clicar', alvo: V('O que falta receber'), seguro: true, espera: 15000 }],
      fala: 'Agora na aba O que falta receber. Em cima, o total a receber, quanto está atrasado, quanto ainda vai vencer, e as contas pagas só em parte. Tem também o alerta de boleto que o banco já pagou, mas ainda não foi baixado no sistema. Embaixo, a lista das contas em aberto, com os dias de atraso. É só clicar numa conta pra ver tudo dela.' + FIM,
      titulo: 'Veja o que falta receber',
      texto: 'Na aba O que falta receber, os quadros mostram Falta receber, Atrasado, A vencer, Pagas em parte e Boleto pago sem baixa (o banco já pagou, mas a conta ainda está aberta no sistema). Abaixo, a lista Contas em aberto, com os dias de atraso. Clique numa conta para ver as parcelas e os pagamentos.' + FIM,
      marcar: [
        { alvo: V('Falta receber'), legenda: 'Falta receber' },
        { alvo: V('Atrasado'), legenda: 'Atrasado' },
        { alvo: V('Contas em aberto'), legenda: 'Contas em aberto' },
      ],
    },
  ],
};
roteiro.passos.forEach((p) => { p.borrar = BORRAR; });
module.exports = roteiro;
