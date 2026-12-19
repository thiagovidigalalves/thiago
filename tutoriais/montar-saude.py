#!/usr/bin/env python3
"""Corta a gravação real da Saúde fiscal (Demonstração, janela 1200x1000, sem a barra lateral) em clipes 960x1000 para animacoes/promo-saude-status.html.
Uso: K=0.99 python3 montar-saude.py <rec.webm> <marks.json>   (K = duração do webm / relógio real)
Saída: animacoes/saude/q/c1..c4/NNNN.jpg + clips.js"""
import json, os, shutil, subprocess, sys
V, M = sys.argv[1], json.load(open(sys.argv[2]))
OUT = os.path.join(os.path.dirname(__file__), 'animacoes', 'saude'); FPS = 20; D = float(os.environ.get('DELTA', '0.3')); K = float(os.environ.get('K', '1'))
p = lambda k, o=0: M[k] * K + D + o
PC = 'crop=960:1000:240:0'
CL = {
  'c1': [(p('nota', -0.3), p('cert', 0.2), 0.8)],
  'c2': [(p('cert', -0.2), p('pgdas', 1.5), 0.95)],
  'c3': [(p('lista', -0.2), p('certificado', 1.0), 0.95)],
  'c4': [(p('verde', 0.0), p('verde2', 1.2), 1.0), (p('clicou', -0.8), p('clicou', 2.0), 1.0), (p('conferiu', -1.5), p('conferiu', 0.2), 1.0)],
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
