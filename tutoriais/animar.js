#!/usr/bin/env node
/**
 * Grava uma animação HTML (tutoriais/animacoes/*.html) como vídeo MP4, com efeitos sonoros e música.
 *
 * Uso: node tutoriais/animar.js vinheta            -> ajuda/videos/vinheta.mp4 (+ vinheta.png)
 *      node tutoriais/animar.js apresentacao        -> ajuda/videos/apresentacao.mp4
 *
 * A página define window.DURACAO (segundos) e window.comecar(). Se definir window.SONS =
 * [{ t: 0.3, som: 'transicao' }, { t: 1.2, fala: 'Texto para a voz' }], o robô coloca os efeitos
 * de tutoriais/audio/<som>.mp3 e as falas (ElevenLabs, mesma chave do video.js) nesses momentos.
 * window.CAPA (segundos) = momento do quadro usado como imagem de capa.
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..');
const PASTA = path.join(__dirname, 'animacoes');
const SONS = path.join(__dirname, 'audio');
const SAIDA = process.env.ANIMAR_SAIDA ? path.resolve(process.env.ANIMAR_SAIDA) : path.join(RAIZ, 'ajuda', 'videos');
let W = 1920, H = 1080; // a página pode pedir outro tamanho: <meta name="tamanho" content="1080x1920">
const espera = ms => new Promise(r => setTimeout(r, ms));
const duracao = f => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim()) || 0;

/** Efeitos simples gerados na hora, caso não haja arquivo em tutoriais/audio/ (troque por efeitos do ElevenLabs). */
function garantirSons() {
  fs.mkdirSync(SONS, { recursive: true });
  const gerar = (nome, args) => { const f = path.join(SONS, nome + '.mp3'); if (!fs.existsSync(f)) execFileSync('ffmpeg', ['-y', '-v', 'error', ...args, f]); };
  gerar('transicao', ['-f', 'lavfi', '-i', 'anoisesrc=d=0.7:c=pink:a=0.3', '-af', 'highpass=f=300,lowpass=f=4000,afade=t=in:d=0.35,afade=t=out:st=0.35:d=0.35']);
  gerar('impacto', ['-f', 'lavfi', '-i', 'sine=frequency=55:duration=1.2', '-f', 'lavfi', '-i', 'anoisesrc=d=0.25:c=brown:a=0.5', '-filter_complex', '[0]volume=1.6,afade=t=out:st=0.05:d=1.1[a];[1]afade=t=out:st=0.02:d=0.22[b];[a][b]amix=inputs=2:normalize=0']);
  gerar('brilho', ['-f', 'lavfi', '-i', "aevalsrc='0.25*sin(2*PI*(1400+2600*t)*t)*exp(-3*t)':d=0.9"]);
  gerar('pop', ['-f', 'lavfi', '-i', "aevalsrc='0.5*sin(2*PI*(900-500*t)*t)*exp(-18*t)':d=0.25"]);
  gerar('clique', ['-f', 'lavfi', '-i', 'sine=frequency=1800:duration=0.05', '-af', 'afade=t=out:st=0.01:d=0.04,volume=0.6']);
}

(async () => {
  const nome = process.argv[2];
  // Opcional: dados para a página (vão no #endereço) e nome do arquivo de saída. Ex.: abertura-tutorial '{"titulo":"..."}' abertura-x
  const params = process.argv[3] || '', saidaNome = process.argv[4] || nome;
  const html = path.join(PASTA, `${nome}.html`);
  if (!nome || !fs.existsSync(html)) { console.log('Uso: node tutoriais/animar.js <nome>  (arquivo em tutoriais/animacoes/<nome>.html)'); process.exit(1); }
  garantirSons();
  const tam = /<meta name="tamanho" content="(\d+)x(\d+)"/.exec(fs.readFileSync(html, 'utf8'));
  if (tam) { W = +tam[1]; H = +tam[2]; }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'anim-'));
  const browser = await chromium.launch();
  // ANIMAR_HQ=1: qualidade máxima (Instagram/turbinar). Em vez de gravar a tela (o gravador do navegador limita a ~1 Mb/s),
  // controla o relógio da página quadro a quadro e tira um print de cada quadro (30 fps exatos), depois codifica em H.264 de alto bitrate.
  const HQ = process.env.ANIMAR_HQ === '1';
  const context = await browser.newContext(HQ ? { viewport: { width: W, height: H } } : { viewport: { width: W, height: H }, recordVideo: { dir: tmp, size: { width: W, height: H } } });
  const page = await context.newPage();
  if (HQ) await page.clock.install({ time: 0 });
  const t0 = Date.now();
  await page.goto('file://' + html + (params ? '#' + encodeURIComponent(params) : ''), { waitUntil: 'load' });
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.PRONTO).catch(() => {}); // página pode definir window.PRONTO (Promise): espera, por exemplo, carregar os quadros de vídeo
  await espera(600);
  const dur = await page.evaluate(() => window.DURACAO || 5);
  const capa = await page.evaluate(() => window.CAPA || null);
  const sons = await page.evaluate(() => window.SONS || null);
  const musicaPagina = await page.evaluate(() => window.MUSICA || null);
  const volMusica = await page.evaluate(() => window.VOL_MUSICA || 0.18);
  // window.DUCK: a música abaixa sozinha enquanto a voz fala e sobe nas pausas (sidechain), para música animada.
  const duck = await page.evaluate(() => !!window.DUCK).catch(() => false);
  let inicio = (Date.now() - t0) / 1000;
  let video = null, bruto = null, quadros = null;
  if (HQ) { const agora = await page.evaluate(() => Date.now()); await page.clock.pauseAt(agora + 50); } // relógio da página só anda nos quadros
  await page.evaluate(() => window.comecar && window.comecar());
  if (HQ) {
    inicio = 0;
    quadros = path.join(tmp, 'q'); fs.mkdirSync(quadros);
    const total = Math.round(dur * 30), dt = 1000 / 30;
    for (let n = 0; n < total; n++) {
      await page.clock.runFor(dt);
      await page.evaluate((agora) => {
        window.__ini = window.__ini || new Map();
        for (const a of document.getAnimations()) {
          if (!window.__ini.has(a)) window.__ini.set(a, agora - (Number(a.currentTime) || 0));
          a.pause(); a.currentTime = agora - window.__ini.get(a);
        }
      }, (n + 1) * dt);
      await page.screenshot({ path: path.join(quadros, String(n).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 96 });
      if (n % 150 === 0) console.log(`   quadro ${n}/${total}`);
    }
    if (capa != null) { fs.mkdirSync(SAIDA, { recursive: true }); }
    await context.close(); await browser.close();
  } else if (capa != null) {
    await espera(capa * 1000);
    fs.mkdirSync(SAIDA, { recursive: true });
    await page.screenshot({ path: path.join(SAIDA, `${saidaNome}.png`) });
    await espera(Math.max(0, (dur - capa) * 1000));
  } else await espera(dur * 1000);
  if (!HQ) { video = page.video(); await context.close(); await browser.close(); bruto = await video.path(); }

  // Efeitos padrão da vinheta, se a página não definir os seus.
  const lista = sons || [{ t: 0.25, som: 'transicao' }, { t: 1.05, som: 'impacto' }, { t: 1.55, som: 'brilho' }, { t: 2.6, som: 'pop' }];
  const entradas = [], filtros = [], rotulos = [], vozes = [];
  let nIn = 0;
  for (const s of lista) {
    let arq = s.som ? path.join(SONS, s.som + '.mp3') : null;
    if (s.fala) { try { arq = require('./video-voz.js').falar(s.fala).arquivo; } catch { arq = null; } }
    if (!arq || !fs.existsSync(arq)) continue;
    const k = ++nIn, ms = Math.round(s.t * 1000);
    entradas.push('-i', arq);
    filtros.push(`[${k}:a]adelay=${ms}|${ms},volume=${s.vol ?? 1}[s${k}]`); (s.fala && duck ? vozes : rotulos).push(`[s${k}]`);
  }
  const musica = [musicaPagina && musicaPagina + '.mp3', 'musica.mp3', 'musica.wav'].filter(Boolean).map(f => path.join(SONS, f)).find(f => fs.existsSync(f));
  if (musica && lista.some(s => s.fala)) {
    const k = ++nIn; entradas.push('-stream_loop', '-1', '-i', musica);
    filtros.push(`[${k}:a]volume=${volMusica},atrim=0:${dur},afade=t=out:st=${Math.max(0, dur - 1.5)}:d=1.5[mus]`);
    if (duck && vozes.length) {
      filtros.push(`${vozes.join('')}amix=inputs=${vozes.length}:normalize=0,asplit[vz1][vz2a]`, `[vz2a]apad[vz2]`, `[mus][vz2]sidechaincompress=threshold=0.015:ratio=8:attack=25:release=450[musd]`);
      rotulos.push('[vz1]', '[musd]');
    } else rotulos.push('[mus]');
  } else rotulos.push(...vozes);
  const saida = path.join(SAIDA, `${saidaNome}.mp4`);
  const args = ['-y', '-v', 'error', ...(HQ ? ['-framerate', '30', '-i', path.join(quadros, '%05d.jpg')] : ['-ss', inicio.toFixed(2), '-i', bruto]), ...entradas];
  if (rotulos.length) {
    filtros.push(`${rotulos.join('')}amix=inputs=${rotulos.length}:normalize=0${duck ? ',alimiter=limit=0.7:level=false,loudnorm=I=-14:TP=-1.5:LRA=9' : ''},apad[a]`); // padrão novo (com DUCK): volume final nivelado
    args.push('-filter_complex', filtros.join(';'), '-map', '0:v', '-map', '[a]', '-c:a', 'aac', '-b:a', HQ ? '256k' : '160k', ...(HQ ? ['-ar', '48000'] : []));
  }
  args.push('-t', String(dur), '-r', '30', '-c:v', 'libx264', ...(HQ ? ['-preset', 'slow', '-crf', '15', '-maxrate', '16M', '-bufsize', '32M', '-profile:v', 'high', '-level', '4.2'] : ['-preset', 'medium', '-crf', '20']), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', saida);
  execFileSync('ffmpeg', args, { stdio: 'inherit' });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`✅ ${path.relative(RAIZ, saida)} · ${duracao(saida).toFixed(1)} s · ${(fs.statSync(saida).size / 1048576).toFixed(1)} MB`);
})();
