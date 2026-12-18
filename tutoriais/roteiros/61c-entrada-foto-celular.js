// Versão CELULAR (em pé) da Entrada por Foto/PDF (pedido do dono, 17/12/2026): mesmo passo a passo do 61b, gravado no celular.
// Gravar: TUTORIAL_CELULAR=1 TUTORIAL_SEM_VINHETA=1 TUTORIAL_PEDIDO=entrada-foto/pedido-celular.png node tutoriais/video.js entrada-foto-celular
// Cada gravação precisa de pedido novo (veja o cabeçalho do 61b). Publica junto do vídeo deitado: video_celular em 'tut-entrada-foto'.
const base = require('./61b-entrada-foto.js');
const passos = base.passos.map((p) => ({ ...p, marcar: p.marcar ? p.marcar.map((m) => ({ ...m })) : p.marcar }));
passos[0] = { ...passos[0], semMenu: true, texto: 'No celular, abra Estoque, Entrada por Foto/PDF. Toque em Tirar foto ou escolher arquivos: abre a câmera do celular, ou a galeria.', fala: 'No celular, abre o menu, Estoque, Entrada por Foto ou PDF. Aí é só tocar em Tirar foto: ele abre a câmera do seu celular, ou a galeria, pra você escolher o pedido.' };
passos[2] = { ...passos[2], marcar: [passos[2].marcar[0], { alvo: { texto: /Dados lidos/ }, legenda: 'Lido do pedido' }] };
module.exports = {
  ...base,
  id: 'entrada-foto-celular',
  ordem: 61.6,
  celular: true,
  titulo: 'Entrada de mercadoria pela foto, no celular',
  assunto: { ...base.assunto, chave: [...base.assunto.chave, 'celular'], palavras: ['entrada pela foto no celular'] },
  fala: 'Oi! Aqui é o Thiago, da Thiago Informática. Neste vídeo eu vou dar entrada numa mercadoria direto do celular: tira a foto do pedido do fornecedor, e a inteligência artificial lê tudo. Bora lá!',
  passos,
};
