// Prints do vídeo de TV na DEMONSTRAÇÃO (dados fictícios; lança de verdade só o que está dito). Saída: .limpo/tv-demo/passo-N.png
// 1-3 Lançamentos IA (tela, pergunta, resposta) · 4 tributação IA
module.exports = {
  id: 'tv-demo', titulo: 'Prints do vídeo de TV (Demonstração)', empresa: 'EMP_DEMOTHGE_STOR01', gravaDados: true, valoresReais: true,
  manter: ['Fone de Ouvido Bluetooth Sport X9', 'Pagar a conta de água amanhã, 180 reais', '180', 'Água'],
  passos: [
    { ir: '/assistente?aba=lancar', espera: 6000, titulo: 'lancar-tela', antes: [{ tipo: 'esperar', alvo: { placeholder: 'Responda à IA ou descreva um lançamento...' }, limite: 60000, espera: 1200 }] },
    { titulo: 'lancar-pergunta', antes: [
      { tipo: 'preencher', alvo: { placeholder: 'Responda à IA ou descreva um lançamento...' }, valor: 'Pagar a conta de água amanhã, 180 reais', espera: 800 },
      { tipo: 'tecla', tecla: 'Enter', espera: 1000 },
      { tipo: 'esperar', alvo: { texto: /Posso lançar/ }, limite: 60000, espera: 1500 },
    ] },
    { titulo: 'lancar-pronto', antes: [
      { tipo: 'clicar', alvo: { papel: 'button', nome: 'Lançar agora' }, espera: 1000 },
      { tipo: 'esperar', alvo: { texto: /Registro confirmado/ }, limite: 90000, espera: 1500 },
    ] },
    { ir: '/cadastros/produtos', espera: 9000, titulo: 'tributacao-ia', antes: [
      { tipo: 'clicar', alvo: { papel: 'button', nome: 'Novo produto' }, seguro: true, espera: 1800 },
      { tipo: 'esperar', alvo: { papel: 'heading', nome: 'Novo produto' }, espera: 600 },
      { tipo: 'preencher', alvo: { css: 'div.space-y-1\\.5:has(> label:text-is("Nome do produto *")) input', dentro: 'dialog' }, valor: 'Fone de Ouvido Bluetooth Sport X9', espera: 800 },
      { tipo: 'clicar', alvo: { papel: 'button', nome: /Tributação IA/, dentro: 'dialog' }, seguro: true, espera: 1500 },
      { tipo: 'esperar', alvo: { papel: 'button', nome: 'Aplicar no produto' }, limite: 90000, espera: 1500 },
    ] },
  ],
};
