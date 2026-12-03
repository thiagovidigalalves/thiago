// Telas com números COERENTES (valores do próprio demo; nomes de clientes e funcionários continuam fictícios) para o vídeo de TV.
// Saída: .limpo/tv-v2/passo-N.png (1 DRE · 2 fluxo de caixa · 3 técnico (cartões) · 4 vendedor + IA · 5 folha · 6 pagamentos · 7 cobrança · 8 CRM · 9 avaliações)
module.exports = {
  id: 'tv-v2', titulo: 'Prints do vídeo de TV (Demonstração, números coerentes)', empresa: 'EMP_DEMOTHGE_STOR01', valoresReais: true,
  passos: [
    { ir: '/relatorios/dre', espera: 16000, titulo: 'dre', antes: [{ tipo: 'rolar', y: 1150, espera: 1500 }] },
    { ir: '/relatorios/fluxo-caixa', espera: 16000, titulo: 'fluxo-caixa' },
    { ir: '/relatorios/servicos/lucro-tecnico', espera: 18000, titulo: 'tecnico-cards', antes: [{ tipo: 'rolar', y: 700, espera: 1500 }] },
    { ir: '/relatorios/funcionarios/vendedor-compensa', espera: 18000, titulo: 'vendedor-ia', antes: [
      { tipo: 'clicar', alvo: { papel: 'button', nome: /Pedir análise da IA/ }, seguro: true, espera: 2000 },
      { tipo: 'esperar', alvo: { papel: 'button', nome: /Analisar de novo/ }, limite: 120000, espera: 3500 },
    ] },
    { ir: '/funcionarios', espera: 18000, titulo: 'folha-painel' },
    { ir: '/funcionarios/pagamentos', espera: 16000, titulo: 'folha-pagamentos' },
    { ir: '/financeiro/cobranca', espera: 20000, titulo: 'cobranca' },
    { ir: '/relatorios/crm', espera: 20000, titulo: 'crm' },
    { ir: '/whatsapp/avaliacoes', espera: 16000, titulo: 'avaliacoes' },
  ],
};
