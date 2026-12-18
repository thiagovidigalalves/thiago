#!/usr/bin/env python3
"""Corta a gravação real do Painel do Dono (propaganda) em trechos e gera os quadros de animacoes/promo-painel-dono-status.html.
Uso: python3 montar-dono.py <video.webm> <marks.json>  → animacoes/painel-dono/q/<clip>/NNNN.jpg + clips.js (540x1090, corta o balão de ajuda embaixo)"""
import json, os, shutil, subprocess, sys
V, MK = sys.argv[1], json.load(open(sys.argv[2]))
OUT = os.path.join(os.path.dirname(__file__), 'animacoes', 'painel-dono'); FPS = 20; D = float(os.environ.get('DELTA', '0.5'))
m = lambda k, o=0: MK[k] + D + o
CL = {
  'c1': [(m('abriu', -0.3), m('fat', 1.6), 1)],
  'c2': [(m('ontem', -1.6), m('ontem', 0.6), 1), (m('7d', -1.6), m('7d', 0.6), 1), (m('mes', -1.6), m('mes', 0.9), 1)],
  'c3': [(m('indic', -0.2), m('meta', 4.2), 1)],
  'c4': [(m('calor', -0.2), m('fim', 0.3), 1.5)],
}
info = {}
for nome, segs in CL.items():
    parts, cc = [], ''
    for i, (a, b, v) in enumerate(segs):
        parts.append(f'[0:v]trim=start={a:.2f}:end={b:.2f},setpts=(PTS-STARTPTS)/{v},fps={FPS},crop=540:1090:0:0,scale=540:1090:flags=lanczos[v{i}]'); cc += f'[v{i}]'
    fc = ';'.join(parts) + f';{cc}concat=n={len(segs)}:v=1:a=0[out]'
    q = os.path.join(OUT, 'q', nome); shutil.rmtree(q, ignore_errors=True); os.makedirs(q)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', V, '-filter_complex', fc, '-map', '[out]', '-q:v', '3', os.path.join(q, '%04d.jpg')], check=True)
    n = len(os.listdir(q)); info[nome] = {'nome': nome, 'quadros': n, 'fps': FPS, 'dur': round(n / FPS, 2)}; print(nome, info[nome])
open(os.path.join(OUT, 'clips.js'), 'w').write('window.CLIPS=' + json.dumps(info) + ';')
