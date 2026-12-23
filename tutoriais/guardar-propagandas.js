#!/usr/bin/env node
/**
 * GUARDA as propagandas (vídeos de status) que ficam fora do git por serem pesadas.
 * Sobe cada mp4 final para os arquivos do sistema (mesmo envio do publicar-video.js) e anota o link em
 * `tutoriais/propagandas.json` + `docs/PROPAGANDAS.md` (índice que o dono consulta; commitado no repositório).
 * Já subido (mesmo tamanho) não sobe de novo. Uso: node tutoriais/guardar-propagandas.js [pasta-ou-arquivo ...]
 * Sem argumento: todas as pastas de propaganda de `ajuda/`. Ignora leve.mp4, teste-*.mp4 e clipes soltos.
 */
const fs = require('fs'), path = require('path');
const C = require('./capturar.js');
const APP = '6a8469ea2eec118b03c63b1e', API = `https://base44.app/api/apps/${APP}`, RAIZ = path.resolve(__dirname, '..');
const PASTAS = ['atende-promo', 'saude-fiscal-promo', 'preco', 'loja-moda', 'movel', 'painel-dono', 'entrada-foto', 'ponto-escala', 'assinatura', 'elmotores', 'guardiao-promo'];
const JSON_ = path.join(__dirname, 'propagandas.json'), MD = path.join(RAIZ, 'docs', 'PROPAGANDAS.md');
function token() { const s = JSON.parse(fs.readFileSync(C.SESSAO, 'utf8')); for (const o of s.origins || []) for (const i of o.localStorage || []) if (/token/i.test(i.name) && String(i.value || '').length > 40) return i.value.replace(/^"|"$/g, ''); throw new Error('Sem sessão do robô.'); }
async function subir(arq, tok) { const fd = new FormData(); fd.append('file', new Blob([fs.readFileSync(arq)]), path.basename(arq));
  const r = await fetch(`${API}/integration-endpoints/Core/UploadFile`, { method: 'POST', headers: { Authorization: 'Bearer ' + tok }, body: fd });
  const j = await r.json().catch(() => ({})); if (!r.ok || !j.file_url) throw new Error(`${path.basename(arq)}: ${r.status} ${JSON.stringify(j).slice(0, 160)}`); return j.file_url; }
(async () => {
  const tok = token(); const reg = fs.existsSync(JSON_) ? JSON.parse(fs.readFileSync(JSON_, 'utf8')) : {};
  let arqs = process.argv.slice(2).flatMap(a => { const p = path.resolve(a); return fs.statSync(p).isDirectory() ? fs.readdirSync(p).map(f => path.join(p, f)) : [p]; });
  if (!arqs.length) arqs = PASTAS.flatMap(d => { const p = path.join(RAIZ, 'ajuda', d); return fs.existsSync(p) ? fs.readdirSync(p).map(f => path.join(p, f)) : []; });
  arqs = arqs.filter(f => f.endsWith('.mp4') && !/(^|\/)(leve|teste-[^/]*)\.mp4$/.test(f));
  for (const f of arqs) {
    const k = path.relative(RAIZ, f), tam = fs.statSync(f).size;
    if (reg[k] && reg[k].tamanho === tam) { console.log('= já guardado', k); continue; }
    try { const url = await subir(f, tok); reg[k] = { url, tamanho: tam, guardado_em: new Date().toISOString().slice(0, 10) }; console.log('✅', k, (tam / 1048576).toFixed(1) + ' MB'); fs.writeFileSync(JSON_, JSON.stringify(reg, null, 1)); }
    catch (e) { console.log('✘', k, e.message); }
  }
  fs.mkdirSync(path.dirname(MD), { recursive: true });
  const linhas = Object.entries(reg).sort().map(([k, v]) => `| \`${k}\` | ${(v.tamanho / 1048576).toFixed(1)} MB | ${v.guardado_em} | [baixar](${v.url}) |`);
  fs.writeFileSync(MD, `# Propagandas (vídeos de status) guardadas\n\nOs mp4 pesados não ficam no git. Cada um foi enviado para os arquivos do sistema (links abaixo, é só abrir/baixar).\nGuardar um novo: \`node tutoriais/guardar-propagandas.js ajuda/<pasta>\` (atualiza este arquivo e \`tutoriais/propagandas.json\`).\nOs que estão no git ficam em \`ajuda/videos/promo-*.mp4\`.\n\n| Arquivo | Tamanho | Guardado em | Link |\n|---|---|---|---|\n${linhas.join('\n')}\n`);
  console.log('Índice: docs/PROPAGANDAS.md');
})();
