// Propaganda TH Atendimento: gravação REAL da tela /atende na Demonstração (EMP_DEMOTHGE_STOR01), conversas fictícias criadas por seed.
// SÓ LEITURA: nunca clica em Assumir, Finalizar, Enviar. NODE_PATH=/opt/node-tools/node_modules node tutoriais/gravar-atende.js
const { chromium } = require('/opt/node-tools/node_modules/playwright'); const fs = require('fs');
const ESC = `(() => { const rodar = () => {
  for (const el of document.querySelectorAll('div')) { const t = (el.innerText || ''); if (t.length < 200 && /Simular cliente/.test(t) && /Montar exemplos/.test(t)) { const r = el.getBoundingClientRect(); if (r.height < 140 && r.height > 20) el.style.display = 'none'; } }
  for (const el of document.querySelectorAll('div,section,a,button')) { const t = (el.innerText || '').trim(); if (!t || t.length > 90) continue; const rr = el.getBoundingClientRect(); if (rr.height > 130 || rr.height < 10) continue;
    if (/^WhatsApp desconectado/.test(t) || /^Precisa de ajuda\\?/.test(t) || /^Modo superadmin/.test(t)) el.style.display = 'none'; }
}; setInterval(rodar, 300); })();`;
(async () => {
  fs.mkdirSync('tutoriais/.rec-atende', { recursive: true });
  const b = await chromium.launch(); const U = 'https://thgestor.thiagoinformatica.com.br'; const M = {};
  const cs = await b.newContext({ viewport: { width: 1000, height: 1000 }, locale: 'pt-BR', storageState: '/home/user/thiago/tutoriais/.sessao.json', recordVideo: { dir: 'tutoriais/.rec-atende/v', size: { width: 1000, height: 1000 } } });
  await cs.addInitScript(require('./cursor-gravacao.js')); await cs.addInitScript(ESC);
  const p = await cs.newPage(); globalThis.__p = p; const T0 = Date.now();
  const mark = n => { M[n] = (Date.now() - T0) / 1000; console.log('MARK', n, M[n].toFixed(1)); };
  const w = ms => p.waitForTimeout(ms);
  const mover = async (loc, dx = 0, dy = 0) => { const bb = await loc.boundingBox(); await p.mouse.move(bb.x + bb.width / 2 + dx, bb.y + bb.height / 2 + dy, { steps: 18 }); await w(300); };
  const clicar = async loc => { await mover(loc); await p.mouse.down(); await w(90); await p.mouse.up(); };
  // rola o chat até o texto ficar mais ou menos no meio
  const ir = async (loc, alvo = 330) => { await p.mouse.move(716, 500, { steps: 6 }); for (let i = 0; i < 4; i++) { const bb = await loc.boundingBox(); const d = bb.y - alvo; if (Math.abs(d) < 25) break; const n = 8; for (let s = 0; s < n; s++) { await p.mouse.wheel(0, d / n); await w(45); } await w(250); } };
  await p.goto(U + '/atende?empresa=EMP_DEMOTHGE_STOR01', { waitUntil: 'domcontentloaded' });
  await p.getByText('Carlos Mendes').first().waitFor({ timeout: 90000 }); await w(2500); mark('lista');
  await mover(p.getByText('Roberto Alves').first()); await w(900); await mover(p.getByText('Juliana Prado').first()); await w(900); mark('lista2');
  await clicar(p.getByText('Carlos Mendes').first()); await w(2500); mark('abriu');
  const topo = p.getByText('Boa noite! Vocês ainda atendem?').first(); await ir(topo, 120); await w(1800); mark('saudacao');
  await ir(p.getByText(/Red Dead Redemption 2/).first(), 200); await w(1000); mark('prod');
  await ir(p.getByText('Aqui está a foto').first(), 150); await w(2200); mark('foto');
  await ir(p.getByText(/Parcela 2 de 3/).first(), 150); await w(2400); mark('deb');
  await ir(p.getByText('Por que não é R$ 150?').first(), 200); await w(2200); mark('duvida');
  await ir(p.getByText('QR Code do Pix').first(), 560); await w(2200); mark('pix');
  await ir(p.getByText(/baixa feita no financeiro/).first(), 320); await w(2400); mark('baixa');
  await ir(p.getByText('Meu computador ficou pronto?').first(), 200); await w(1800); mark('os');
  await ir(p.getByText('Fotos do técnico').first(), 150); await w(2600); mark('osfoto');
  await ir(p.getByText('Mais uma foto do reparo').first(), 150); await w(2200); mark('osfoto2');
  await ir(p.getByText(/Passo aí hoje/).first(), 500); await w(1500); mark('fim');
  // ficha do cliente (ícone da pessoa, canto superior direito)
  await p.mouse.move(970, 24, { steps: 14 }); await w(300); await p.mouse.down(); await w(90); await p.mouse.up(); await w(3200); mark('ficha');
  await p.mouse.move(700, 400, { steps: 10 }); await w(1800); mark('ficha2');
  await p.keyboard.press('Escape'); await w(800);
  // fila: conversa transferida para a equipe
  await clicar(p.getByRole('button', { name: /^Fila/ })); await w(2000); mark('fila');
  await clicar(p.getByText('Fernanda Lima').first()); await w(3200); mark('fernanda'); await mover(p.getByText(/Esse eu passo pra nossa equipe/).first()); await w(2200); mark('fernanda2');
  fs.writeFileSync('tutoriais/.rec-atende/marks.json', JSON.stringify(M, null, 1));
  await cs.close(); await b.close();
})().catch(async e => { console.error('ERRO', e.message.split('\n')[0]); try { await globalThis.__p.screenshot({ path: 'tutoriais/.rec-atende/erro.png' }); } catch (x) {} process.exit(1); });
