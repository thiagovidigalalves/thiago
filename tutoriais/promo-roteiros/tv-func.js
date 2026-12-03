// Telas com FUNCIONÁRIOS e valores de salário (técnico, vendedor, folha): nomes fictícios fixos e valores inventados (valoresReais desligado).
// Saída: .limpo/tv-func/passo-N.png (1 técnico · 2 vendedor + IA · 3 técnico (cartões) · 4 vendedor (cartões) · 5 painel da folha · 6 pagamentos)
module.exports = {
  id: 'tv-func', titulo: 'Prints do vídeo de TV: funcionários (nomes fictícios)', empresa: 'EMP_DEMOTHGE_STOR01',
  passos: [
    { ir: '/relatorios/servicos/lucro-tecnico', espera: 20000, titulo: 'tecnico-compensa' },
    { ir: '/relatorios/funcionarios/vendedor-compensa', espera: 18000, titulo: 'vendedor-ia', antes: [
      { tipo: 'clicar', alvo: { papel: 'button', nome: /Pedir análise da IA/ }, seguro: true, espera: 2000 },
      { tipo: 'esperar', alvo: { papel: 'button', nome: /Analisar de novo/ }, limite: 120000, espera: 3500 },
    ] },
    { ir: '/relatorios/servicos/lucro-tecnico', espera: 18000, titulo: 'tecnico-cards', antes: [{ tipo: 'rolar', y: 700, espera: 1500 }] },
    { ir: '/relatorios/funcionarios/vendedor-compensa', espera: 18000, titulo: 'vendedor-cards', antes: [{ tipo: 'rolar', y: 900, espera: 1500 }] },
    { ir: '/funcionarios', espera: 18000, titulo: 'folha-painel' },
    { ir: '/funcionarios/pagamentos', espera: 16000, titulo: 'folha-pagamentos' },
  ],
};
