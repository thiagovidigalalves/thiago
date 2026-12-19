// Propaganda Preço inteligente + Compra inteligente: gravação real na Demonstração (EMP_DEMOTHGE_STOR01). NUNCA clica em Aplicar / Pôr na lista / Mandar no WhatsApp (só passa o mouse).
// NODE_PATH=/opt/node-tools/node_modules node tutoriais/gravar-preco.js
const { chromium } = require('/opt/node-tools/node_modules/playwright'); const fs = require('fs');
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
  fs.mkdirSync('tutoriais/.rec-preco', { recursive: true });
  const b = await chromium.launch(); const U = 'https://thgestor.thiagoinformatica.com.br'; const M = {};
  const novo = async (w0, dir) => {
    const cs = await b.newContext({ viewport: { width: w0, height: 1000 }, locale: 'pt-BR', storageState: '/home/user/thiago/tutoriais/.sessao.json', recordVideo: { dir: 'tutoriais/.rec-preco/' + dir, size: { width: w0, height: 1000 } } });
    await cs.addInitScript(require('./cursor-gravacao.js')); await cs.addInitScript(ESC);
    const p = await cs.newPage(); globalThis.__p = p; const T0 = Date.now();
    const mark = n => { M[n] = (Date.now() - T0) / 1000; console.log('MARK', n, M[n].toFixed(1)); };
    const w = ms => p.waitForTimeout(ms);
    const mover = async loc => { await loc.scrollIntoViewIfNeeded(); const bb = await loc.boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 18 }); await w(350); };
    const clicar = async loc => { await mover(loc); await p.mouse.down(); await w(90); await p.mouse.up(); };
    return { cs, p, mark, w, mover, clicar };
  };
  // 1) Preço inteligente (viewport 1400 de largura)
  let c = await novo(1400, 'v1'); let { p, mark, w, mover, clicar } = c;
  await p.goto(U + '/estoque/preco-inteligente?empresa=EMP_DEMOTHGE_STOR01', { waitUntil: 'domcontentloaded' });
  await p.locator('tr').filter({ hasText: 'Computador Completo H61' }).first().waitFor({ timeout: 60000 }); await w(3500); mark('preco');
  await clicar(p.getByRole('button', { name: /No prejuízo/ })); await w(2500); mark('prejuizo');
  const row = p.locator('tr').filter({ hasText: 'Computador Completo H61' }).first();
  await mover(row); await w(1800); mark('linha');
  await clicar(row.locator('input').nth(2)); await p.keyboard.press('Control+A'); await p.keyboard.type('40', { delay: 260 }); await w(2800); mark('digitou');
  await mover(p.getByRole('button', { name: /Aplicar/ })); await w(2200); mark('aplicar');
  fs.writeFileSync('tutoriais/.rec-preco/marks1.json', JSON.stringify(M, null, 1));
  await c.cs.close();
  // 2) Compra inteligente (viewport 1200 de largura)
  for (const k of Object.keys(M)) delete M[k];
  c = await novo(1200, 'v2'); ({ p, mark, w, mover, clicar } = c);
  await p.goto(U + '/estoque/compra-inteligente?empresa=EMP_DEMOTHGE_STOR01', { waitUntil: 'domcontentloaded' });
  await p.getByRole('button', { name: 'Calcular', exact: true }).waitFor({ timeout: 60000 }); await w(3000); mark('compra');
  await mover(p.getByRole('button', { name: 'Últimos 90 dias' })); await w(1500); mark('periodo');
  await clicar(p.getByRole('button', { name: 'Calcular', exact: true })); await w(1500); await p.getByText(/pedido aprox/).first().waitFor({ timeout: 90000 }); await w(2500); mark('resultado');
  await p.mouse.wheel(0, 520); await w(2800); mark('cards');
  await p.mouse.wheel(0, 380); await w(2200); mark('lista');
  const pedir = p.locator('xpath=//*[contains(text(),"Caixa de som altomex")]/ancestor::*[.//input[@type="number"]][1]').locator('input[type=number]').first();
  await clicar(pedir); await p.keyboard.press('Control+A'); await p.keyboard.type('5', { delay: 260 }); await w(1800); mark('pedir');
  await mover(p.getByRole('button', { name: /Pôr na lista A comprar/ }).first()); await w(1800); mark('listaacomprar');
  await mover(p.getByRole('button', { name: /Mandar pelo WhatsApp/ }).first()); await w(2200); mark('zap');
  fs.writeFileSync('tutoriais/.rec-preco/marks2.json', JSON.stringify(M, null, 1));
  await c.cs.close(); await b.close();
})().catch(async e => { console.error('ERRO', e.message.split('\n')[0]); try { await globalThis.__p.screenshot({ path: 'tutoriais/.rec-preco/erro.png' }); } catch (x) {} process.exit(1); });
