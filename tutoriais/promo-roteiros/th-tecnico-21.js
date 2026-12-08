// Refaz só o print do passo 21 do TH Técnico (lista com a OS nova, depois de voltar). Saída: TUTORIAL_SAIDA/th-tecnico-21/passo-1.png
module.exports = { id: 'th-tecnico-21', celular: true, titulo: 'passo 21', empresa: 'EMP_DEMOTHGE_STOR01', valoresReais: true, manter: ['Joana Exemplo', 'Notebook Dell Inspiron'],
  passos: [{ ir: '/apptecnico', espera: 15000, titulo: 'De volta à lista', antes: [{ tipo: 'clicar', alvo: { papel: 'button', nome: 'Ordens', exato: true }, seguro: true, espera: 2000 }], marcar: [{ alvo: { css: 'button.grid' }, legenda: 'Nossa OS' }] }] };
