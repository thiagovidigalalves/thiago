// Propaganda Saúde fiscal: gravação real na Demonstração (EMP_DEMOTHGE_STOR01). Tela só de leitura; NUNCA clica em Corrigir produtos / Atualizar certificado / Conferir regime (só passa o mouse). Clica só em "Conferir de novo".
// NODE_PATH=/opt/node-tools/node_modules node tutoriais/gravar-saude.js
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
  fs.mkdirSync('tutoriais/.rec-saude', { recursive: true });
  const b = await chromium.launch(); const U = 'https://thgestor.thiagoinformatica.com.br'; const M = {};
  const cs = await b.newContext({ viewport: { width: 1200, height: 1000 }, locale: 'pt-BR', storageState: '/home/user/thiago/tutoriais/.sessao.json', recordVideo: { dir: 'tutoriais/.rec-saude/v', size: { width: 1200, height: 1000 } } });
  await cs.addInitScript(require('./cursor-gravacao.js')); await cs.addInitScript(ESC);
  const p = await cs.newPage(); globalThis.__p = p; const T0 = Date.now();
  const mark = n => { M[n] = (Date.now() - T0) / 1000; console.log('MARK', n, M[n].toFixed(1)); };
  const w = ms => p.waitForTimeout(ms);
  const mover = async loc => { await loc.scrollIntoViewIfNeeded(); const bb = await loc.boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 18 }); await w(350); };
  const clicar = async loc => { await mover(loc); await p.mouse.down(); await w(90); await p.mouse.up(); };
  await p.goto(U + '/fiscal/saude?empresa=EMP_DEMOTHGE_STOR01', { waitUntil: 'domcontentloaded' });
  await p.getByText('de 100', { exact: true }).waitFor({ timeout: 90000 }); await w(2500); mark('nota');
  await mover(p.getByText('de 100', { exact: true })); await w(1500); mark('nota2');
  for (const [t, n] of [['Certificado digital', 'cert'], ['Notas com erro', 'erro'], ['Produtos para ajustar', 'prod'], ['Resumo do PGDAS', 'pgdas']]) { await mover(p.getByText(t, { exact: true })); await w(1500); mark(n); }
  await p.mouse.wheel(0, 420); await w(1500); mark('lista');
  await mover(p.getByRole('button', { name: /Corrigir .* produtos/ })); await w(2200); mark('corrigir');
  await mover(p.getByRole('button', { name: /Atualizar certificado/ })); await w(1500); mark('certificado');
  await p.mouse.wheel(0, 700); await w(1500); mark('verde');
  await mover(p.getByText(/Está tudo certo com/)); await w(1800); mark('verde2');
  await p.mouse.wheel(0, -1500); await w(1200);
  await clicar(p.getByRole('button', { name: /Conferir de novo/ })); mark('clicou'); await w(9000); mark('conferiu');
  fs.writeFileSync('tutoriais/.rec-saude/marks.json', JSON.stringify(M, null, 1));
  await cs.close(); await b.close();
})().catch(async e => { console.error('ERRO', e.message.split('\n')[0]); try { await globalThis.__p.screenshot({ path: 'tutoriais/.rec-saude/erro.png' }); } catch (x) {} process.exit(1); });
