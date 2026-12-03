// Repete só as Notas emitidas da Thiago Informática (a 1ª tentativa saiu com a tela ainda carregando). SÓ LEITURA.
module.exports = {
  id: 'promo-fiscal-thiago-b', titulo: 'Notas emitidas (Thiago Informática, só leitura)', empresa: 'EMP_MT236D4F_KRZBER',
  passos: [{ ir: '/fiscal/gerados', espera: 12000, titulo: 'notas-emitidas', antes: [{ tipo: 'esperar', alvo: { css: 'tbody tr button:has-text("#"), tbody tr td:has-text("NFC-e"), tbody tr td:has-text("NF-e")' }, limite: 120000, espera: 3000 }] }],
};
