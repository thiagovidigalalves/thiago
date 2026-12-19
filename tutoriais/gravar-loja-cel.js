// Gravação real do cliente comprando no site da Vila Bela Moda (EMP_DEMOMODA_LOJA01, /loja/demo-moda) no celular. Cria 1 pedido de verdade (dados fictícios). Rodar da raiz: NODE_PATH=/opt/node-tools/node_modules node tutoriais/gravar-loja-cel.js
// Cliente comprando no site real da Vila Bela Moda (demo). Cria 1 pedido de verdade na EMP_DEMOMODA_LOJA01 (dados fictícios).
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const SITE = 'https://thgestor.thiagoinformatica.com.br/loja/demo-moda';
(async () => {
  let q0;
  const b = await chromium.launch({ args: ['--force-device-scale-factor=2'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'pt-BR',
    recordVideo: { dir: 'tutoriais/.rec-loja/cel', size: { width: 780, height: 1688 } } });
  const q = await ctx.newPage(); q0=q; process.on('unhandledRejection', async (e)=>{ console.log('ERR', e.message.split('\n')[0]); await q0.screenshot({path:'tutoriais/.rec-loja/erro.png'}).catch(()=>{}); console.log((await q0.innerText('body').catch(()=>'')).replace(/\n+/g,' | ').slice(-400)); process.exit(1); }); const T0 = Date.now(); const marks = {}; const mk = (k) => { marks[k] = (Date.now() - T0) / 1000; console.log(k, marks[k].toFixed(1)); };
  q.on('popup', async pp => { console.log('POPUP', pp.url().slice(0, 200)); await pp.close().catch(() => {}); });
  await q.addInitScript(() => {
    const dot = () => { const d = document.createElement('div'); d.id = '__dedo'; d.style.cssText = 'position:fixed;width:46px;height:46px;border-radius:50%;background:rgba(37,99,235,.35);border:3px solid rgba(37,99,235,.9);pointer-events:none;z-index:2147483647;opacity:0;transform:translate(-50%,-50%);transition:opacity .15s'; document.documentElement.appendChild(d); return d; };
    const show = (x, y) => { const d = document.getElementById('__dedo') || dot(); d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.opacity = 1; clearTimeout(d._t); d._t = setTimeout(() => (d.style.opacity = 0), 420); };
    window.__dedo = show;
  });
  await q.goto(SITE, { waitUntil: 'domcontentloaded' }); await q.waitForTimeout(6000);
  const toque = async (loc) => { await loc.scrollIntoViewIfNeeded().catch(() => {}); const bb = await loc.boundingBox(); await q.evaluate(([x, y]) => window.__dedo(x, y), [bb.x + bb.width / 2, bb.y + bb.height / 2]); await q.waitForTimeout(350); await loc.tap(); };
  const rolar = async (px, ms) => { const n = Math.round(ms / 40); for (let i = 0; i < n; i++) { await q.evaluate((d) => window.scrollBy(0, d), px / n); await q.waitForTimeout(40); } };
  mk('inicio'); await q.waitForTimeout(1500);
  await rolar(520, 2600); mk('rolou'); await q.waitForTimeout(600);
  await rolar(-520, 1200); await q.waitForTimeout(300);
  mk('abrir'); await toque(q.getByText('Vestido Midi Floral').first()); await q.waitForTimeout(2200);
  mk('cor'); await toque(q.getByRole('button', { name: 'Estampado' })); await q.waitForTimeout(900);
  mk('tam'); await toque(q.getByRole('button', { name: 'M', exact: true })); await q.waitForTimeout(900);
  mk('add'); await toque(q.getByRole('button', { name: /^Adicionar/ })); await q.waitForTimeout(1800);
  mk('segundo'); await toque(q.getByText('Blusa de Linho').first()); await q.waitForTimeout(2000);
  await toque(q.getByRole('button', { name: 'Off White' })); await q.waitForTimeout(700);
  await toque(q.getByRole('button', { name: 'P', exact: true })); await q.waitForTimeout(700);
  await toque(q.getByRole('button', { name: /^Adicionar/ })); await q.waitForTimeout(1800);
  mk('carrinho'); await toque(q.getByText('Ver carrinho')); await q.waitForTimeout(2200);
  mk('dados'); await toque(q.getByPlaceholder(/99999-9999/)); await q.keyboard.type('00987654321', { delay: 120 }); await q.waitForTimeout(500);
  await q.keyboard.press('Tab'); await q.waitForTimeout(500); await q.evaluate(() => { const r = document.activeElement.getBoundingClientRect(); window.__dedo(r.x + r.width / 2, r.y + r.height / 2); }); await q.keyboard.type('Marina Duarte', { delay: 110 }); await q.waitForTimeout(600);
  mk('pagar'); await toque(q.getByRole('button', { name: /Pix na entrega/ })); await q.waitForTimeout(900);
  await q.screenshot({ path: 'tutoriais/.rec-loja/cel-antes-enviar.png' });
  mk('enviar'); await toque(q.getByRole('button', { name: /Enviar pedido/ })); await q.waitForTimeout(5000);
  mk('fim'); await q.screenshot({ path: 'tutoriais/.rec-loja/cel-depois.png' });
  console.log((await q.innerText('body')).replace(/\n+/g, ' | ').slice(0, 500)); console.log(q.url());
  await q.waitForTimeout(1500);
  await ctx.close(); await b.close();
  fs.writeFileSync('tutoriais/.rec-loja/cel-marks.json', JSON.stringify(marks, null, 1));
  console.log(fs.readdirSync('tutoriais/.rec-loja/cel'));
})();
