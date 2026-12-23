#!/usr/bin/env node
/**
 * Captura os prints dos tutoriais, com a bolinha numerada e o destaque no lugar certo.
 *
 * Uso:
 *   node tutoriais/capturar.js                 -> captura todos os roteiros
 *   node tutoriais/capturar.js clientes pdv    -> captura só esses roteiros
 *
 * Variáveis de ambiente:
 *   TUTORIAL_URL    endereço do sistema (padrão: https://thgestor.thiagoinformatica.com.br)
 *   TUTORIAL_EMAIL  e-mail de um usuário de DEMONSTRAÇÃO (nunca use empresa de cliente real)
 *   TUTORIAL_SENHA  senha desse usuário
 *   (ou login de funcionário: TUTORIAL_EMPRESA = código/CNPJ da empresa demo, TUTORIAL_USUARIO e TUTORIAL_SENHA)
 *
 * Segurança: o robô NUNCA clica em botões que gravam ou apagam dados
 * (Salvar, Excluir, Finalizar, Emitir, Enviar...). Esses botões só recebem a bolinha.
 * Um roteiro só pode passar disso se declarar `gravaDados: true`, e só vale na empresa de demonstração (EMP_DEMOTHGE_STOR01):
 * lá o robô salva de verdade, com dados fictícios (pedido do dono). Em outra empresa ele continua só marcando.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..');
const PASTA_ROTEIROS = process.env.TUTORIAL_ROTEIROS ? path.resolve(process.env.TUTORIAL_ROTEIROS) : path.join(__dirname, 'roteiros'); // TUTORIAL_ROTEIROS: pasta à parte (roteiros só de propaganda, que não entram na Central)
// TUTORIAL_SAIDA: captura numa pasta separada (usado pelo conferir.js para comparar antes de trocar).
const PASTA_IMG = process.env.TUTORIAL_SAIDA ? path.resolve(process.env.TUTORIAL_SAIDA) : path.join(RAIZ, 'ajuda', 'img');
const SESSAO = path.join(__dirname, '.sessao.json');
const URL_BASE = (process.env.TUTORIAL_URL || 'https://thgestor.thiagoinformatica.com.br').replace(/\/$/, '');
const BOTOES_PERIGOSOS = /\bligar|desligar|ativar|desativar|salvar|gravar|cadastrar|excluir|apagar|remover|inativar|finalizar|emitir|emiss[aã]o|enviar|confirmar|cancelar venda|cancelar nota|estornar|inutilizar|pagar|baixar|transmitir|faturar|lan[cç]ar|faltam r\$|gerar|manifestar|arquivar|importar|reabrir|estornar|aplicar margem|substitui|restaurar|conectar|cancelar fila|pausar|encerrar|definir padr|imprimir teste|devolver|transformar em venda/i;
// Dentro de uma janela (dialog), estes também gravam dados:
const CEL = process.env.TUTORIAL_CELULAR === '1'; // roteiros com `celular: true`: prints em pé (720x1280, toque)
const EMPRESA_THIAGO = 'EMP_MT236D4F_KRZBER'; // THIAGO INFORMATICA (do dono): só com `gravaNaThiago` e desfazendo no fim
const EMPRESA_DEMO = 'EMP_DEMOTHGE_STOR01'; // TH Gestor · Demonstração: a única onde o robô pode salvar dados
const BOTOES_PERIGOSOS_JANELA = /abrir caixa|fechar caixa|continuar|ok$|sim$/i;

function carregarRoteiros(filtro) {
  return fs.readdirSync(PASTA_ROTEIROS)
    .filter(f => f.endsWith('.js'))
    .map(f => require(path.join(PASTA_ROTEIROS, f)))
    .filter(r => !filtro.length || filtro.includes(r.id))
    .sort((a, b) => (a.ordem || 99) - (b.ordem || 99));
}

/** Localiza um elemento a partir do seletor do roteiro (texto ou seletor Playwright). */
function achar(page, alvo) {
  if (typeof alvo === 'string') return page.locator(alvo).first();
  // `dentro: 'dialog'` procura só dentro da janela aberta (evita achar o botão de trás).
  // Outro texto em `dentro` é um seletor CSS (ex.: as janelas da área Funcionários: '.fixed.inset-0').
  const base = alvo.dentro === 'dialog' ? page.getByRole('dialog').last() : alvo.dentro ? page.locator(alvo.dentro).last() : page;
  if (alvo.papel) return base.getByRole(alvo.papel, { name: alvo.nome, exact: !!alvo.exato }).first();
  if (alvo.rotulo) return base.getByLabel(alvo.rotulo, { exact: !!alvo.exato }).first();
  if (alvo.placeholder) return base.getByPlaceholder(alvo.placeholder, { exact: !!alvo.exato }).first();
  if (alvo.texto) return base.getByText(alvo.texto, { exact: !!alvo.exato }).first();
  if (alvo.titulo) return base.locator(`[title="${alvo.titulo}"]`).first();
  // `campo`: rótulo que não está ligado ao campo (<Label> sem htmlFor) -> pega o primeiro campo depois dele.
  if (alvo.campo) return base.locator('label', { hasText: alvo.campo }).first()
    .locator('xpath=following::*[self::input or self::textarea or self::select or @role="combobox"][1]');
  if (alvo.css) return base.locator(alvo.css).first();
  throw new Error('alvo inválido: ' + JSON.stringify(alvo));
}

/** Desenha bolinhas numeradas + contorno sobre os elementos. */
async function marcar(page, marcas) {
  const caixas = [];
  for (const m of marcas) {
    const el = achar(page, m.alvo);
    await el.waitFor({ state: 'visible', timeout: 15000 });
    await el.scrollIntoViewIfNeeded().catch(() => {});
    await el.evaluate(e => e.setAttribute('data-tutorial-alvo', '')).catch(() => {});
    const b = await el.boundingBox();
    const janela = await el.evaluate(e => { const d = e.closest('[role="dialog"]'); if (!d) return null; const r = d.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; }).catch(() => null);
    if (b) caixas.push({ ...b, numero: m.numero, legenda: m.legenda || '', janela });
  }
  // TUTORIAL_SEM_MARCAS=1: tela limpa (sem bolinha/contorno), usada no vídeo de apresentação.
  if (process.env.TUTORIAL_SEM_MARCAS === '1') return caixas;
  await page.evaluate(caixas => {
    const camada = document.createElement('div');
    window.__bolas = [];
    camada.id = '__tutorial_marcas';
    camada.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483647;';
    for (const c of caixas) {
      const pad = 6;
      const box = document.createElement('div');
      box.style.cssText = `position:fixed;left:${c.x - pad}px;top:${c.y - pad}px;width:${c.width + pad * 2}px;height:${c.height + pad * 2}px;border:3px solid #ef4444;border-radius:10px;box-shadow:0 0 0 4px rgba(239,68,68,.25);`;
      camada.appendChild(box);
      const r = 17;
      // Bolinha no canto de cima à direita (os rótulos ficam à esquerda, então não cobre texto).
      let cx = c.x + c.width + pad - r - 2, cy = c.y - pad - r;
      cx = Math.min(Math.max(4, cx), innerWidth - r * 2 - 4); cy = Math.max(4, cy);
      // Se encostar numa bolinha já desenhada, vai para o canto esquerdo da caixa.
      const encosta = (x, y) => (window.__bolas || []).some(b => Math.abs(b[0] - x) < r * 2 + 4 && Math.abs(b[1] - y) < r * 2 + 4);
      if (encosta(cx, cy)) { cx = Math.max(4, c.x - pad - r); cy = Math.max(4, c.y - pad - r); }
      (window.__bolas = window.__bolas || []).push([cx, cy]);
      const bola = document.createElement('div');
      bola.textContent = c.numero;
      bola.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;width:${r * 2}px;height:${r * 2}px;border-radius:50%;background:#ef4444;color:#fff;font:700 18px/34px Arial,sans-serif;text-align:center;border:3px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.35);`;
      camada.appendChild(bola);
      if (c.legenda) {
        const tag = document.createElement('div');
        tag.textContent = c.legenda;
        tag.style.cssText = 'position:fixed;left:0;top:0;max-width:260px;background:#111827;color:#fff;font:600 14px/1.3 Arial,sans-serif;padding:7px 11px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.3);white-space:nowrap;';
        camada.appendChild(tag);
        document.body.appendChild(camada);
        const w = tag.offsetWidth, h = tag.offsetHeight;
        // Tenta: direita, embaixo, em cima, esquerda — o primeiro lugar que não cobre outra marcação.
        const bate = (l, t) => caixas.some(o => o !== c && l < o.x + o.width + 10 && l + w > o.x - 10 && t < o.y + o.height + 10 && t + h > o.y - 10);
        const opcoes = [
          [c.x + c.width + pad + 14, c.y + c.height / 2 - h / 2],
          [c.x - pad, c.y + c.height + pad + 10],
          [c.x - pad, c.y - pad - h - 10],
          [c.x - pad - 14 - w, c.y + c.height / 2 - h / 2],
        ].filter(([l, t]) => l > 4 && l + w < innerWidth - 4 && t > 4 && t + h < innerHeight - 4);
        const [left, top] = opcoes.find(([l, t]) => !bate(l, t)) || opcoes[0] || [c.x - pad, c.y + c.height + pad + 10];
        tag.style.left = left + 'px';
        tag.style.top = top + 'px';
      }
    }
    document.body.appendChild(camada);
  }, caixas);
  return caixas;
}

/**
 * Recorta o print em volta das marcações (aproxima a imagem para o cliente enxergar melhor),
 * mantendo pelo menos 960x540 da tela para dar contexto. `telaInteira: true` no passo desliga.
 */
function recorte(caixas, passo, tela) {
  if (!caixas.length || passo.telaInteira || CEL) return undefined; // celular: tela inteira
  const M = 60, MIN_W = 1100, MIN_H = 619;
  let x1 = Math.min(...caixas.map(c => c.x)) - M - 50, y1 = Math.min(...caixas.map(c => c.y)) - M;
  let x2 = Math.max(...caixas.map(c => c.x + c.width)) + M + (caixas.some(c => c.legenda) ? 280 : 0), y2 = Math.max(...caixas.map(c => c.y + c.height)) + M; // +280: legendas à direita
  // Dentro de uma janela: mostra a janela inteira (se couber na tela), para o cliente se localizar.
  const jan = caixas.find(c => c.janela)?.janela;
  if (jan && jan.height <= tela.height) { x1 = Math.min(x1, jan.x - 20); y1 = Math.min(y1, jan.y - 20); x2 = Math.max(x2, jan.x + jan.width + 20); y2 = Math.max(y2, jan.y + jan.height + 20); }
  let w = Math.max(x2 - x1, MIN_W), h = Math.max(y2 - y1, MIN_H);
  if (w / h > 16 / 9) h = w * 9 / 16; else w = h * 16 / 9;   // mantém o formato 16:9
  w = Math.min(w, tela.width); h = Math.min(h, tela.height);
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  const x = Math.max(0, Math.min(cx - w / 2, tela.width - w)), y = Math.max(0, Math.min(cy - h / 2, tela.height - h));
  return { x, y, width: w, height: h };
}

/**
 * Privacidade: desfoca dados reais (nomes nas tabelas, valores em R$, CPF/CNPJ, telefone, e-mail)
 * antes do print, para a central não mostrar dados de clientes. Ligado por padrão;
 * desligue com TUTORIAL_DESFOCAR=0 (só numa empresa 100% fictícia). Os campos marcados ficam nítidos.
 */
async function desfocarDados(page, passo = {}) {
  if (process.env.TUTORIAL_DESFOCAR === '0') return;
  const extras = lerExtrasPrivacidade();
  await page.evaluate(desfocarNaPagina, { extras, tudo: !!passo.desfocarTudo, campos: !!passo.desfocarCampos, fantasia: process.env.TUTORIAL_FANTASIA !== '0', borrar: passo.borrar || '' });
}

/** Roda dentro da página. Exportada para o vídeo aplicar o desfoque antes de cada quadro. */
function desfocarNaPagina({ extras, tudo, campos, fantasia, borrar: borrarCss }) {
    const ESTRUT = 'h1,h2,h3,th,thead,[role="columnheader"],label,button,[role="tab"],nav,[role="navigation"],aside,option,select,[role="option"],[role="listbox"],[role="menuitem"],[role="combobox"]';
    // ---- Dados fictícios: troca o dado real por um inventado (sempre o mesmo para o mesmo original). ----
    const h = t => { let x = 2166136261; for (const c of String(t)) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } return Math.abs(x); };
    const PESSOAS = ['Ana Souza', 'Bruno Lima', 'Carla Mendes', 'Diego Rocha', 'Eduarda Alves', 'Felipe Costa', 'Gabriela Nunes', 'Henrique Dias', 'Isabela Martins', 'João Pereira', 'Karina Lopes', 'Lucas Ribeiro', 'Mariana Castro', 'Natália Freitas', 'Otávio Barros', 'Paula Gomes', 'Rafael Teixeira', 'Sofia Carvalho', 'Tiago Moreira', 'Vanessa Duarte', 'Wagner Pinto', 'Yasmin Correia'];
    const EMPRESAS = ['Mercado Bom Preço', 'Padaria Pão Dourado', 'Auto Peças Rota', 'Clínica Sorriso', 'Posto Estrela', 'Ótica Visão', 'Papelaria Lápis de Cor', 'Pet Shop Amigo Fiel', 'Distribuidora Norte', 'Loja Exemplo'];
    const digitos = (t, n) => { let v = String(h(t)); while (v.length < n) v += String(h(v)); return v.slice(0, n); };
    const UI = /^(paga|pago|pagas|aberto|aberta|em aberto|ativo|ativa|inativo|venda|vendas|dinheiro|pix|cart[aã]o|cr[eé]dito|d[eé]bito|credi[aá]rio|boleto|outros?|todos?|todas?|sim|n[aã]o|hoje|ontem|novo|nova|ver|editar|excluir|detalhes|status|total|servi[cç]o|servi[cç]os|os|produto|produtos|cliente|clientes|entrada|sa[ií]da|cancelad[ao]|conclu[ií]d[ao]|pendente|enviado|entregue|lida|na fila|urgente|comprado|chegou|falta comprar|receita|despesa|cofre|caixa|agendar|agenda|agendad[ao]|reuni[aã]o|visita|liga[cç][aã]o|lembrete|compromisso|feito|dia todo)$/i; // palavras da tela (a Agenda tinha "Agendar" virando nome)
    const pareceNome = t => { const v = String(t).trim().replace(/^[^A-Za-zÀ-ÿ(]+|[^A-Za-zÀ-ÿ)]+$/g, ''); if (v.length < 3 || v.length > 80 || /\d|@|R\$/.test(v) || UI.test(v)) return false;
      const ws = v.split(/\s+/); return ws.length >= 2 ? ws.every(w => /^[A-ZÀ-Ý(]/.test(w) || /^(da|de|do|das|dos|e)$/i.test(w)) : /^[A-ZÀ-Ý][A-Za-zÀ-ÿ]+$/.test(v); };
    const empresa = t => /\b(LTDA|ME|EIRELI|S\.?A\.?|COM[EÉ]RCIO|MERCADO|POSTO|SUPERMERCADO|TRANSPORTE|DISTRIBUIDORA|RESTAURANTE|LOJA|MOVEIS|M[ÓO]VEIS|AUTO|CL[IÍ]NICA|FARM[AÁ]CIA|SINDICATO|OAB|ENCOMENDAS|VIVEIRO)\b/i.test(t) || (t === t.toUpperCase() && t.split(/\s+/).length <= 3 && t.length > 6);
    const falso = t => {
      let v = String(t);
      const zero = m => !/[1-9]/.test(m);
      // `valoresReais: true` no roteiro: os valores são da Demonstração, fictícios e coerentes entre si; não mexe neles.
      if (!window.__valoresReais) {
      v = v.replace(/R\$\s?-?[\d.,]+(\s?mil)?/g, m => zero(m) ? m : /mil/.test(m) ? `R$ ${(h(m) % 90) + 2},${h(m) % 10} mil` : `R$ ${((h(m) % 4800) + 35).toLocaleString('pt-BR')},${digitos(m, 2)}`);
      v = v.replace(/\b\d{1,3}(\.\d{3})*,\d{2}\b/g, m => zero(m) ? m : `${((h(m) % 4800) + 35).toLocaleString('pt-BR')},${digitos(m, 2)}`);
      }
      v = v.replace(/\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/g, m => { const d = digitos(m, 14); return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/0001-${d.slice(12, 14)}`; });
      v = v.replace(/\d{3}\.\d{3}\.\d{3}-\d{2}/g, m => { const d = digitos(m, 11); return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9, 11)}`; });
      v = v.replace(/\(\d{2}\)\s?9?\s?\d{4}-?\d{4}|\b\d{2}\s9?\d{4}-\d{4}\b|\b9?\d{4}-\d{4}\b/g, m => { const d = digitos(m, 8); return `(34) 9 ${d.slice(0, 4)}-${d.slice(4, 8)}`; });
      v = v.replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, m => `${PESSOAS[h(m) % PESSOAS.length].split(' ')[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}@exemplo.com.br`);
      v = v.replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/g, m => { const d = digitos(m, 32).replace(/\d/g, c => 'abcdef0123456789'[c]); return `${d.slice(0,8)}-${d.slice(8,12)}-${d.slice(12,16)}-${d.slice(16,20)}-${d.slice(20,32)}`; });
      v = v.replace(/\b\d{5,}\b/g, m => digitos(m, m.length));
      return v;
    };
    const nomeFalso = t => empresa(t) ? EMPRESAS[h(t) % EMPRESAS.length] : PESSOAS[h(t) % PESSOAS.length];
    const normN = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
    const REAIS = window.__nomesReais || null;
    // Nome real da empresa (cadastro de clientes, fornecedores, usuários): exato ou pelo começo (nome cortado com "…").
    // Uma palavra só conta como nome se estiver em MAIÚSCULAS (como no cadastro) ou dentro de uma tabela.
    const real = (t, el) => { if (!REAIS) return false; const bruto = String(t).trim().replace(/^[^A-Za-zÀ-ÿ0-9]+|[^A-Za-zÀ-ÿ0-9]+$/g, '');
      const cortado = /(…|\.\.\.)\s*$/.test(String(t).trim());
      const n = normN(bruto); if (n.length < 3) return false; const w = n.split(' ');
      // Títulos, botões e rótulos da tela só contam com nome exato de várias palavras.
      if (el && el.closest && el.closest(ESTRUT)) return w.length >= 2 && REAIS.exatos.has(n) && !cortado;
      if (REAIS.exatos.has(n) && (w.length >= 2 || (n.length >= 4 && !UI.test(bruto)))) return true;
      const umaPalavraOk = w.length >= 2 || (bruto === bruto.toUpperCase() && bruto.length >= 5) || (el && el.closest && el.closest('tbody,[role="cell"]'));
      if (!umaPalavraOk) return false;
      if (cortado && w.length >= 2 && REAIS.dois.has(w.slice(0, 2).join(' '))) return true;
      if (cortado && n.length >= 5) { for (const x of REAIS.exatos) if (x.startsWith(n)) return true; }
      return false; };
    // Troca o texto de um elemento. Devolve true se trocou (aí não precisa desfocar).
    const trocar = (el, forca) => {
      if (!fantasia || el.closest('#__tutorial_marcas,#__cortina,#__legenda,#__cursor')) return false;
      // Rodapé "Desenvolvido por" (logo + WhatsApp da Thiago Informática): é do dono, fica como está.
      for (let a = el, k = 0; a && k < 5; a = a.parentElement, k++) { const tx = a.textContent || ''; if (tx.length < 300 && /Desenvolvido por/i.test(tx)) return true; }
      if (el.matches('input,textarea')) { const v = String(el.value || ''); if (!v.trim()) return true; if ((window.__manter || []).some((m) => v.includes(m) || m.includes(v.trim()))) return true; // também enquanto ainda está digitando
        if (el.dataset.tutorialFalso === '1' && el.dataset.tutorialValor === v) return true; /* já trocado: não troca de novo */ const f = real(v, el) ? nomeFalso(v) : falso(v); if (f !== v) { el.value = f; el.dataset.tutorialFalso = '1'; el.dataset.tutorialValor = f; return true; } return false; }
      let trocou = false, sobrou = false;
      for (const n of el.childNodes) {
        if (n.nodeType !== 3 || !n.textContent.trim()) continue;
        // Dados fictícios que o próprio roteiro lançou na Demonstração (`manter`): ficam como estão.
        if ((window.__manter || []).some((m) => n.textContent.includes(m))) continue;
        if (n.__falso === n.textContent) { trocou = true; continue; }
        // Títulos numerados ("1. Numeração", "2. Cores") são da tela, não nomes.
        if (/^\s*\d+[.)]\s/.test(n.textContent)) continue;
        // Cores da grade (Branco, Preto, Azul...) não são nomes de pessoas: ficam como estão.
        if (/^\s*(preto|branco|off white|nude|bege|caramelo|marrom|vermelho|vinho|rosa|laranja|amarelo|verde|azul|azul marinho|jeans|cinza|prata|dourado|champanhe|estampado)\s*$/i.test(n.textContent)) continue;
        const orig = n.textContent;
        let f = falso(orig);
        // Nome do dono -> "Ana": o mais longo primeiro ("Thiago Vidigal Alves" antes de "Thiago"); saudações ("Olá,") ficam.
        for (const x of [...extras].filter(x => !/^(olá|oi|bom dia|boa tarde|boa noite)(?=[\s,!.]|$)/i.test(x)).sort((a, b) => b.length - a.length)) if (f.includes(x)) f = f.split(x).join(x.replace(/[!,.]$/, '').split(' ').length > 1 ? 'Ana Gestora' : 'Ana') + '';
        f = f.replace(/\bAna Gestora Gestora\b/g, 'Ana Gestora');
        // Nome inteiro (ex.: "Filial MG Varejista - Loja X LTDA") troca de uma vez, antes de separar pelos traços.
        if (f === orig && real(orig, el)) { const nucleo = orig.trim().replace(/^[^A-Za-zÀ-ÿ0-9]+|[^A-Za-zÀ-ÿ0-9…]+$/g, ''); f = orig.replace(nucleo, nomeFalso(nucleo)); }
        if (f === orig) f = f.split(/(\s[·•|]\s|\s-\s)/).map(seg => { if (/^\s[·•|-]\s$/.test(seg)) return seg; const nucleo = seg.trim().replace(/^[^A-Za-zÀ-ÿ0-9]+|[^A-Za-zÀ-ÿ0-9…]+$/g, ''); return nucleo && real(seg, el) ? seg.replace(nucleo, nomeFalso(nucleo.replace(/(…|\.\.\.)$/, ''))) : seg; }).join('');
        if (f === orig && forca && pareceNome(orig) && orig.trim().split(/\s+/).length >= 2 && orig.trim() !== orig.trim().toUpperCase() && !el.closest(ESTRUT)) { const nucleo = orig.trim().replace(/^[^A-Za-zÀ-ÿ0-9]+|[^A-Za-zÀ-ÿ0-9]+$/g, ''); f = orig.replace(nucleo, nomeFalso(nucleo)); }
        if (f !== orig) { n.textContent = f; n.__falso = f; trocou = true; } else if (/[A-Za-zÀ-ÿ]{3,}/.test(orig) && !UI.test(orig.trim())) sobrou = true;
      }
      return !sobrou; // nada real sobrou (trocado, só números/zeros ou palavra de tela)
    };
    const SENSIVEL = /…\s?\d{4,}|\b\d{5,}\b|\bDoc\.?\s?\d+|\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b|R\$\s?-?[\d.,]+(\s?mil)?|\b\d{1,3}(\.\d{3})*,\d{2}\b|\b\d+([.,]\d+)?\s?mil\b|\bOS\s?\d{2,}|\bn[ºo°]\s?\d{2,}|#\d{3,}|\d+\s+\S+\(\S+\)\s+encontrad|Todo dia \d+|R\$\s?-?[\d.]+,\d{2}|\d{3}\.\d{3}\.\d{3}-\d{2}|\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}|\(?\d{2}\)?\s?9?\d{4}-?\d{4}|[\w.+-]+@[\w-]+\.[\w.]+|\b[A-Z]{3}-?\d[A-Z0-9]\d{2}\b/;
    const marcados = [...document.querySelectorAll('[data-tutorial-alvo]')];
    // Protege o elemento marcado e quem o contém; o que está DENTRO dele ainda é desfocado se for dado sensível.
    const protegido = el => el.closest('#__tutorial_marcas,#__cortina,#__legenda,#__cursor') || marcados.some(m => m === el || el.contains(m));
    const protegidoForte = el => protegido(el) || marcados.some(m => m.contains(el));
    // Modo fantasia (padrão): nada fica borrado; o dado real vira fictício. Sem fantasia: desfoca.
    const borrar = el => { if (protegido(el) || el.closest('aside')) return; if (fantasia) { trocar(el, true); return; } if (!trocar(el)) el.setAttribute('data-tutorial-blur', ''); };
    const borrarForte = el => { if (protegidoForte(el) || el.closest('aside')) return; if (fantasia) { trocar(el, true); return; } if (!trocar(el)) el.setAttribute('data-tutorial-blur', ''); };
    document.querySelectorAll('tbody td, [role="row"] [role="cell"], [role="dialog"] li').forEach(td => {
      if (!fantasia) return borrarForte(td);
      const partes = [td, ...td.querySelectorAll('*')].filter(e => [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()));
      partes.forEach(borrarForte);
    });
    // Campos preenchidos com dados reais (CNPJ, telefone, endereço...): o valor não é texto da página, então confere o input.
    document.querySelectorAll('input, textarea').forEach(i => {
      const v = String(i.value || '');
      // Valores fictícios digitados pelos próprios tutoriais continuam legíveis.
      const DEMO = ['Maria da Silva', 'maria@minhaloja.com.br', 'Mouse sem fio', 'senha1234', 'contas'];
      if (v.trim() && DEMO.some((d) => d.startsWith(v.trim()))) return; // também enquanto ainda está digitando
      // Dado real em campo: desfoca mesmo que seja o campo marcado (a bolinha e o contorno continuam nítidos).
      if (i.dataset.tutorialFalso) return;
      if (campos ? v.trim() : (SENSIVEL.test(v) || /\d{8,}/.test(v.replace(/\D/g, '')))) { if (!trocar(i, true) && !fantasia) i.setAttribute('data-tutorial-blur', ''); }
    });
    // `desfocarTudo`: só o menu e o que está marcado ficam nítidos (ex.: Dashboard com números da empresa).
    // Mantém legível só a "estrutura" da tela: títulos, cabeçalhos de coluna, rótulos de campo e abas.
    const ESTRUTURA = 'h1,h2,h3,th,label,[role="tab"],nav,[role="navigation"]';
    // Com dados fictícios, no modo "tudo" só some o que parece nome ou dado pessoal; o resto da tela fica legível.
    if (tudo && fantasia) document.querySelectorAll('body *').forEach(e => {
      if (e.closest('aside,#__tutorial_marcas,#__cortina,#__legenda,#__cursor')) return;
      const proprio = [...e.childNodes].filter(c => c.nodeType === 3).map(c => c.textContent).join(' ').trim();
      if (!proprio) return;
      if (real(proprio, e) || SENSIVEL.test(proprio) || extras.some(x => proprio.includes(x)) || (pareceNome(proprio) && proprio.split(/\s+/).length >= 2 && proprio !== proprio.toUpperCase() && !e.closest('h1,h2,h3,th,label,button,[role="tab"],nav'))) borrarForte(e);
    });
    if (tudo && !fantasia) document.querySelectorAll('body *').forEach(e => {
      // Elemento com texto próprio (mesmo misturado com <b>, <span>...) também entra.
      const temTextoProprio = [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim());
      if ((e.children.length && !temTextoProprio) || !e.textContent.trim()) return;
      const titulo = e.closest('h2,h3');
      if (titulo && (titulo.textContent.length > 40 || /\d/.test(titulo.textContent))) { borrarForte(e); return; }
      if (e.closest(ESTRUTURA)) return;
      borrarForte(e);
    });
    // Gráficos (revelam o tamanho do faturamento): qualquer svg/canvas grande.
    if (!fantasia) document.querySelectorAll('svg, canvas').forEach(g => { const r = g.getBoundingClientRect(); if (r.width > 150 && r.height > 80) borrar(g); });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const extra = t => extras.some(x => t.includes(x));
    for (let n; (n = walker.nextNode());) {
      const t = n.textContent;
      if (!n.parentElement || n.parentElement.closest('#__tutorial_marcas,#__cortina,#__legenda')) continue;
      if (extra(t)) { if (!trocar(n.parentElement, true) && !fantasia) n.parentElement.setAttribute('data-tutorial-blur', ''); }
      else if (SENSIVEL.test(t)) borrar(n.parentElement);
    }
    // O React divide textos como "Venda #" + "32486" em pedaços: confere também o texto próprio de cada elemento.
    document.querySelectorAll('body *').forEach(el => {
      if (el.closest('#__tutorial_marcas,#__cortina,#__legenda,#__cursor') || ['SCRIPT', 'STYLE'].includes(el.tagName)) return;
      const proprio = [...el.childNodes].filter(c => c.nodeType === 3).map(c => c.textContent).join('');
      if (proprio.trim() && proprio.length < 300 && SENSIVEL.test(proprio)) borrar(el);
      const inteiro = el.textContent || '';
      if (inteiro.length < 120 && el.children.length <= 4 && extra(inteiro)) { [el, ...el.querySelectorAll('*')].forEach(e => trocar(e, true)); if (!fantasia && extra(el.textContent || '')) el.setAttribute('data-tutorial-blur', ''); }
    });
    // `borrar` (seletor CSS do passo): sempre desfocado, mesmo com dados fictícios (ex.: texto das conversas da Central de Atendimento).
    if (borrarCss) document.querySelectorAll(borrarCss).forEach(e => { if (!e.closest('#__tutorial_marcas,#__cortina,#__legenda,#__cursor')) e.setAttribute('data-tutorial-blur', ''); });
    if (!document.getElementById('__tutorial_blur')) {
      const st = document.createElement('style');
      st.id = '__tutorial_blur';
      st.textContent = '[data-tutorial-blur]{filter:blur(9px)!important}';
      document.head.appendChild(st);
    }
}

function lerExtrasPrivacidade() {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'privacidade.json'), 'utf8')).textos || []; } catch { return []; }
}

async function limparMarcas(page) {
  await page.evaluate(() => {
    document.getElementById('__tutorial_blur')?.remove();
    document.querySelectorAll('[data-tutorial-blur]').forEach(e => e.removeAttribute('data-tutorial-blur'));
    document.querySelectorAll('[data-tutorial-alvo]').forEach(e => e.removeAttribute('data-tutorial-alvo'));
  });
  await page.evaluate(() => document.getElementById('__tutorial_marcas')?.remove());
}

async function executar(page, acao, roteiro) {
  if (!acao) return;
  if (acao.soSemGravar && process.env.TUTORIAL_SEM_GRAVAR !== '1') return; // só quando regrava sem salvar (ex.: fechar a janela)
  // `opcional`: só faz se o alvo estiver na tela (ex.: "Não imprimir" que só aparece depois da pergunta da nota).
  if (acao.opcional && acao.alvo && !(await achar(page, acao.alvo).waitFor({ state: 'visible', timeout: 2500 }).then(() => true).catch(() => false))) return;
  if (acao.tipo === 'tecla') { await page.keyboard.press(acao.tecla); await page.waitForTimeout(acao.espera || 900); return; }
  // `rolar`: rola a tela com a roda do mouse (ex.: DRE, onde a tabela fica abaixo de um aviso).
  if (acao.tipo === 'rolar') { const vp = page.viewportSize() || { width: 1366, height: 768 }; await page.mouse.move(vp.width / 2, vp.height * 0.6); await page.mouse.wheel(0, acao.y || 600); await page.waitForTimeout(acao.espera || 900); return; }
  // `esperar`: tela que demora a abrir; espera o alvo aparecer (até 40 s) antes de seguir.
  if (acao.tipo === 'esperar') { await achar(page, acao.alvo).waitFor({ state: 'visible', timeout: acao.limite || 40000 }).catch(() => console.log('   (não apareceu a tempo)')); await page.waitForTimeout(acao.espera || 500); return; }
  // `anexar`: escolhe um arquivo no campo de envio (foto/PDF de verdade). TUTORIAL_PEDIDO troca o arquivo (testes).
  if (acao.tipo === 'anexar') {
    const arq = path.resolve(__dirname, process.env.TUTORIAL_PEDIDO || acao.arquivo);
    await page.setInputFiles(acao.css || 'input[type=file]', arq); await page.waitForTimeout(acao.espera || 1200); return;
  }
  // `assinar`: desenha uma assinatura com o dedo (mouse com toque) dentro do quadro (canvas) alvo.
  if (acao.tipo === 'assinar') {
    const cv = achar(page, acao.alvo); await cv.scrollIntoViewIfNeeded().catch(() => {}); const b = await cv.boundingBox();
    if (b) { const pts = [[.14, .6], [.22, .3], [.3, .72], [.4, .28], [.48, .68], [.58, .34], [.68, .64], [.78, .4], [.88, .52]]; const xy = ([x, y]) => [b.x + b.width * x, b.y + b.height * y];
      await page.mouse.move(...xy(pts[0])); await page.mouse.down(); for (const q of pts) await page.mouse.move(...xy(q), { steps: 10 }); await page.mouse.up(); }
    await page.waitForTimeout(acao.espera || 800); return;
  }
  const el = achar(page, acao.alvo);
  if (acao.clicar !== undefined || acao.tipo === 'clicar') {
    const texto = (await el.innerText().catch(() => '')) + ' ' + (await el.getAttribute('aria-label').catch(() => '') || '');
    const naJanela = await el.evaluate(e => !!e.closest('[role="dialog"],[role="alertdialog"]')).catch(() => false);
    // `seguro: true` = botão que só abre uma janela de conferência (não grava nada sozinho).
    // `gravaDados: true` (pedido do dono, 20/11/2026): na empresa de DEMONSTRAÇÃO o robô salva de verdade, com dados
    // fictícios, pra o vídeo ficar completo. Em qualquer outra empresa continua só marcando.
    const empAtual = process.env.TUTORIAL_VER_EMPRESA || '';
    // `gravaNaThiago` (pedido do dono, 27/11/2026): o que a Demonstração não tem (notas da SEFAZ, Pix vinculado) lança na
    // THIAGO INFORMATICA, empresa do próprio dono, e o roteiro DESFAZ no fim (estorno). Nunca em empresa de cliente.
    const podeGravar = roteiro.gravaDados && (empAtual === EMPRESA_DEMO || (roteiro.gravaNaThiago && empAtual === EMPRESA_THIAGO)) && process.env.TUTORIAL_SEM_GRAVAR !== '1'; // TUTORIAL_SEM_GRAVAR=1: só prints, sem lançar de novo
    if (roteiro.gravaDados && !podeGravar && process.env.TUTORIAL_SEM_GRAVAR !== '1') console.log(`   (segurança) gravaDados só vale na empresa de demonstração (${EMPRESA_DEMO}).`);
    if (!acao.seguro && (BOTOES_PERIGOSOS.test(texto) || (naJanela && BOTOES_PERIGOSOS_JANELA.test(texto.trim()))) && !podeGravar) {
      console.log(`   (segurança) não cliquei em "${texto.trim()}" — só marquei.`);
      return;
    }
    await el.click(acao.forcar ? { force: true } : undefined); // `forcar`: botão coberto pela legenda do vídeo
    // `aguardarFechar`: salvar demora ("Salvando..."); espera a janela fechar antes do próximo passo.
    if (acao.aguardarFechar) await page.waitForFunction(() => ![...document.querySelectorAll('[role="dialog"]')].some(d => d.getBoundingClientRect().height > 0), null, { timeout: 60000 }).catch(() => console.log('   (a janela não fechou depois de salvar)'));
  } else if (acao.tipo === 'preencher') {
    await el.fill(acao.valor || '');
  } else if (acao.tipo === 'escolher') {
    await el.selectOption(acao.indice !== undefined ? { index: acao.indice } : { label: acao.valor }); // `indice`: escolhe pela posição (os nomes na tela viram fictícios)
  } else if (acao.tipo === 'tecla') {
    await page.keyboard.press(acao.tecla);
  }
  await page.waitForTimeout(acao.espera || 900);
}

/**
 * Lista de nomes reais da empresa (clientes, fornecedores, usuários), lida pela API do próprio sistema
 * com a sessão do robô. Fica só na memória: serve para trocar exatamente esses nomes por fictícios.
 */
async function carregarNomesReais(page) {
  const emp = process.env.TUTORIAL_VER_EMPRESA;
  const admin = !emp && process.env.TUTORIAL_ADMIN === '1'; // tela do Super Admin: nomes de clientes de todas as empresas
  if ((!emp && !admin) || process.env.TUTORIAL_FANTASIA === '0') return null;
  let nomes = [];
  for (let tentativa = 1; tentativa <= 5 && !nomes.length; tentativa++) {
  if (tentativa > 1) { console.log('   (não consegui ler os nomes reais — limite de acessos? — espero e tento de novo)'); await page.waitForTimeout(25000); }
  nomes = await page.evaluate(async (emp) => {
    const tok = localStorage.getItem('base44_access_token'), app = '6a8469ea2eec118b03c63b1e';
    const pegar = async (ent, campos, filtro) => { try {
      const q = encodeURIComponent(JSON.stringify(filtro)); const r = await fetch(`/api/apps/${app}/entities/${ent}?q=${q}&limit=20000&fields=${campos.join(',')}`, { headers: { 'X-App-Id': app, Authorization: 'Bearer ' + tok } });
      const l = await r.json(); return Array.isArray(l) ? l.flatMap(x => campos.map(c => x[c]).filter(Boolean)) : [];
    } catch { return []; } };
    if (!emp) return [...await pegar('Company', ['name', 'nome', 'nome_fantasia'], {}), ...await pegar('SuporteGrupo', ['nome', 'company_nome'], {}),
      ...await pegar('SuporteAtendimento', ['autor_nome', 'empresa_nome', 'grupo_nome', 'atendente_nome'], {}), ...await pegar('SuporteMensagem', ['autor_nome'], {}),
      ...await pegar('Employee', ['nome', 'name'], { company_id: 'EMP_MT236D4F_KRZBER' })];
    return [...await pegar('Client', ['nome'], { company_id: emp }), ...await pegar('Supplier', ['nome'], { company_id: emp }),
      ...await pegar('Employee', ['nome', 'name'], { company_id: emp }), ...await pegar('User', ['full_name'], { 'data.company_id': emp }),
      // Emitentes das notas recebidas da SEFAZ (fornecedores que ainda não estão no cadastro).
      ...await pegar('NfeRecebida', ['emitente_nome'], { company_id: emp }), ...await pegar('NFeImport', ['emitente_nome', 'fornecedor_nome', 'supplier_name'], { company_id: emp }),
      // Nomes escritos direto em contas, vendas, OS, orçamentos e recorrências (ex.: "Toninho" numa conta a pagar).
      ...(await Promise.all(['FinanceAccount', 'Sale', 'ServiceOrder', 'Quote', 'Recorrencia', 'Condicional', 'CommercialProposal'].map(ent =>
        pegar(ent, ['cliente_nome', 'client_name', 'fornecedor_nome', 'supplier_name', 'pessoa_nome', 'beneficiario', 'favorecido', 'nome_pessoa', 'vendedor_nome', 'tecnico_nome', 'nome'], { company_id: emp })))).flat()];
  }, emp).catch(() => []);
  }
  // Segurança (privacidade): sem a lista de nomes, nomes reais apareceriam no vídeo/print. Para tudo.
  if (!nomes.length) throw new Error('não consegui ler os nomes reais para trocar por fictícios: gravação cancelada (privacidade)');
  const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  // Mesmo corte da tela: sem pontuação no começo/fim ("S.A." na nota vira "s.a", igual ao que real() compara).
  const exatos = [...new Set(nomes.map(n => norm(String(n).replace(/^[^A-Za-zÀ-ÿ0-9]+|[^A-Za-zÀ-ÿ0-9]+$/g, ''))).filter(n => n.length >= 3))];
  console.log(`   (dados fictícios: ${exatos.length} nomes reais da empresa serão trocados)`);
  return exatos;
}

/** Instala a lista de nomes na página (e em cada página nova) sem passar pelo log. */
async function instalarNomes(context, page, exatos) {
  if (!exatos) return;
  // Nomes de funcionários ficam só com o mecanismo novo (nomes de pessoa fixos); o antigo trocava por nomes de empresa no seletor de técnico.
  const func = await instalarFuncionarios(context, page).catch(() => null);
  if (func) exatos = exatos.filter(n => !func.has(n));
  const js = `window.__nomesReais = (() => { const e = new Set(${JSON.stringify(exatos)}); const d = new Set(); for (const n of e) { const w = n.split(' '); if (w.length >= 2) d.add(w.slice(0, 2).join(' ')); } return { exatos: e, dois: d }; })();`;
  await context.addInitScript({ content: js });
  await page.evaluate(js).catch(() => {});
}

/**
 * Segunda camada de privacidade (pedido do dono, 03/12/2026: "não use o nome dos meus funcionários"): TODO nome de funcionário da empresa
 * vira um nome fictício fixo na tela inteira (texto, campos e o texto escrito pela IA), mesmo em maiúsculas ou só o primeiro nome.
 */
const FICTICIOS = ['Marcelo Vasconcelos', 'Helena Brandão', 'Otávio Cavalcanti', 'Isadora Figueiredo', 'Leandro Siqueira', 'Vitória Azevedo', 'Caio Albuquerque', 'Beatriz Montenegro', 'Henrique Valadares', 'Luiza Carvalhães', 'Murilo Bittencourt', 'Sabrina Guimarães', 'Ricardo Pimentel', 'Patrícia Veloso', 'Gabriel Tavares', 'Daniela Rangel', 'Eduardo Pacheco', 'Mariana Fontes', 'Rodrigo Sampaio', 'Aline Cordeiro', 'Felipe Andrade', 'Tatiana Medeiros', 'Leonardo Barros', 'Bianca Soares'];
async function instalarFuncionarios(context, page) {
  const emp = process.env.TUTORIAL_VER_EMPRESA;
  if (!emp || process.env.TUTORIAL_FANTASIA === '0') return null;
  const nomes = await page.evaluate(async (emp) => {
    const tok = localStorage.getItem('base44_access_token'), app = '6a8469ea2eec118b03c63b1e';
    try { const q = encodeURIComponent(JSON.stringify({ company_id: emp })); const r = await fetch(`/api/apps/${app}/entities/Employee?q=${q}&limit=2000&fields=nome,name,apelido`, { headers: { 'X-App-Id': app, Authorization: 'Bearer ' + tok } });
      const l = await r.json(); return Array.isArray(l) ? l.flatMap(x => [x.nome, x.name, x.apelido].filter(Boolean)) : []; } catch { return []; }
  }, emp).catch(() => []);
  const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  // Nomes de uma palavra só que são palavra comum ou a marca ("Caixa", "Thiago") ficam como estão, senão trocam texto normal da tela.
  const COMUNS = new Set(['caixa', 'thiago', 'admin', 'gerente', 'vendedor', 'tecnico', 'balcao', 'loja', 'suporte', 'sistema', 'usuario', 'demo', 'teste', 'dono', 'geral', 'financeiro']);
  const unicos = [...new Set(nomes.map(n => norm(n)).filter(n => n.length >= 3 && !COMUNS.has(n)))].sort();
  if (!unicos.length) return null;
  const mapa = []; const primeiros = {};
  unicos.forEach((n, i) => { const f = FICTICIOS[i % FICTICIOS.length] + (i >= FICTICIOS.length ? ' ' + (Math.floor(i / FICTICIOS.length) + 1) : ''); mapa.push([n, f]); const t = n.split(' ')[0]; if (t.length >= 4) (primeiros[t] = primeiros[t] || []).push(f); });
  mapa.sort((x, y) => y[0].length - x[0].length); // nomes longos primeiro
  const js = `(() => { const MAPA = ${JSON.stringify(mapa)}; const norm = s => s.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase();
    const esc = s => s.replace(/[.*+?^${'$'}{}()|[\\]\\\\]/g, '\\\\$&'); const RX = MAPA.map(([k, v]) => [new RegExp('(?<![a-z0-9])' + esc(k) + '(?![a-z0-9])', 'g'), v]);
    function sub(t) { if (!t || t.length < 3) return t; if ((window.__manter || []).some((m) => t.includes(m))) return t; let n = norm(t), out = t, achou = false; const hits = [];
      for (const [rx, v] of RX) { rx.lastIndex = 0; let m; while ((m = rx.exec(n))) hits.push([m.index, m[0].length, v]); }
      if (!hits.length) return t; hits.sort((a, b) => a[0] - b[0] || b[1] - a[1]); const usados = []; let fim = -1;
      for (const h of hits) if (h[0] >= fim) { usados.push(h); fim = h[0] + h[1]; }
      for (let i = usados.length - 1; i >= 0; i--) { const [ini, len, v] = usados[i]; const orig = out.slice(ini, ini + len); const novo = orig === orig.toUpperCase() && /[A-Z]/.test(orig) ? v.toUpperCase() : v; out = out.slice(0, ini) + novo + out.slice(ini + len); }
      return out; }
    function varre() { const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) { const v = sub(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
      document.querySelectorAll('input,textarea').forEach(e => { if (e.type === 'password') return; const v = sub(e.value); if (v !== e.value) e.value = v; }); }
    let pend = false; const agenda = () => { if (pend) return; pend = true; setTimeout(() => { pend = false; try { varre(); } catch (e) {} }, 60); };
    new MutationObserver(agenda).observe(document, { childList: true, subtree: true, characterData: true }); setInterval(varre, 400); })();`;
  await context.addInitScript({ content: js });
  await page.evaluate(js).catch(() => {});
  console.log(`   (funcionários: ${unicos.length} nomes viram fictícios)`);
  return new Set(unicos);
}

/** Textos que o fantasia NÃO troca (dados fictícios lançados pelo próprio roteiro: `manter: [...]`). */
async function instalarManter(context, page, lista, valoresReais = false) {
  const js = `window.__manter = ${JSON.stringify((lista || []).filter(Boolean))}; window.__valoresReais = ${valoresReais ? 'true' : 'false'};`;
  await context.addInitScript({ content: js });
  await page.evaluate(js).catch(() => {});
}

/** Super Admin vendo uma empresa: TUTORIAL_VER_EMPRESA=EMP_... acrescenta ?empresa= em cada página. */
function comEmpresa(rota) {
  const emp = process.env.TUTORIAL_VER_EMPRESA;
  if (!emp) return rota;
  return rota + (rota.includes('?') ? '&' : '?') + 'empresa=' + encodeURIComponent(emp);
}

/** Deixa a tela "limpa" para o print: espera carregar e esconde a faixa de Super Admin. */
async function prepararTela(page) {
  await page.waitForFunction(() => !document.querySelector('.animate-spin, [aria-busy="true"]'), null, { timeout: 15000 }).catch(() => {});
  await page.evaluate(() => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      if (!/Modo superadmin/i.test(n.textContent)) continue;
      let el = n.parentElement;
      while (el.parentElement && el.parentElement !== document.body && el.parentElement.getBoundingClientRect().height < 140) el = el.parentElement;
      el.style.setProperty('display', 'none', 'important');
    }
  });
  await page.waitForTimeout(200);
}

async function entrar(context, page) {
  const email = process.env.TUTORIAL_EMAIL, senha = process.env.TUTORIAL_SENHA;
  await page.goto(URL_BASE + '/', { waitUntil: 'load' }).catch(() => {});
  await page.waitForTimeout(2500);
  if (!/\/login/.test(page.url())) return true; // sessão salva ainda vale
  // Link de acesso único (gerado pela plataforma Base44 para o dono do app). Vale ~60 segundos.
  if (process.env.TUTORIAL_LINK) {
    const link = new URL(process.env.TUTORIAL_LINK);
    const destino = new URL(URL_BASE + '/' + link.search);
    await page.goto(destino.toString(), { waitUntil: 'load' }).catch(() => {});
    await page.waitForTimeout(6000);
    if (/\/login/.test(page.url())) { console.log('O link de acesso não funcionou (pode ter expirado).'); return false; }
    await context.storageState({ path: SESSAO });
    return true;
  }
  const empresa = process.env.TUTORIAL_EMPRESA, usuario = process.env.TUTORIAL_USUARIO;
  if (empresa && usuario && senha) {
    // Login de funcionário: código/CNPJ da empresa + usuário + senha (não precisa de e-mail).
    await page.goto(URL_BASE + '/entrar-funcionario', { waitUntil: 'load' });
    await page.waitForTimeout(2000);
    await page.getByPlaceholder('EMP_... ou 00.000.000/0001-00').fill(empresa);
    await page.getByPlaceholder('ex.: joao.silva').fill(usuario);
  } else if (email && senha) {
    await page.getByPlaceholder('seu@email.com').fill(email);
  } else return false;
  await page.locator('input[type="password"]').first().fill(senha);
  await page.getByRole('button', { name: /^Entrar( com e-mail)?$/ }).first().click();
  await page.waitForURL(u => !/\/login/.test(String(u)), { timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(3000);
  if (/\/login|mfa|verifica/i.test(page.url())) {
    console.log('Não consegui entrar (senha errada ou verificação em duas etapas ligada para esse usuário).');
    return false;
  }
  await context.storageState({ path: SESSAO });
  return true;
}

async function main() {
  // Roteiro de celular só roda com TUTORIAL_CELULAR=1 (e só ele); os de computador, sem.
  const roteiros = carregarRoteiros(process.argv.slice(2)).filter(r => !!r.celular === CEL);
  if (!roteiros.length) { console.log('Nenhum roteiro encontrado.'); return; }
  // TUTORIAL_MIC_WAV: microfone de teste (o navegador "ouve" esse áudio): usado para gravar a tela de OS por voz de verdade.
  const wavMic = process.env.TUTORIAL_MIC_WAV ? path.resolve(process.env.TUTORIAL_MIC_WAV) : '';
  const browser = await chromium.launch(wavMic ? { args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-audio-capture=' + wavMic] } : {});
  const context = await browser.newContext({
    ...(wavMic ? { permissions: ['microphone'] } : {}),
    viewport: CEL ? { width: 720, height: 1280 } : { width: 1366, height: 768 },
    ...(CEL ? { isMobile: true, hasTouch: true } : {}),
    deviceScaleFactor: CEL ? 1.5 : 2,
    locale: 'pt-BR',
    ...(fs.existsSync(SESSAO) ? { storageState: SESSAO } : {}),
  });
  const page = await context.newPage();
  // Pergunta do navegador ("Tem certeza?"): só aceita se o roteiro pedir (`aceitarConfirmacao`); senão recusa.
  let aceitarConfirmacao = false;
  page.on('dialog', d => (aceitarConfirmacao ? d.accept() : d.dismiss()).catch(() => {}));
  let logado = null;
  const relatorio = [];

  const empPadrao = process.env.TUTORIAL_VER_EMPRESA || EMPRESA_DEMO; // padrão SEMPRE a Demonstração (nunca cair em empresa real)
  for (const r of roteiros) {
    // Roteiro pode pedir outra empresa (autorizada pelo dono), ex.: Entrada de NF-e usa a Thiago Informática, que tem notas.
    process.env.TUTORIAL_VER_EMPRESA = r.empresa || empPadrao || '';
    if (r.empresa) await page.goto(URL_BASE + comEmpresa('/'), { waitUntil: 'load' }).then(async () => instalarNomes(context, page, await carregarNomesReais(page))).catch(() => {});
    console.log(`\n▶ ${r.titulo}`);
    aceitarConfirmacao = !!r.aceitarConfirmacao;
    await instalarManter(context, page, r.manter, !!r.valoresReais);
    if (r.precisaLogin !== false) {
      if (logado === null) { logado = await entrar(context, page); if (logado) { await page.goto(URL_BASE + comEmpresa('/'), { waitUntil: 'load' }).catch(() => {}); await page.waitForTimeout(3000); await instalarNomes(context, page, await carregarNomesReais(page)); } }
      if (!logado) { console.log('   pulado: precisa de login (defina TUTORIAL_EMAIL e TUTORIAL_SENHA, ou TUTORIAL_EMPRESA, TUTORIAL_USUARIO e TUTORIAL_SENHA).'); relatorio.push({ id: r.id, ok: false, motivo: 'sem login' }); continue; }
    }
    const pasta = path.join(PASTA_IMG, r.id);
    fs.mkdirSync(pasta, { recursive: true });
    let falhas = 0;
    for (let i = 0; i < r.passos.length; i++) {
      const p = r.passos[i];
      const n = i + 1;
      let ok = false, erroFinal;
      for (let tentativa = 1; tentativa <= 2 && !ok; tentativa++) {
       try {
        if (tentativa > 1) { await limparMarcas(page).catch(() => {}); await page.keyboard.press('Escape').catch(() => {}); await page.waitForTimeout(4000); if (!p.ir) throw erroFinal; }
        if (p.ir) { await page.waitForTimeout(Number(process.env.TUTORIAL_PAUSA_TELA || 3000)); await page.goto(URL_BASE + comEmpresa(p.ir), { waitUntil: 'load' }).catch(() => {}); await page.waitForTimeout(p.espera || 3500); }
        for (const a of p.antes || []) await executar(page, a, r);
        await prepararTela(page);
        if (p.semPrint) { console.log(`   – passo ${n}: ${p.titulo} (só texto)`); for (const a of p.depois || []) await executar(page, a, r); ok = true; continue; }
        const marcas = (p.marcar || []).map((m, j) => ({ ...m, numero: p.marcar.length > 1 ? `${n}${String.fromCharCode(97 + j)}` : n }));
        const caixas = marcas.length ? await marcar(page, marcas) : [];
        await desfocarDados(page, p);
        // Segunda passada: pega o que a tela terminou de carregar depois da primeira.
        await page.waitForTimeout(1200);
        await desfocarDados(page, p);
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(pasta, `passo-${n}.png`), clip: recorte(caixas, p, page.viewportSize()) });
        await limparMarcas(page);
        console.log(`   ✔ passo ${n}: ${p.titulo}`);
        for (const a of p.depois || []) await executar(page, a, r);
        ok = true;
       } catch (e) { erroFinal = e; }
      }
      try {
        if (!ok) throw erroFinal;
      } catch (e) {
        falhas++;
        console.log(`   ✖ passo ${n}: ${p.titulo} — ${String(e?.message || e).split('\n')[0]}`);
        // Nunca salva print de passo que falhou (sairia sem marcação e sem o desfoque dos dados).
        fs.rmSync(path.join(pasta, `passo-${n}.png`), { force: true });
        await limparMarcas(page).catch(() => {});
      }
    }
    relatorio.push({ id: r.id, ok: falhas === 0, falhas });
    // Pausa entre tutoriais para não estourar o limite de consultas do Base44 (210 por minuto por usuário).
    await page.waitForTimeout(Number(process.env.TUTORIAL_PAUSA || 8000));
  }
  fs.writeFileSync(path.join(process.env.TUTORIAL_SAIDA ? PASTA_IMG : __dirname, '.ultima-captura.json'), JSON.stringify(relatorio, null, 2));
  await browser.close();
  console.log('\nPronto. Agora rode: node tutoriais/gerar-ajuda.js');
}

module.exports = { carregarNomesReais, instalarNomes, instalarManter, URL_BASE, SESSAO, BOTOES_PERIGOSOS, BOTOES_PERIGOSOS_JANELA, carregarRoteiros, achar, marcar, desfocarDados, desfocarNaPagina, lerExtrasPrivacidade, limparMarcas, executar, comEmpresa, prepararTela, entrar };
if (require.main === module) main();
