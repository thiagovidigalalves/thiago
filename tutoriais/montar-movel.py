#!/usr/bin/env python3
"""Corta a gravação real do THMóvel (propaganda) em trechos e gera os quadros de animacoes/promo-movel-status.html.
Uso: python3 montar-movel.py <video.webm> <marks.json>  → animacoes/movel/q/<clip>/NNNN.jpg + clips.js (540x1170)"""
import json, os, shutil, subprocess, sys
V, MK = sys.argv[1], json.load(open(sys.argv[2]))
OUT = os.path.join(os.path.dirname(__file__), 'animacoes', 'movel'); FPS = 20; D = float(os.environ.get('DELTA', '0.5'))
m = lambda k, o=0: MK[k] + D + o
CL = {
  'c1': [(m('inicio', -0.2), m('venda', 0.6), 1.5), (m('venda', 0.6), m('busca', 1.0), 2.2), (m('busca', 1.0), m('item1', 1.2), 2.2), (m('item1', 1.2), m('item2', 1.0), 3.5)],
  'c2': [(m('vendedor', -0.3), m('vendedor', 2.0), 1), (m('pagar', -0.3), m('doc', 1.0), 2)],
  'c3': [(m('doc', 0.5), m('comprov', 3.0), 1.4)],
  'c4': [(m('home', -0.3), m('fim', 1.7), 1.2)],
}
info = {}
for nome, segs in CL.items():
    parts, cc = [], ''
    for i, (a, b, v) in enumerate(segs):
        parts.append(f'[0:v]trim=start={a:.2f}:end={b:.2f},setpts=(PTS-STARTPTS)/{v},fps={FPS},scale=540:1170:flags=lanczos[v{i}]'); cc += f'[v{i}]'
    fc = ';'.join(parts) + f';{cc}concat=n={len(segs)}:v=1:a=0[out]'
    q = os.path.join(OUT, 'q', nome); shutil.rmtree(q, ignore_errors=True); os.makedirs(q)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', V, '-filter_complex', fc, '-map', '[out]', '-q:v', '3', os.path.join(q, '%04d.jpg')], check=True)
    n = len(os.listdir(q)); info[nome] = {'nome': nome, 'quadros': n, 'fps': FPS, 'dur': round(n / FPS, 2)}; print(nome, info[nome])
open(os.path.join(OUT, 'clips.js'), 'w').write('window.CLIPS=' + json.dumps(info) + ';')
