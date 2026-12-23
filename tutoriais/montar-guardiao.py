#!/usr/bin/env python3
"""Corta a gravação real da Guardião do Caixa (Demonstração, janela 1200x1000, sem a barra lateral) em clipes 960x1000 para animacoes/promo-guardiao-status.html.
Uso: K=0.99 python3 montar-guardiao.py <rec.webm> <marks.json>   (K = duração do webm / relógio real)
Saída: animacoes/saude/q/c1..c4/NNNN.jpg + clips.js"""
import json, os, shutil, subprocess, sys
V, M = sys.argv[1], json.load(open(sys.argv[2]))
OUT = os.path.join(os.path.dirname(__file__), 'animacoes', 'guardiao'); FPS = 20; D = float(os.environ.get('DELTA', '0.3')); K = float(os.environ.get('K', '1'))
p = lambda k, o=0: M[k] * K + D + o
PC = 'crop=960:1000:240:0'
CL = {
  'c1': [(p('faixa', -0.3), p('desc', 1.0), 1.4), (p('ret', -0.1), p('ret', 1.5), 1.0)],
  'c2': [(p('todos', 0.6), p('prova2', 1.5), 0.9)],
  'c3': [(p('config', -0.3), p('vig', 1.0), 1.2)],
  'c4': [(p('vig', -0.5), p('conferir', 1.4), 0.9)],
}
info = {}
for nome, segs in CL.items():
    parts, cc = [], ''
    for i, (a, b, v) in enumerate(segs):
        parts.append(f'[0:v]trim=start={a:.2f}:end={b:.2f},setpts=(PTS-STARTPTS)/{v},fps={FPS},{PC}[v{i}]'); cc += f'[v{i}]'
    fc = ';'.join(parts) + (f';{cc}concat=n={len(segs)}:v=1:a=0[out]' if len(segs) > 1 else f';{cc}null[out]')
    q = os.path.join(OUT, 'q', nome); shutil.rmtree(q, ignore_errors=True); os.makedirs(q)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', V, '-filter_complex', fc, '-map', '[out]', '-q:v', '3', os.path.join(q, '%04d.jpg')], check=True)
    n = len(os.listdir(q)); info[nome] = {'nome': nome, 'quadros': n, 'fps': FPS, 'dur': round(n / FPS, 2)}; print(nome, info[nome])
open(os.path.join(OUT, 'clips.js'), 'w').write('window.CLIPS=' + json.dumps(info) + ';')
