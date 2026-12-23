#!/usr/bin/env node
/* Monta o ÁUDIO da propaganda TH Atendimento v5 e junta com a imagem.
   Uso: node tutoriais/animacoes/atende2/montar-audio.js <video-sem-audio.mp4> <saida.mp4>
   Mistura: voz ORIGINAL do dono (vídeo dele + áudios dele no WhatsApp) + narração na voz clonada (ElevenLabs) + música + efeitos tonais.
   A música abaixa sozinha quando alguém fala (sidechain). */
const path = require('path'), fs = require('fs');
const { execFileSync } = require('child_process');
const { falar } = require('../../video-voz.js');
// voz do CLIENTE que pergunta (pedido do dono, 23/12/2026: não pode ser a voz dele). Carrega de novo o módulo com outra voz.
const VOZ_CLIENTE = process.env.VOZ_CLIENTE || 'JWL4Gsr1uBONNeQF3VsB'; // "Mateus - Brazilian Young Narrator"
const voz_antiga = process.env.ELEVENLABS_VOZ; process.env.ELEVENLABS_VOZ = VOZ_CLIENTE;
delete require.cache[require.resolve('../../video-voz.js')];
const falarCliente = require('../../video-voz.js').falar;
if (voz_antiga === undefined) delete process.env.ELEVENLABS_VOZ; else process.env.ELEVENLABS_VOZ = voz_antiga;
const AQUI = __dirname, AU = path.join(AQUI, 'audio'), SONS = path.join(AQUI, '..', '..', 'audio');
const T = JSON.parse(fs.readFileSync(path.join(AQUI, 'tempos.json'), 'utf8'));
const P = 10.7, FIM = 51.6, DUR = 61;
const seg = id => P + T.segs[id].ini;
const NARRA = [
  [seg('s2') + 0.1, 'A inteligência artificial responde sozinha.'],
  [seg('s4') + 0.3, 'Pediu foto? Ela manda, com preço e estoque, direto do seu cadastro.'],
  [seg('s7') + 0.1, 'Quanto ele deve? Ela mostra parcela por parcela.'],
  [seg('s9') + 0.2, 'Pediu o Pix? O cliente escolhe as parcelas e paga com QR Code, na hora.'],
  [seg('s10') + 0.2, 'E o sistema dá baixa sozinho.'],
  [FIM + 0.4, 'TH Atendimento. Seu WhatsApp respondendo a qualquer hora, sem perder venda. Chama a Thiago Informática e peça sua demonstração.'],
];
const FX = [[0.15, 'brilho', .8], [0.9, 'fx-ding', .5], [2.9, 'toque', .7], [P - .05, 'toque', .7], [FIM - .05, 'toque', .7], [FIM + .3, 'sino', .7],
  ...['s2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10'].map(id => [seg(id) - 0.02, 'pop', .55]),
  [seg('s4') + 1.4, 'pop', .4], [seg('s4') + 2.1, 'pop', .4], [seg('s7') + .7, 'moeda', .6], [seg('s9') + 3.4, 'fx-ding', .6], [seg('s10') + .8, 'moeda', .7], [FIM + 3.8, 'fx-ding', .6]];
const entradas = [], filtros = [], voz = [], fx = [];
let n = 1;
const add = (arq, t, vol, lista, extra = '') => { const k = n++; entradas.push('-i', arq); const ms = Math.round(t * 1000); filtros.push(`[${k}:a]${extra}adelay=${ms}|${ms},volume=${vol}[a${k}]`); lista.push(`[a${k}]`); };
add(path.join(AU, 'dono.wav'), 3.0, 1.0, voz, 'highpass=f=70,');
// os áudios do dono no WhatsApp (s1, s3, s6, s8) foram trocados pela voz de IA (pedido do dono, 23/12/2026); os demais cortes ficam sem áudio original
const PERGUNTAS = [['s1', .4, 'Tá joia. Boa tarde. Tem mouse aí?'], ['s3', .6, 'Pode, pode. Me manda as fotos aqui.'], ['s6', .9, 'Tem como você olhar quanto eu tô devendo aí?'], ['s8', .4, 'Me manda o Pix aí pra mim pagar.']];
for (const [id, d, txt] of PERGUNTAS) { const f = falarCliente(txt); add(f.arquivo, seg(id) + d, 1.0, voz); console.log(`pergunta ${id}: ${f.dur.toFixed(1)}s (janela ${T.segs[id].dur}s)`); }
const dur = {};
for (const [t, txt] of NARRA) { const f = falar(txt); add(f.arquivo, t, 1.0, voz); console.log(`narração @${t.toFixed(1)}s: ${f.dur.toFixed(1)}s`); }
for (const [t, som, vol] of FX) { const f = path.join(SONS, som + '.mp3'); if (fs.existsSync(f)) add(f, t, vol * 0.6, fx); }
const mus = path.join(SONS, 'musica-empolgante.mp3');
entradas.push('-stream_loop', '-1', '-i', mus); const km = n++;
filtros.push(`[${km}:a]volume=0.5,atrim=0:${DUR},afade=t=in:d=1,afade=t=out:st=${DUR - 2}:d=2[mus]`);
filtros.push(`${voz.join('')}amix=inputs=${voz.length}:normalize=0,alimiter=limit=0.9[vz0]`, `[vz0]asplit=2[vz][vzs]`, `[vzs]apad[vzp]`);
filtros.push(`[mus][vzp]sidechaincompress=threshold=0.02:ratio=10:attack=20:release=500[musd]`);
filtros.push(`${fx.join('')}amix=inputs=${fx.length}:normalize=0[fxs]`);
filtros.push(`[vz][musd][fxs]amix=inputs=3:normalize=0,alimiter=limit=0.8:level=false,loudnorm=I=-14:TP=-1.5:LRA=9,apad[a]`);
const [video, saida] = process.argv.slice(2);
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', video, ...entradas, '-filter_complex', filtros.join(';'), '-map', '0:v', '-map', '[a]', '-t', String(DUR), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', saida], { stdio: 'inherit' });
console.log('✅', saida);
