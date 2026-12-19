// Dono atendendo o pedido na Loja online da Vila Bela Moda (precisa do pedido nº N em "novo"): NODE_PATH=/opt/node-tools/node_modules node tutoriais/gravar-loja-pc.js 1004
// Dono atendendo o pedido na Loja online da Vila Bela Moda (demo). Muda o pedido de verdade (dados fictícios).
const { chromium } = require('/opt/node-tools/node_modules/playwright'); const fs = require('fs');
const NUM = process.argv[2] || '1004';
const ESC = `(() => {
  const rodar = () => {
    for (const el of document.querySelectorAll('div,section,a,button')) {
      const t = (el.innerText || '').trim(); if (!t || t.length > 90) continue; const rr = el.getBoundingClientRect(); if (rr.height > 130 || rr.height < 10) continue;
      if (/^WhatsApp desconectado/.test(t) || /^Precisa de ajuda\\?/.test(t) || /^Modo superadmin/.test(t)) { el.style.display = 'none'; let p = el.parentElement; while (p && p !== document.body) { const cs = getComputedStyle(p); if (cs.position === 'fixed' && (p.innerText || '').trim().length < 120 && p.getBoundingClientRect().height < 200) { p.style.display = 'none'; break; } p = p.parentElement; } }
    }
  };
  setInterval(rodar, 300);
})();`;
(async () => {
  const b = await chromium.launch();
  const cs = await b.newContext({ viewport: { width: 1606, height: 768 }, locale: 'pt-BR', storageState: '/home/user/thiago/tutoriais/.sessao.json', recordVideo: { dir: 'tutoriais/.rec-loja/pc', size: { width: 1606, height: 768 } } });
  await cs.addInitScript(require('./cursor-gravacao.js')); await cs.addInitScript(ESC);
  const p = await cs.newPage(); globalThis.__p = p; const T0 = Date.now(); const M = {};
  const mark = n => { M[n] = (Date.now() - T0) / 1000; console.log('MARK', n, M[n].toFixed(1)); };
  const w = ms => p.waitForTimeout(ms);
  const mover = async loc => { await loc.scrollIntoViewIfNeeded(); const bb = await loc.boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 18 }); await w(350); };
  const clicar = async loc => { await mover(loc); await p.mouse.down(); await w(90); await p.mouse.up(); };
  const card = () => p.locator('[data-pedido-card]').filter({ hasText: `nº ${NUM}` }).first();
  await p.goto('https://thgestor.thiagoinformatica.com.br/comercial/loja-online?empresa=EMP_DEMOMODA_LOJA01', { waitUntil: 'domcontentloaded' });
  await p.locator('[data-pedido-card]').first().waitFor({ timeout: 60000 }); await w(3500); mark('abriu');
  await mover(card()); await w(1200); mark('card');
  await clicar(card().locator('button.line-clamp-1, button:has-text("1×")').first()); await w(1800); mark('itens');
  const cad = card().getByRole('button', { name: /Cadastrar cliente/ });
  if (await cad.count()) { await clicar(cad); await w(2600); } mark('cliente');
  await clicar(card().getByRole('button', { name: /Confirmado/ })); await w(3200); mark('confirmou');
  const prox = async (re, nome) => { const bt = card().getByRole('button', { name: re }).first(); if (await bt.count()) { await clicar(bt); await w(2600); } mark(nome); };
  await prox(/Separando/, 'separando'); await prox(/Pronto/, 'pronto');
  await clicar(p.getByRole('button', { name: 'Resultados' })); await w(3500); mark('resultados');
  await p.goto('https://thgestor.thiagoinformatica.com.br/configuracoes/loja-online?empresa=EMP_DEMOMODA_LOJA01', { waitUntil: 'domcontentloaded' }); await w(5000);
  await clicar(p.getByText('Divulgar', { exact: true }).first()); await w(3200); mark('divulgar');
  await mover(p.getByRole('button', { name: /Mandar no WhatsApp/ })); await w(2000); mark('mandar');
  fs.writeFileSync('tutoriais/.rec-loja/pc-marks.json', JSON.stringify(M, null, 1));
  await cs.close(); await b.close();
})().catch(async e => { console.error('ERRO', e.message.split('\n')[0]); try { await globalThis.__p.screenshot({ path: 'tutoriais/.rec-loja/erro-pc.png' }); } catch (x) {} process.exit(1); });
