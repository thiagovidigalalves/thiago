#!/usr/bin/env python3
"""Corta as gravações reais da Loja online (Vila Bela Moda, Demonstração Moda) e gera os quadros de animacoes/promo-loja-moda-status.html.
Uso: python3 montar-loja.py <celular.webm> <celular-marks.json> <pc.webm> <pc-marks.json>
  celular: 780x1688 → 540x1170 · pc: 1606x768, corta a barra lateral (240 px) → 960x540
Saída: animacoes/loja/q/<clip>/NNNN.jpg + clips.js"""
import json, os, shutil, subprocess, sys
VC, MC, VP, MP = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3], json.load(open(sys.argv[4]))
OUT = os.path.join(os.path.dirname(__file__), 'animacoes', 'loja'); FPS = 20; D = float(os.environ.get('DELTA', '0.3'))
c = lambda k, o=0: MC[k] * float(os.environ.get('KC', '1')) + D + o
KPC = float(os.environ.get('KPC', '1')); KC = float(os.environ.get('KC', '1'))
p = lambda k, o=0: MP[k] * KPC + D + o
CEL = 'scale=540:1170:flags=lanczos'
PC = 'crop=1366:768:240:0,scale=960:540:flags=lanczos'
PC3 = 'crop=1020:574:240:40,scale=960:540:flags=lanczos'
CL = {
  'c1': (VC, CEL, [(c('inicio', -0.3), c('rolou', 0.3), 1.7), (c('abrir', -0.2), c('add', 1.3), 1.55)]),
  'c2': (VC, CEL, [(c('carrinho', -0.3), c('carrinho', 1.5), 1.2), (c('dados', -0.3), c('fim', 1.2), 2.2)]),
  'c3': (VP, PC3, [(p('abriu', -0.2), p('itens', 0.6), 1.05)]),
  'c4': (VP, PC, [(p('confirmou', -0.9), p('pronto', 2.0), 1.1)]),
  'c5': (VP, PC, [(p('resultados', -0.2), p('resultados', 3.4), 1.0)]),
  'c6': (VP, PC, [(p('divulgar', -4.0), p('mandar', 1.6), 1.15)]),
}
info = {}
for nome, (V, esc, segs) in CL.items():
    parts, cc = [], ''
    for i, (a, b, v) in enumerate(segs):
        parts.append(f'[0:v]trim=start={a:.2f}:end={b:.2f},setpts=(PTS-STARTPTS)/{v},fps={FPS},{esc}[v{i}]'); cc += f'[v{i}]'
    fc = ';'.join(parts) + (f';{cc}concat=n={len(segs)}:v=1:a=0[out]' if len(segs) > 1 else f';{cc}null[out]')
    q = os.path.join(OUT, 'q', nome); shutil.rmtree(q, ignore_errors=True); os.makedirs(q)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', V, '-filter_complex', fc, '-map', '[out]', '-q:v', '3', os.path.join(q, '%04d.jpg')], check=True)
    n = len(os.listdir(q)); info[nome] = {'nome': nome, 'quadros': n, 'fps': FPS, 'dur': round(n / FPS, 2)}; print(nome, info[nome])
open(os.path.join(OUT, 'clips.js'), 'w').write('window.CLIPS=' + json.dumps(info) + ';')
