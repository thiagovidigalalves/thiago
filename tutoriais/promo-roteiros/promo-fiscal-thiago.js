// Prints para a propaganda "o que está liberado" (pedido do dono, 03/12/2026). THIAGO INFORMATICA, SÓ LEITURA:
// só abre telas (nenhum clique que grava, nenhuma venda, nenhuma nota). Nomes, CPF/CNPJ, telefones e valores saem fictícios (padrão do robô).
// Saída: .limpo/promo-fiscal-thiago/passo-N.png  (1 notas emitidas · 2 vendas · 3 pendências · 4 XML do contador · 5 orçamentos ·
// 6 contas a pagar · 7 contas a receber · 8 fluxo de caixa · 9 DRE · 10 BI de vendas)
module.exports = {
  id: 'promo-fiscal-thiago', titulo: 'Prints da propaganda (Thiago Informática, só leitura)', empresa: 'EMP_MT236D4F_KRZBER',
  passos: [
    { ir: '/fiscal/gerados', espera: 14000, titulo: 'notas-emitidas' },
    { ir: '/vendas', espera: 14000, titulo: 'vendas' },
    { ir: '/fiscal/erros', espera: 12000, titulo: 'pendencias' },
    { ir: '/fiscal/exportar-xmls', espera: 12000, titulo: 'xml-contador' },
    { ir: '/cadastros/orcamentos', espera: 12000, titulo: 'orcamentos' },
    { ir: '/financeiro/contas-pagar', espera: 14000, titulo: 'contas-pagar' },
    { ir: '/financeiro/contas-receber', espera: 14000, titulo: 'contas-receber' },
    { ir: '/relatorios/fluxo-caixa', espera: 14000, titulo: 'fluxo-caixa' },
    { ir: '/relatorios/dre', espera: 14000, titulo: 'dre' },
    { ir: '/relatorios/vendas/bi', espera: 14000, titulo: 'bi-vendas' },
  ],
};
