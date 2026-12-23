// Propaganda Guardião do Caixa: gravação real na Demonstração (EMP_DEMOTHGE_STOR01). Tela só de leitura; NUNCA clica em Salvar / Conferir agora / Foi normal (só passa o mouse; só abre Configurar, Descontos e Ver a prova). Clica só em "Conferir de novo".
// NODE_PATH=/opt/node-tools/node_modules node tutoriais/gravar-guardiao.js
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
const BLUR = `(() => { const r = () => { document.querySelectorAll('input[inputmode="tel"]').forEach(e => e.style.filter = 'blur(8px)');
  document.querySelectorAll('p,span,div,small').forEach(e => { if (e.children.length === 0 && /\\d{10,}/.test(e.textContent || '')) e.style.filter = 'blur(7px)'; }); }; setInterval(r, 150); })();`;
(async () => {
  fs.mkdirSync('tutoriais/.rec-guardiao', { recursive: true });
  const b = await chromium.launch(); const U = 'https://thgestor.thiagoinformatica.com.br'; const M = {};
  const cs = await b.newContext({ viewport: { width: 1200, height: 1000 }, locale: 'pt-BR', storageState: '/home/user/thiago/tutoriais/.sessao.json', recordVideo: { dir: 'tutoriais/.rec-guardiao/v', size: { width: 1200, height: 1000 } } });
  await cs.addInitScript(require('./cursor-gravacao.js')); await cs.addInitScript(ESC); await cs.addInitScript(BLUR);
  const p = await cs.newPage(); globalThis.__p = p; const T0 = Date.now();
  const mark = n => { M[n] = (Date.now() - T0) / 1000; console.log('MARK', n, M[n].toFixed(1)); };
  const w = ms => p.waitForTimeout(ms);
  const mover = async loc => { await loc.scrollIntoViewIfNeeded(); const bb = await loc.boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 18 }); await w(350); };
  const clicar = async loc => { await mover(loc); await p.mouse.down(); await w(90); await p.mouse.up(); };
  await p.goto(U + '/relatorios/guardiao-caixa?empresa=EMP_DEMOTHGE_STOR01', { waitUntil: 'domcontentloaded' });
  await p.getByRole('heading', { name: /Guardião do Caixa/ }).waitFor({ timeout: 90000 }); await w(4500); mark('faixa');
  await mover(p.getByText(/sinais? para conferir|Tudo certo no caixa/).first()); await w(1800); mark('faixa2');
  await clicar(p.getByRole('button', { name: /Descontos/ })); await w(2200); mark('desc');
  await clicar(p.getByRole('button', { name: /Retiradas/ })); await w(2000); mark('ret');
  await clicar(p.getByRole('button', { name: /^Todos/ })); await w(1500); mark('todos');
  await clicar(p.getByRole('button', { name: 'Ver a prova' }).first()); await w(2600); mark('prova');
  await mover(p.getByText(/Olhe primeiro/).first()).catch(() => {}); await w(1500); mark('prova2');
  await clicar(p.getByRole('button', { name: 'Configurar' })); await w(2500); mark('config');
  for (const [t, n] of [['Avisar no WhatsApp', 'zap'], ['Quanto avisar', 'qt'], ['O que vigiar', 'vig']]) { await mover(p.getByText(t, { exact: true })); await w(1700); mark(n); }
  await mover(p.getByRole('button', { name: 'Conferir agora' })); await w(2200); mark('conferir');
  fs.writeFileSync('tutoriais/.rec-guardiao/marks.json', JSON.stringify(M, null, 1));
  await cs.close(); await b.close();
})().catch(async e => { console.error('ERRO', e.message.split('\n')[0]); try { await globalThis.__p.screenshot({ path: 'tutoriais/.rec-guardiao/erro.png' }); } catch (x) {} process.exit(1); });
