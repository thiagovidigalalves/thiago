// OS por voz DE VERDADE (03/12/2026): o robô "fala" a OS pelo microfone de teste (áudio na voz do Thiago, audio-mic/os-voz.wav) e a IA preenche a tela.
// Roda com TUTORIAL_MIC_WAV=tutoriais/audio-mic/os-voz.wav. NÃO salva a OS. Saída: .limpo/tv-os/passo-N.png (1 tela da nova OS · 2 gravando · 3 preenchida)
module.exports = {
  id: 'tv-os', titulo: 'Prints do vídeo de TV: OS por voz', empresa: 'EMP_DEMOTHGE_STOR01', gravaDados: true,
  manter: ['Joana Exemplo', 'Notebook Dell Inspiron'],
  passos: [
    { ir: '/comercial/ordens-servico', espera: 10000, titulo: 'os-voz-tela', antes: [
      { tipo: 'clicar', alvo: { papel: 'button', nome: 'Nova ordem' }, seguro: true, espera: 2500 },
      { tipo: 'esperar', alvo: { css: '[data-microfone-ia]' }, limite: 40000, espera: 1500 },
    ] },
    { titulo: 'os-voz-gravando', antes: [
      { tipo: 'clicar', alvo: { css: '[data-microfone-ia]' }, seguro: true, espera: 500 },
      { tipo: 'esperar', alvo: { css: '[data-microfone-ia]:has-text("Parar")' }, limite: 15000, espera: 7500 },
    ] },
    { titulo: 'os-voz-pronta', antes: [
      { tipo: 'clicar', alvo: { css: '[data-microfone-ia]' }, seguro: true, espera: 1500 },
      { tipo: 'esperar', alvo: { texto: /Cliente selecionado/ }, limite: 120000, espera: 3000 },
    ] },
  ],
};
