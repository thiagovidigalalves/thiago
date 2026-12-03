// Prints do vídeo de TV (consultoria, 03/12/2026). THIAGO INFORMATICA, SÓ LEITURA. Saída: .limpo/tv-thiago/passo-N.png (1 painel · 2 DRE)
module.exports = {
  id: 'tv-thiago', titulo: 'Prints do vídeo de TV (Thiago Informática, só leitura)', empresa: 'EMP_MT236D4F_KRZBER',
  passos: [
    { ir: '/', espera: 22000, titulo: 'painel' },
    { ir: '/relatorios/dre', espera: 16000, titulo: 'dre', antes: [{ tipo: 'rolar', y: 650, espera: 1500 }] },
  ],
};
