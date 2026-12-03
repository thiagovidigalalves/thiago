// DRE rolado até o resultado (Thiago Informática, só leitura, valores fictícios). Saída: .limpo/tv-thiago-dre/passo-1.png
module.exports = {
  id: 'tv-thiago-dre', titulo: 'DRE (Thiago Informática, só leitura)', empresa: 'EMP_MT236D4F_KRZBER',
  passos: [{ ir: '/relatorios/dre', espera: 16000, titulo: 'dre', antes: [{ tipo: 'rolar', y: 1150, espera: 1500 }] }],
};
