// cursor visível (bolinha azul + ondinha no clique) e limpeza de elementos que atrapalham o vídeo
module.exports = `(() => {
  const mk = () => { if (document.getElementById('__cur')) return; const d = document.createElement('div'); d.id = '__cur';
    d.style.cssText = 'position:fixed;z-index:2147483647;pointer-events:none;width:26px;height:26px;border-radius:50%;background:rgba(37,99,235,.55);border:3px solid #fff;box-shadow:0 2px 10px rgba(0,0,0,.45);left:-50px;top:-50px;transform:translate(-50%,-50%);transition:transform .08s';
    document.documentElement.appendChild(d); };
  addEventListener('mousemove', e => { mk(); const d = document.getElementById('__cur'); d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px'; }, true);
  addEventListener('mousedown', e => { mk(); const d = document.getElementById('__cur'); d.style.transform = 'translate(-50%,-50%) scale(.7)';
    const r = document.createElement('div'); r.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;width:20px;height:20px;border-radius:50%;border:4px solid rgba(37,99,235,.8);left:' + e.clientX + 'px;top:' + e.clientY + 'px;transform:translate(-50%,-50%) scale(1);opacity:1;transition:all .55s ease-out';
    document.documentElement.appendChild(r); requestAnimationFrame(() => { r.style.transform = 'translate(-50%,-50%) scale(4)'; r.style.opacity = '0'; }); setTimeout(() => r.remove(), 700); }, true);
  addEventListener('mouseup', () => { const d = document.getElementById('__cur'); if (d) d.style.transform = 'translate(-50%,-50%) scale(1)'; }, true);
  setInterval(() => {
    for (const el of document.querySelectorAll('div,button,aside,section')) { const cs = getComputedStyle(el); if (cs.position !== 'fixed') continue; const r = el.getBoundingClientRect();
      if (r.width < 420 && r.height < 100 && r.right > innerWidth - 60 && r.bottom > innerHeight - 60 && el.id !== '__cur') el.style.display = 'none'; }
    for (const el of document.querySelectorAll('div')) { const r = el.getBoundingClientRect(); if (/^\\s*Modo superadmin/.test(el.innerText || '') && r.height < 70 && r.height > 20) el.style.display = 'none'; }
    document.querySelectorAll('img[alt*="Thiaguinho" i]').forEach(i => { let p = i.closest('button,div[class*=fixed]') ; if (p) p.style.display = 'none'; });
  }, 400);
})();`;
