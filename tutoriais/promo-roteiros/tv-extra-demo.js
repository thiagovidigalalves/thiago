// Painel (valores do próprio demo, sem nomes) e curva ABC (nomes/valores fictícios). Saída: .limpo/tv-extra-demo/passo-N.png (1 painel · 2 curva ABC)
module.exports = {
  id: 'tv-extra-demo', titulo: 'Prints do vídeo de TV: painel e curva ABC (Demonstração)', empresa: 'EMP_DEMOTHGE_STOR01', valoresReais: true,
  passos: [
    { ir: '/', espera: 20000, titulo: 'painel', antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Começar o dia' }, seguro: true, opcional: true, espera: 4000 }] },
    { ir: '/relatorios/curva-abc', espera: 18000, titulo: 'curva-abc' },
  ],
};
