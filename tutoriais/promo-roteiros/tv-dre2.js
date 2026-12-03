// DRE e fluxo de caixa do MÊS ANTERIOR (mês completo, números coerentes) da Demonstração. Saída: .limpo/tv-dre2/passo-N.png (1 DRE · 2 fluxo de caixa)
module.exports = {
  id: 'tv-dre2', titulo: 'DRE e fluxo (Demonstração, mês anterior)', empresa: 'EMP_DEMOTHGE_STOR01', valoresReais: true,
  passos: [
    { ir: '/relatorios/dre', espera: 8000, titulo: 'dre', antes: [
      { tipo: 'esperar', alvo: { texto: /Demonstrativo do resultado/ }, limite: 120000, espera: 2000 },
      { tipo: 'clicar', alvo: { papel: 'button', nome: /Mês anterior/ }, seguro: true, espera: 16000 },
      { tipo: 'esperar', alvo: { css: 'input[type=date][value="2026-11-01"]' }, limite: 60000, espera: 40000 },
      { tipo: 'rolar', y: 930, espera: 2500 },
    ] },
    { ir: '/relatorios/fluxo-caixa', espera: 14000, titulo: 'fluxo', antes: [
      { tipo: 'clicar', alvo: { papel: 'button', nome: /Mês anterior/ }, seguro: true, espera: 9000 },
    ] },
  ],
};
